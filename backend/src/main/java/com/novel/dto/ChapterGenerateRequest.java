package com.novel.dto;

public class ChapterGenerateRequest {
    private String projectTitle;
    private Integer chapterIndex;
    private String previousSummary;
    private String chapterGoal;
    private String tensionPoint;
    private String writingStyle;

    public String getProjectTitle() { return projectTitle; }
    public void setProjectTitle(String projectTitle) { this.projectTitle = projectTitle; }
    public Integer getChapterIndex() { return chapterIndex; }
    public void setChapterIndex(Integer chapterIndex) { this.chapterIndex = chapterIndex; }
    public String getPreviousSummary() { return previousSummary; }
    public void setPreviousSummary(String previousSummary) { this.previousSummary = previousSummary; }
    public String getChapterGoal() { return chapterGoal; }
    public void setChapterGoal(String chapterGoal) { this.chapterGoal = chapterGoal; }
    public String getTensionPoint() { return tensionPoint; }
    public void setTensionPoint(String tensionPoint) { this.tensionPoint = tensionPoint; }
    public String getWritingStyle() { return writingStyle; }
    public void setWritingStyle(String writingStyle) { this.writingStyle = writingStyle; }
}
