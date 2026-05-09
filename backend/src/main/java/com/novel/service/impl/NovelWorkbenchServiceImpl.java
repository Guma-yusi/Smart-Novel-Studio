package com.novel.service.impl;

import org.springframework.stereotype.Service;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.novel.dto.*;
import com.novel.mapper.ChapterDraftMapper;
import com.novel.mapper.NovelProjectMapper;
import com.novel.service.NovelWorkbenchService;
import com.novel.service.ai.DeepSeekService;

@Service
public class NovelWorkbenchServiceImpl implements NovelWorkbenchService {
    private final NovelProjectMapper novelProjectMapper;
    private final ChapterDraftMapper chapterDraftMapper;
    private final DeepSeekService deepSeekService;
    private final ObjectMapper objectMapper;

    public NovelWorkbenchServiceImpl(NovelProjectMapper novelProjectMapper, 
                                   ChapterDraftMapper chapterDraftMapper,
                                   DeepSeekService deepSeekService) {
        this.novelProjectMapper = novelProjectMapper;
        this.chapterDraftMapper = chapterDraftMapper;
        this.deepSeekService = deepSeekService;
        this.objectMapper = new ObjectMapper();
    }

    @Override
    public ProjectDetailResponse getDemoProject() {
        ProjectDetailResponse response = new ProjectDetailResponse();
        response.setProject(novelProjectMapper.findById(1L));
        response.setChapters(chapterDraftMapper.findByProjectId(1L));
        return response;
    }

    @Override
    public IdeaPackResponse generateIdea(IdeaGenerateRequest request) {
        String systemPrompt = "你是一位资深的网文主编和金牌策划。你的任务是根据用户的核心创意，产出一个极具市场潜力和商业价值的小说灵感包。" +
                "必须以 JSON 格式返回，结构如下：{" +
                "\"projectTitle\": \"小说书名\"," +
                "\"logline\": \"一句话故事简介\"," +
                "\"worldSetting\": \"世界观设定核心\"," +
                "\"protagonistProfile\": \"主角人设与金手指\"," +
                "\"supportingCast\": [\"重要配角1设计\", \"重要配角2设计\"]," +
                "\"coreConflict\": \"核心矛盾与看点\"," +
                "\"sellingPoints\": [\"卖点1\", \"卖点2\", \"卖点3\"]" +
                "}";

        String userPrompt = String.format("题材：%s，字数：%d，受众：%s，文风：%s。核心创意点：%s",
                request.getGenre(), request.getTargetWords(), request.getAudience(), request.getTone(), request.getPrompt());

        try {
            String json = deepSeekService.chat(systemPrompt, userPrompt);
            return objectMapper.readValue(json, IdeaPackResponse.class);
        } catch (Exception e) {
            throw new RuntimeException("AI 生成灵感失败: " + e.getMessage(), e);
        }
    }

    @Override
    public OutlineResponse generateOutline(OutlineGenerateRequest request) {
        String systemPrompt = "你是一位擅长长篇网文布局的架构师。请根据项目基础设定，规划出一份结构严谨、节奏紧凑的故事大纲。" +
                "必须以 JSON 格式返回，结构如下：{" +
                "\"summary\": \"故事整体梗概\"," +
                "\"plotArcs\": [\"起势篇：内容\", \"转折篇：内容\", \"高潮篇：内容\"]," +
                "\"chapterBlueprints\": [\"第1章：详细剧情点\", \"第2章：详细剧情点\"]" +
                "}。章节规划请严格按照用户要求的数量生成。";

        String userPrompt = String.format("书名：《%s》，故事前提：%s，主角定位：%s，世界设定：%s，主题：%s，需要规划的章节数：%d",
                request.getTitle(), request.getPremise(), request.getProtagonist(), 
                request.getWorldSetting(), request.getTheme(), request.getTargetChapterCount());

        try {
            String json = deepSeekService.chat(systemPrompt, userPrompt);
            return objectMapper.readValue(json, OutlineResponse.class);
        } catch (Exception e) {
            throw new RuntimeException("AI 生成大纲失败: " + e.getMessage(), e);
        }
    }

    @Override
    public ChapterResponse generateChapter(ChapterGenerateRequest request) {
        String systemPrompt = "你是一位擅长网文写作的职业作家。请根据前情提要和本章目标，创作一段高质量的章节草稿。要求：画面感强，节奏紧凑，结尾必须留有强烈的悬念钩子。" +
                "必须以 JSON 格式返回，结构如下：{" +
                "\"chapterTitle\": \"章节标题\"," +
                "\"synopsis\": \"本章剧情摘要\"," +
                "\"hook\": \"本章结尾钩子描述\"," +
                "\"content\": \"章节正文内容，不少于1000字\"" +
                "}";

        String userPrompt = String.format("书名：《%s》，第 %d 章。前情提要：%s，本章目标：%s，本章冲突点：%s，文风要求：%s",
                request.getProjectTitle(), request.getChapterIndex(), request.getPreviousSummary(),
                request.getChapterGoal(), request.getTensionPoint(), request.getWritingStyle());

        try {
            String json = deepSeekService.chat(systemPrompt, userPrompt);
            return objectMapper.readValue(json, ChapterResponse.class);
        } catch (Exception e) {
            throw new RuntimeException("AI 生成章节失败: " + e.getMessage(), e);
        }
    }
}
