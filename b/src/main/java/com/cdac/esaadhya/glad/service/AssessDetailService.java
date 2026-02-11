package com.cdac.esaadhya.glad.service;

import com.cdac.esaadhya.glad.exception.ResourceNotFoundException;
import com.cdac.esaadhya.glad.model.AssessDetail;
import com.cdac.esaadhya.glad.model.response.SectionSubsectionResponse;
import com.cdac.esaadhya.glad.repository.AssessDetailRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AssessDetailService {

	@Autowired
	private AssessDetailRepository repository;

	/**
	 * Fetches sections and their subsections for a given language.
	 */
	public List<SectionSubsectionResponse> getSectionsWithSubsections(String language) {
		// Define section names based on the language
		List<String> sectionNames = getSectionNamesByLanguage(language);
		String assesstypeid = "ASSESSTYPE_3";

		// Fetch data
		List<AssessDetail> assessDetails = repository.findBySectionnameInAndAssesstypeid(sectionNames, assesstypeid);

		// Handle no data found
		if (assessDetails.isEmpty()) {
			throw new ResourceNotFoundException("No assess details found for the given sections and assess type.");
		}

		// Map data to response
		return assessDetails.stream().map(detail -> new SectionSubsectionResponse(detail.getSectionid(),
				detail.getSectionname(), detail.getSubsection_details())).collect(Collectors.toList());
	}

	/**
	 * Get section names based on the language.
	 */
	private List<String> getSectionNamesByLanguage(String language) {
		switch (language) {
		case "English":
			return List.of("Reading Comprehension", "Oral Reading", "Silent Reading", "Writing");
		case "Hindi":
			return List.of("Reading Comprehension(Hindi)", "Oral Reading(Hindi)", "Silent Reading(Hindi)",
					"writing(Hindi)");
		case "Maths":
			return List.of("Arithmetic Computation", "Arithmetic Reasoning");
		default:
			throw new IllegalArgumentException("Unsupported language: " + language);
		}
	}
}
