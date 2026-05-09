package com.novel.dto;

import java.util.List;

import com.novel.model.ChapterDraft;
import com.novel.model.NovelProject;

public class ProjectDetailResponse {
    private NovelProject project;
    private List<ChapterDraft> chapters;

    public NovelProject getProject() { return project; }
    public void setProject(NovelProject project) { this.project = project; }
    public List<ChapterDraft> getChapters() { return chapters; }
    public void setChapters(List<ChapterDraft> chapters) { this.chapters = chapters; }
}
