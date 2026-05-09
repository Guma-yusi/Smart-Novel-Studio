package com.novel.dto;

public class IdeaGenerateRequest {
    private String prompt;
    private String genre;
    private Integer targetWords;
    private String audience;
    private String tone;

    public String getPrompt() { return prompt; }
    public void setPrompt(String prompt) { this.prompt = prompt; }
    public String getGenre() { return genre; }
    public void setGenre(String genre) { this.genre = genre; }
    public Integer getTargetWords() { return targetWords; }
    public void setTargetWords(Integer targetWords) { this.targetWords = targetWords; }
    public String getAudience() { return audience; }
    public void setAudience(String audience) { this.audience = audience; }
    public String getTone() { return tone; }
    public void setTone(String tone) { this.tone = tone; }
}
