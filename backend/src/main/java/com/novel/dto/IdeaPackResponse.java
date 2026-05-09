package com.novel.dto;

import java.util.List;

public class IdeaPackResponse {
    private String projectTitle;
    private String logline;
    private String worldSetting;
    private String protagonistProfile;
    private List<String> supportingCast;
    private String coreConflict;
    private List<String> sellingPoints;

    public String getProjectTitle() { return projectTitle; }
    public void setProjectTitle(String projectTitle) { this.projectTitle = projectTitle; }
    public String getLogline() { return logline; }
    public void setLogline(String logline) { this.logline = logline; }
    public String getWorldSetting() { return worldSetting; }
    public void setWorldSetting(String worldSetting) { this.worldSetting = worldSetting; }
    public String getProtagonistProfile() { return protagonistProfile; }
    public void setProtagonistProfile(String protagonistProfile) { this.protagonistProfile = protagonistProfile; }
    public List<String> getSupportingCast() { return supportingCast; }
    public void setSupportingCast(List<String> supportingCast) { this.supportingCast = supportingCast; }
    public String getCoreConflict() { return coreConflict; }
    public void setCoreConflict(String coreConflict) { this.coreConflict = coreConflict; }
    public List<String> getSellingPoints() { return sellingPoints; }
    public void setSellingPoints(List<String> sellingPoints) { this.sellingPoints = sellingPoints; }
}
