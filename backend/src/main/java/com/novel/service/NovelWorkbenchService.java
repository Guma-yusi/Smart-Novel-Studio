package com.novel.service;

import com.novel.dto.ChapterGenerateRequest;
import com.novel.dto.ChapterResponse;
import com.novel.dto.IdeaGenerateRequest;
import com.novel.dto.IdeaPackResponse;
import com.novel.dto.OutlineGenerateRequest;
import com.novel.dto.OutlineResponse;
import com.novel.dto.ProjectDetailResponse;

public interface NovelWorkbenchService {
    ProjectDetailResponse getDemoProject();
    IdeaPackResponse generateIdea(IdeaGenerateRequest request);
    OutlineResponse generateOutline(OutlineGenerateRequest request);
    ChapterResponse generateChapter(ChapterGenerateRequest request);
}
