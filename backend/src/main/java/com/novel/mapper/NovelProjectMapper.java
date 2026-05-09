package com.novel.mapper;

import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

import com.novel.model.NovelProject;

public interface NovelProjectMapper {

    @Select("SELECT id, title, genre, target_words AS targetWords, logline, theme, audience, summary, highlights FROM novel_project WHERE id = #{id}")
    NovelProject findById(@Param("id") Long id);
}
