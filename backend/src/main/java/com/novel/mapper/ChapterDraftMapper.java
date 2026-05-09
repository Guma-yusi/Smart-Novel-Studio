package com.novel.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

import com.novel.model.ChapterDraft;

public interface ChapterDraftMapper {

    @Select("SELECT id, project_id AS projectId, chapter_index AS chapterIndex, chapter_title AS chapterTitle, synopsis, content FROM chapter_draft WHERE project_id = #{projectId} ORDER BY chapter_index ASC")
    List<ChapterDraft> findByProjectId(@Param("projectId") Long projectId);
}
