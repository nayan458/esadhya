package com.cdac.esaadhya.glad.service;

import com.cdac.esaadhya.glad.exception.ResourceNotFoundException;
import com.cdac.esaadhya.glad.model.GladObservationResponse;
import com.cdac.esaadhya.glad.repository.GladObservationRepository;
import com.cdac.esaadhya.glad.repository.SubjectRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

@Service
public class GladObservationService {

	@Autowired
	private GladObservationRepository gladObservationRepository;

	@Autowired
	private SubjectRepository subjectRepository;

	/**
	 * Save a new observation response with proper section and subsection
	 * formatting. Ensures no duplicate records for the same childId and subjectId.
	 */
	public GladObservationResponse saveObservation(GladObservationResponse observationResponse) {
		// Validate the subjectId exists in the database
		boolean subjectExists = subjectRepository.existsById(observationResponse.getSubjectId());
		if (!subjectExists) {
			throw new IllegalArgumentException("Invalid subjectId: Subject does not exist.");
		}
		// Check if a record with the same childId and subjectId already exists
		GladObservationResponse existingObservation = gladObservationRepository
				.findByChildIdAndSubjectId(observationResponse.getChildId(), observationResponse.getSubjectId());

		if (existingObservation != null) {
			throw new IllegalArgumentException("Observation already exists for the given childId and subjectId.");
		}
		// Process and format sections and subsections
		Map<String, GladObservationResponse.Section> sectionMap = new HashMap<>();

		for (GladObservationResponse.Section section : observationResponse.getResponses()) {
			for (GladObservationResponse.Subsection subsection : section.getResponseData()) {
				String sectionId = section.getSectionid();
				String sectionName = section.getSectionname();
				GladObservationResponse.Section existingSection = sectionMap.get(sectionId);

				if (existingSection == null) {
					existingSection = new GladObservationResponse.Section();
					existingSection.setSectionid(sectionId);
					existingSection.setSectionname(sectionName);
					existingSection.setResponseData(new ArrayList<>());
					sectionMap.put(sectionId, existingSection);
				}

				GladObservationResponse.Subsection newSubsection = new GladObservationResponse.Subsection();
				newSubsection.setSubsecid(subsection.getSubsecid());
				newSubsection.setSubsecname(subsection.getSubsecname());
				newSubsection.setResponse(subsection.getResponse());
				existingSection.getResponseData().add(newSubsection);
			}
		}

		observationResponse.setResponses(new ArrayList<>(sectionMap.values()));

		// Save the formatted observation response
		return gladObservationRepository.save(observationResponse);
	}

	public GladObservationResponse updateObservation(GladObservationResponse observationResponse) {
		// Find the existing record
		GladObservationResponse existingObservation = gladObservationRepository
				.findByChildIdAndSubjectId(observationResponse.getChildId(), observationResponse.getSubjectId());

		if (existingObservation == null) {
			throw new ResourceNotFoundException("Observation not found for the given childId and subjectId.");
		}

		// Update the existing record with new data
		existingObservation.setInstructorId(observationResponse.getInstructorId());
		existingObservation.setResponses(observationResponse.getResponses());

		// Save and return the updated record
		return gladObservationRepository.save(existingObservation);
	}

	/**
	 * Find an observation by childId.
	 */
	public GladObservationResponse findObservationByChildId(String childId) {
		// Search for an observation with the given childId
		return gladObservationRepository.findByChildId(childId);
	}

	public GladObservationResponse findObservationByChildIdAndSubjectId(String childId, String subjectId) {
		// Fetch observation from the repository
		return gladObservationRepository.findByChildIdAndSubjectId(childId, subjectId);
	}
}
