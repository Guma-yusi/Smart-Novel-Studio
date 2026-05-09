package com.novel.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.novel.dto.ApiResponse;
import com.novel.dto.ChapterGenerateRequest;
import com.novel.dto.ChapterResponse;
import com.novel.dto.IdeaGenerateRequest;
import com.novel.dto.IdeaPackResponse;
import com.novel.dto.OutlineGenerateRequest;
import com.novel.dto.OutlineResponse;
import com.novel.dto.ProjectDetailResponse;
import com.novel.service.NovelWorkbenchService;

@RestController
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173"})
@RequestMapping("/api/novel")
public class NovelController {
    private final NovelWorkbenchService novelWorkbenchService;

    public NovelController(NovelWorkbenchService novelWorkbenchService) {
        this.novelWorkbenchService = novelWorkbenchService;
    }

    @GetMapping("/project/demo")
    public ApiResponse<ProjectDetailResponse> getDemoProject() {
        return ApiResponse.ok(novelWorkbenchService.getDemoProject());
    }

    @PostMapping("/generate/idea")
    public ApiResponse<IdeaPackResponse> generateIdea(@RequestBody IdeaGenerateRequest request) {
        return ApiResponse.ok(novelWorkbenchService.generateIdea(request));
    }

    @PostMapping("/generate/outline")
    public ApiResponse<OutlineResponse> generateOutline(@RequestBody OutlineGenerateRequest request) {
        return ApiResponse.ok(novelWorkbenchService.generateOutline(request));
    }

    @PostMapping("/generate/chapter")
    public ApiResponse<ChapterResponse> generateChapter(@RequestBody ChapterGenerateRequest request) {
        return ApiResponse.ok(novelWorkbenchService.generateChapter(request));
    }
}
