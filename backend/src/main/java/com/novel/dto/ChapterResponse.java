package com.novel.dto;

public class ChapterResponse {
    private String chapterTitle;
    private String synopsis;
    private String hook;
    private String content;

    public String getChapterTitle() { return chapterTitle; }
    public void setChapterTitle(String chapterTitle) { this.chapterTitle = chapterTitle; }
    public String getSynopsis() { return synopsis; }
    public void setSynopsis(String synopsis) { this.synopsis = synopsis; }
    public String getHook() { return hook; }
    public void setHook(String hook) { this.hook = hook; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
}
