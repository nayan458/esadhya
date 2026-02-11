package com.cdac.esaadhya.glad.model.response;

import com.cdac.esaadhya.glad.model.AssessDetail;

import java.util.List;

public class SectionSubsectionResponse {
	private String sectionid;
    private String sectionname;
    private List<AssessDetail.Subsection> subsection_details;

    public SectionSubsectionResponse(String sectionid,String sectionname, List<AssessDetail.Subsection> subsection_details) {
        this.sectionid = sectionid;
    	this.sectionname = sectionname;
        this.subsection_details = subsection_details;
    }
    
    public String getSectionid() {
		return sectionid;
	}

	public void setSectionid(String sectionid) {
		this.sectionid = sectionid;
	}

    public String getSectionname() {
        return sectionname;
    }

    public void setSectionname(String sectionname) {
        this.sectionname = sectionname;
    }

    public List<AssessDetail.Subsection> getSubsection_details() {
        return subsection_details;
    }

    public void setSubsection_details(List<AssessDetail.Subsection> subsection_details) {
        this.subsection_details = subsection_details;
    }
}
