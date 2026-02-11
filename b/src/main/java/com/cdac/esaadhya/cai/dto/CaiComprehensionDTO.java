package com.cdac.esaadhya.cai.dto;

import java.util.List;

public class CaiComprehensionDTO {

	private String instructorid;
	private String lessonname;
    private List<String> passages;
    private List<String> images;
    private String boundaryConditionRangeOrKeywords;
    private String passageModelSentence;

    
    public CaiComprehensionDTO() {}
    // Getters and Setters
    

	public String getInstructorid() {
		return instructorid;
	}




	public void setInstructorid(String instructorid) {
		this.instructorid = instructorid;
	}

	public String getLessonname() {
		return lessonname;
	}


	public void setLessonname(String lessonname) {
		this.lessonname = lessonname;
	}

    public List<String> getPassages() {
        return passages;
    }

    public void setPassages(List<String> passages) {
        this.passages = passages;
    }

    public List<String> getImages() {
        return images;
    }

    public void setImages(List<String> images) {
        this.images = images;
    }

    public String getBoundaryConditionRangeOrKeywords() {
        return boundaryConditionRangeOrKeywords;
    }

    public void setBoundaryConditionRangeOrKeywords(String boundaryConditionRangeOrKeywords) {
        this.boundaryConditionRangeOrKeywords = boundaryConditionRangeOrKeywords;
    }

    public String getPassageModelSentence() {
        return passageModelSentence;
    }

    public void setPassageModelSentence(String passageModelSentence) {
        this.passageModelSentence = passageModelSentence;
    }
    
}
