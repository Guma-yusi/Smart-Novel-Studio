package com.novel.service.ai;

import java.io.IOException;
import java.util.concurrent.TimeUnit;

import org.springframework.stereotype.Service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;

import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;

@Service
public class DeepSeekService {
    private static final String API_KEY = "sk-465f9aaf6cb24164bceea396f41c59b9";
    private static final String API_URL = "https://api.deepseek.com/chat/completions";
    
    private final OkHttpClient client;
    private final ObjectMapper objectMapper;

    public DeepSeekService() {
        this.client = new OkHttpClient.Builder()
                .connectTimeout(60, TimeUnit.SECONDS)
                .writeTimeout(60, TimeUnit.SECONDS)
                .readTimeout(60, TimeUnit.SECONDS)
                .build();
        this.objectMapper = new ObjectMapper();
    }

    public String chat(String systemPrompt, String userPrompt) throws IOException {
        ObjectNode rootNode = objectMapper.createObjectNode();
        rootNode.put("model", "deepseek-chat");
        
        ArrayNode messages = rootNode.putArray("messages");
        
        ObjectNode systemMsg = messages.addObject();
        systemMsg.put("role", "system");
        systemMsg.put("content", systemPrompt);
        
        ObjectNode userMsg = messages.addObject();
        userMsg.put("role", "user");
        userMsg.put("content", userPrompt);
        
        // 设置为 JSON 模式
        ObjectNode responseFormat = rootNode.putObject("response_format");
        responseFormat.put("type", "json_object");

        RequestBody body = RequestBody.create(
                objectMapper.writeValueAsString(rootNode),
                MediaType.parse("application/json; charset=utf-8")
        );

        Request request = new Request.Builder()
                .url(API_URL)
                .addHeader("Authorization", "Bearer " + API_KEY)
                .post(body)
                .build();

        try (Response response = client.newCall(request).execute()) {
            if (!response.isSuccessful()) {
                throw new IOException("Unexpected code " + response + " | " + response.body().string());
            }
            JsonNode responseNode = objectMapper.readTree(response.body().string());
            String content = responseNode.get("choices").get(0).get("message").get("content").asText();
            
            // 增强鲁棒性：处理模型可能返回的 Markdown 代码块包裹
            if (content.startsWith("```json")) {
                content = content.substring(7);
                if (content.endsWith("```")) {
                    content = content.substring(0, content.length() - 3);
                }
            } else if (content.startsWith("```")) {
                content = content.substring(3);
                if (content.endsWith("```")) {
                    content = content.substring(0, content.length() - 3);
                }
            }
            return content.trim();
        }
    }
}
