package com.novel.dto;

import java.util.List;

public class OutlineResponse {
    private String summary;
    private List<String> plotArcs;
    private List<String> chapterBlueprints;

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
    public List<String> getPlotArcs() { return plotArcs; }
    public void setPlotArcs(List<String> plotArcs) { this.plotArcs = plotArcs; }
    public List<String> getChapterBlueprints() { return chapterBlueprints; }
    public void setChapterBlueprints(List<String> chapterBlueprints) { this.chapterBlueprints = chapterBlueprints; }
}
