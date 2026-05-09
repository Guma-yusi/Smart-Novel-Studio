package com.novel.dto;

public class OutlineGenerateRequest {
    private String title;
    private String premise;
    private String protagonist;
    private String worldSetting;
    private String theme;
    private Integer targetChapterCount;

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getPremise() { return premise; }
    public void setPremise(String premise) { this.premise = premise; }
    public String getProtagonist() { return protagonist; }
    public void setProtagonist(String protagonist) { this.protagonist = protagonist; }
    public String getWorldSetting() { return worldSetting; }
    public void setWorldSetting(String worldSetting) { this.worldSetting = worldSetting; }
    public String getTheme() { return theme; }
    public void setTheme(String theme) { this.theme = theme; }
    public Integer getTargetChapterCount() { return targetChapterCount; }
    public void setTargetChapterCount(Integer targetChapterCount) { this.targetChapterCount = targetChapterCount; }
}
