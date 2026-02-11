package com.cdac.esaadhya.mdps.model;

public class Subsection {
    private String subsecid;
    private String subsecname;

    // Constructors
    public Subsection() {}

    public Subsection(String subsecid, String subsecname) {
        this.subsecid = subsecid;
        this.subsecname = subsecname;
    }

    // Getters and setters
    public String getSubsecid() {
        return subsecid;
    }

    public void setSubsecid(String subsecid) {
        this.subsecid = subsecid;
    }

    public String getSubsecname() {
        return subsecname;
    }

    public void setSubsecname(String subsecname) {
        this.subsecname = subsecname;
    }
}
