package com.novel.model;

public class NovelProject {
    private Long id;
    private String title;
    private String genre;
    private Integer targetWords;
    private String logline;
    private String theme;
    private String audience;
    private String summary;
    private String highlights;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getGenre() { return genre; }
    public void setGenre(String genre) { this.genre = genre; }
    public Integer getTargetWords() { return targetWords; }
    public void setTargetWords(Integer targetWords) { this.targetWords = targetWords; }
    public String getLogline() { return logline; }
    public void setLogline(String logline) { this.logline = logline; }
    public String getTheme() { return theme; }
    public void setTheme(String theme) { this.theme = theme; }
    public String getAudience() { return audience; }
    public void setAudience(String audience) { this.audience = audience; }
    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
    public String getHighlights() { return highlights; }
    public void setHighlights(String highlights) { this.highlights = highlights; }
}
