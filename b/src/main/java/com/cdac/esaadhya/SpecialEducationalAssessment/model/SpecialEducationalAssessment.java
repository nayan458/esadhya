package com.cdac.esaadhya.SpecialEducationalAssessment.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("T_Special_Educational_Assessment")
public class SpecialEducationalAssessment {
	@Id
	private String id;
	
    private String childId; // registrationNo

    // Food Habits
    private String eating;
    private String drinking;
    private String toiletHabits;
    private String brushing;
    private String bathing;
    private String removingClothes;
    private String unbuttoningButtoning;
    private String wearingShoes;
    private String grooming;

    // Motor Skills
    private String grossMotor;
    private String fineMotor;

    // Sensory
    private String sensory;

    // Socialization
    private String languageCommunication;
    private String socialBehavior;
    private String mobilityNeighborhood;

    // Cognitive
    private String attention;
    private String identificationFamiliar;
    private String useFamiliarObjects;
    private String followingInstructions;
    private String awarenessHazards;
    private String conceptColor;
    private String conceptSize;
    private String conceptSex;
    private String conceptShape;
    private String conceptNumber;
    private String conceptTime;
    private String conceptMoney;

    // Academic
    private String reading;
    private String writing;
    private String arithmetic;

    // Prevocational
    private String prevocationalAbility;
    private String itemInterest;
    private String itemDislike;

    // Behavior
    private String behaviorProblems;

    // Other
    private String other;

    // Recommendations
    private String recommendations;

    // Signature
    private String signatureSE;
    
    
	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public String getChildId() {
		return childId;
	}

	public void setChildId(String childId) {
		this.childId = childId;
	}

	public String getEating() {
		return eating;
	}

	public void setEating(String eating) {
		this.eating = eating;
	}

	public String getDrinking() {
		return drinking;
	}

	public void setDrinking(String drinking) {
		this.drinking = drinking;
	}

	public String getToiletHabits() {
		return toiletHabits;
	}

	public void setToiletHabits(String toiletHabits) {
		this.toiletHabits = toiletHabits;
	}

	public String getBrushing() {
		return brushing;
	}

	public void setBrushing(String brushing) {
		this.brushing = brushing;
	}

	public String getBathing() {
		return bathing;
	}

	public void setBathing(String bathing) {
		this.bathing = bathing;
	}

	public String getRemovingClothes() {
		return removingClothes;
	}

	public void setRemovingClothes(String removingClothes) {
		this.removingClothes = removingClothes;
	}

	public String getUnbuttoningButtoning() {
		return unbuttoningButtoning;
	}

	public void setUnbuttoningButtoning(String unbuttoningButtoning) {
		this.unbuttoningButtoning = unbuttoningButtoning;
	}

	public String getWearingShoes() {
		return wearingShoes;
	}

	public void setWearingShoes(String wearingShoes) {
		this.wearingShoes = wearingShoes;
	}

	public String getGrooming() {
		return grooming;
	}

	public void setGrooming(String grooming) {
		this.grooming = grooming;
	}

	public String getGrossMotor() {
		return grossMotor;
	}

	public void setGrossMotor(String grossMotor) {
		this.grossMotor = grossMotor;
	}

	public String getFineMotor() {
		return fineMotor;
	}

	public void setFineMotor(String fineMotor) {
		this.fineMotor = fineMotor;
	}

	public String getSensory() {
		return sensory;
	}

	public void setSensory(String sensory) {
		this.sensory = sensory;
	}

	public String getLanguageCommunication() {
		return languageCommunication;
	}

	public void setLanguageCommunication(String languageCommunication) {
		this.languageCommunication = languageCommunication;
	}

	public String getSocialBehavior() {
		return socialBehavior;
	}

	public void setSocialBehavior(String socialBehavior) {
		this.socialBehavior = socialBehavior;
	}

	public String getMobilityNeighborhood() {
		return mobilityNeighborhood;
	}

	public void setMobilityNeighborhood(String mobilityNeighborhood) {
		this.mobilityNeighborhood = mobilityNeighborhood;
	}

	public String getAttention() {
		return attention;
	}

	public void setAttention(String attention) {
		this.attention = attention;
	}

	public String getIdentificationFamiliar() {
		return identificationFamiliar;
	}

	public void setIdentificationFamiliar(String identificationFamiliar) {
		this.identificationFamiliar = identificationFamiliar;
	}

	public String getUseFamiliarObjects() {
		return useFamiliarObjects;
	}

	public void setUseFamiliarObjects(String useFamiliarObjects) {
		this.useFamiliarObjects = useFamiliarObjects;
	}

	public String getFollowingInstructions() {
		return followingInstructions;
	}

	public void setFollowingInstructions(String followingInstructions) {
		this.followingInstructions = followingInstructions;
	}

	public String getAwarenessHazards() {
		return awarenessHazards;
	}

	public void setAwarenessHazards(String awarenessHazards) {
		this.awarenessHazards = awarenessHazards;
	}

	public String getConceptColor() {
		return conceptColor;
	}

	public void setConceptColor(String conceptColor) {
		this.conceptColor = conceptColor;
	}

	public String getConceptSize() {
		return conceptSize;
	}

	public void setConceptSize(String conceptSize) {
		this.conceptSize = conceptSize;
	}

	public String getConceptSex() {
		return conceptSex;
	}

	public void setConceptSex(String conceptSex) {
		this.conceptSex = conceptSex;
	}

	public String getConceptShape() {
		return conceptShape;
	}

	public void setConceptShape(String conceptShape) {
		this.conceptShape = conceptShape;
	}

	public String getConceptNumber() {
		return conceptNumber;
	}

	public void setConceptNumber(String conceptNumber) {
		this.conceptNumber = conceptNumber;
	}

	public String getConceptTime() {
		return conceptTime;
	}

	public void setConceptTime(String conceptTime) {
		this.conceptTime = conceptTime;
	}

	public String getConceptMoney() {
		return conceptMoney;
	}

	public void setConceptMoney(String conceptMoney) {
		this.conceptMoney = conceptMoney;
	}

	public String getReading() {
		return reading;
	}

	public void setReading(String reading) {
		this.reading = reading;
	}

	public String getWriting() {
		return writing;
	}

	public void setWriting(String writing) {
		this.writing = writing;
	}

	public String getArithmetic() {
		return arithmetic;
	}

	public void setArithmetic(String arithmetic) {
		this.arithmetic = arithmetic;
	}

	public String getPrevocationalAbility() {
		return prevocationalAbility;
	}

	public void setPrevocationalAbility(String prevocationalAbility) {
		this.prevocationalAbility = prevocationalAbility;
	}

	public String getItemInterest() {
		return itemInterest;
	}

	public void setItemInterest(String itemInterest) {
		this.itemInterest = itemInterest;
	}

	public String getItemDislike() {
		return itemDislike;
	}

	public void setItemDislike(String itemDislike) {
		this.itemDislike = itemDislike;
	}

	public String getBehaviorProblems() {
		return behaviorProblems;
	}

	public void setBehaviorProblems(String behaviorProblems) {
		this.behaviorProblems = behaviorProblems;
	}

	public String getOther() {
		return other;
	}

	public void setOther(String other) {
		this.other = other;
	}

	public String getRecommendations() {
		return recommendations;
	}

	public void setRecommendations(String recommendations) {
		this.recommendations = recommendations;
	}

	public String getsignatureSE() {
		return signatureSE;
	}

	public void setSEsignature(String signatureSE) {
		this.signatureSE = signatureSE;
	}
    
	public SpecialEducationalAssessment() {
		// TODO Auto-generated constructor stub
	}
}
