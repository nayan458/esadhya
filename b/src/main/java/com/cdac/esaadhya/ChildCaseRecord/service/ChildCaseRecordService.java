package com.cdac.esaadhya.ChildCaseRecord.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.cdac.esaadhya.ChildCaseRecord.model.ChildCaseRecord;
import com.cdac.esaadhya.ChildCaseRecord.repository.ChildCaseRecordRepository;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class ChildCaseRecordService {

	@Autowired
	private ChildCaseRecordRepository repository;

	private static final Logger log = LoggerFactory.getLogger(ChildCaseRecordService.class);

	/**
	 * Check if a case record exists for the child
	 */
//	public boolean checkIfExists(String childId, String registrationNo) {
//		return repository.existsByChildIdAndRegistrationNo(childId, registrationNo);
//	}
	public boolean checkIfExists(String childId, String registrationNo) {

		log.debug("Checking existence of record | childId={}, registrationNo={}", childId, registrationNo);

		boolean exists = repository.existsByChildIdAndRegistrationNo(childId, registrationNo);

		log.debug("Existence check result | childId={}, registrationNo={}, exists={}", childId, registrationNo, exists);

		return exists;
	}

	/**
	 * Get complete case record
	 */
//	public ChildCaseRecord getCompleteRecord(String childId, String registrationNo) {
//		return repository.findByChildIdAndRegistrationNo(childId, registrationNo);
//	}
	public ChildCaseRecord getCompleteRecord(String childId, String registrationNo) {

		log.debug("Fetching complete record | childId={}, registrationNo={}", childId, registrationNo);

		ChildCaseRecord record = repository.findByChildIdAndRegistrationNo(childId, registrationNo);

		if (record == null) {
			log.debug("No record found | childId={}, registrationNo={}", childId, registrationNo);
		} else {
			log.debug("Complete record found | childId={}, registrationNo={}", childId, registrationNo);
		}

		return record;
	}

	/**
	 * Create or update entire case record
	 */
//	public ChildCaseRecord saveCompleteRecord(ChildCaseRecord record) {
//		// Check if record exists
//		ChildCaseRecord existingRecord = repository.findByChildIdAndRegistrationNo(record.getChildId(),
//				record.getRegistrationNo());
//
//		if (existingRecord != null) {
//			// Update existing record
//			record.setId(existingRecord.getId());
//
//			// Get existing metadata or create new
//			ChildCaseRecord.Metadata metadata;
//			if (existingRecord.getMetadata() != null) {
//				metadata = existingRecord.getMetadata();
//				// Preserve the original submission date from when the record was first created
//			} else {
//				metadata = new ChildCaseRecord.Metadata();
//				metadata.setSubmissionDate(LocalDateTime.now()); // Set submission date only for new records
//			}
//
//			// Update metadata
//			metadata.setLastUpdated(LocalDateTime.now());
//
//			// Calculate completion status
//			int completedSections = calculateCompletedSections(record);
//			metadata.setCompletedSections(completedSections);
//			metadata.setTotalSections(6);
//			metadata.setCompletionPercentage((completedSections * 100) / 6);
//			metadata.setCompletedSectionNames(getCompletedSectionNames(record));
//
//			// Set status based on completion
//			if (completedSections == 6) {
//				metadata.setStatus("completed");
//			} else {
//				metadata.setStatus("in-progress");
//			}
//
//			record.setMetadata(metadata);
//
//		} else {
//			// Create new record
//			ChildCaseRecord.Metadata metadata = new ChildCaseRecord.Metadata();
//			metadata.setSubmissionDate(LocalDateTime.now()); // Set initial submission date
//			metadata.setLastUpdated(LocalDateTime.now());
//
//			// Calculate completion status
//			int completedSections = calculateCompletedSections(record);
//			metadata.setCompletedSections(completedSections);
//			metadata.setTotalSections(6);
//			metadata.setCompletionPercentage((completedSections * 100) / 6);
//			metadata.setCompletedSectionNames(getCompletedSectionNames(record));
//
//			// Set status based on completion
//			if (completedSections == 6) {
//				metadata.setStatus("completed");
//			} else {
//				metadata.setStatus("in-progress");
//			}
//
//			record.setMetadata(metadata);
//		}
//
//		return repository.save(record);
//	}
	public ChildCaseRecord saveCompleteRecord(ChildCaseRecord record) {

		String childId = record.getChildId();
		String registrationNo = record.getRegistrationNo();

		log.info("Saving complete record | childId={}, registrationNo={}", childId, registrationNo);

		// ---- Check if record exists ----
		ChildCaseRecord existingRecord = repository.findByChildIdAndRegistrationNo(childId, registrationNo);

		boolean isUpdate = existingRecord != null;

		if (isUpdate) {
			log.info("Existing record found. Updating record | childId={}, registrationNo={}", childId, registrationNo);

			// Preserve ID
			record.setId(existingRecord.getId());

			// ---- Metadata handling ----
			ChildCaseRecord.Metadata metadata = existingRecord.getMetadata() != null ? existingRecord.getMetadata()
					: new ChildCaseRecord.Metadata();

			if (metadata.getSubmissionDate() == null) {
				metadata.setSubmissionDate(LocalDateTime.now());
			}

			metadata.setLastUpdated(LocalDateTime.now());

			// ---- Completion calculation ----
			int completedSections = calculateCompletedSections(record);

			log.debug("Calculated completed sections | childId={}, completedSections={}", childId, completedSections);

			metadata.setCompletedSections(completedSections);
			metadata.setTotalSections(6);
			metadata.setCompletionPercentage((completedSections * 100) / 6);
			metadata.setCompletedSectionNames(getCompletedSectionNames(record));
			metadata.setStatus(completedSections == 6 ? "completed" : "in-progress");

			record.setMetadata(metadata);

		} else {
			log.info("No existing record found. Creating new record | childId={}, registrationNo={}", childId,
					registrationNo);

			// ---- New record metadata ----
			ChildCaseRecord.Metadata metadata = new ChildCaseRecord.Metadata();
			metadata.setSubmissionDate(LocalDateTime.now());
			metadata.setLastUpdated(LocalDateTime.now());

			int completedSections = calculateCompletedSections(record);

			log.debug("Calculated completed sections for new record | childId={}, completedSections={}", childId,
					completedSections);

			metadata.setCompletedSections(completedSections);
			metadata.setTotalSections(6);
			metadata.setCompletionPercentage((completedSections * 100) / 6);
			metadata.setCompletedSectionNames(getCompletedSectionNames(record));
			metadata.setStatus(completedSections == 6 ? "completed" : "in-progress");

			record.setMetadata(metadata);
		}

		ChildCaseRecord savedRecord = repository.save(record);

		log.info("Complete record saved successfully | childId={}, registrationNo={}", childId, registrationNo);

		return savedRecord;
	}

	/**
	 * Calculate how many sections are completed (non-null)
	 */
//	private int calculateCompletedSections(ChildCaseRecord record) {
//		int count = 0;
//		if (record.getIdentification() != null)
//			count++;
//		if (record.getDemographics() != null)
//			count++;
//		if (record.getCaseHistory() != null)
//			count++;
//		if (record.getMedicalDevelopmental() != null)
//			count++;
//		if (record.getSocialEnvironmental() != null)
//			count++;
//		if (record.getAssessment() != null)
//			count++;
//		return count;
//	}
	private int calculateCompletedSections(ChildCaseRecord record) {

		int count = 0;

		if (record.getIdentification() != null)
			count++;
		if (record.getDemographics() != null)
			count++;
		if (record.getCaseHistory() != null)
			count++;
		if (record.getMedicalDevelopmental() != null)
			count++;
		if (record.getSocialEnvironmental() != null)
			count++;
		if (record.getAssessment() != null)
			count++;

		log.debug("Calculated completed sections | count={}", count);

		return count;
	}

	/**
	 * Get list of completed section names
	 */
//	private List<String> getCompletedSectionNames(ChildCaseRecord record) {
//		List<String> completedSections = new ArrayList<>();
//		if (record.getIdentification() != null)
//			completedSections.add("identification");
//		if (record.getDemographics() != null)
//			completedSections.add("demographics");
//		if (record.getCaseHistory() != null)
//			completedSections.add("casehistory");
//		if (record.getMedicalDevelopmental() != null)
//			completedSections.add("medicaldevelopmental");
//		if (record.getSocialEnvironmental() != null)
//			completedSections.add("socialenvironmental");
//		if (record.getAssessment() != null)
//			completedSections.add("assessment");
//		return completedSections;
//	}
	private List<String> getCompletedSectionNames(ChildCaseRecord record) {

		List<String> completedSections = new ArrayList<>();

		if (record.getIdentification() != null)
			completedSections.add("identification");
		if (record.getDemographics() != null)
			completedSections.add("demographics");
		if (record.getCaseHistory() != null)
			completedSections.add("casehistory");
		if (record.getMedicalDevelopmental() != null)
			completedSections.add("medicaldevelopmental");
		if (record.getSocialEnvironmental() != null)
			completedSections.add("socialenvironmental");
		if (record.getAssessment() != null)
			completedSections.add("assessment");

		log.debug("Completed sections identified | sections={}", completedSections);

		return completedSections;
	}

	/**
	 * Update specific section
	 */

	/**
	 * Update specific section
	 */
//	public ChildCaseRecord updateSection(String childId, String registrationNo, String sectionName,
//			Object sectionData) {
//
//		log.info("Updating section '{}' for childId={}, registrationNo={}", sectionName, childId, registrationNo);
//
//		ChildCaseRecord existingRecord = repository.findByChildIdAndRegistrationNo(childId, registrationNo);
//
//		if (existingRecord == null) {
//
//			log.warn("No existing record found. Creating new record | childId={}, registrationNo={}", childId,
//					registrationNo);
//
//			// Create new record if it doesn't exist
//			existingRecord = new ChildCaseRecord();
//			existingRecord.setChildId(childId);
//			existingRecord.setRegistrationNo(registrationNo);
//
//			// Initialize metadata
//			ChildCaseRecord.Metadata metadata = new ChildCaseRecord.Metadata();
//			metadata.setSubmissionDate(LocalDateTime.now()); // Set submission date for new record
//			metadata.setStatus("draft");
//			existingRecord.setMetadata(metadata);
//		}
//
//		// Update the specific section based on section name
//		switch (sectionName.toLowerCase()) {
//		case "identification":
//			existingRecord.setIdentification((ChildCaseRecord.IdentificationSection) sectionData);
//			break;
//		case "demographics":
//			existingRecord.setDemographics((ChildCaseRecord.DemographicsSection) sectionData);
//			break;
//		case "casehistory":
//			existingRecord.setCaseHistory((ChildCaseRecord.CaseHistorySection) sectionData);
//			break;
//		case "medicaldevelopmental":
//			existingRecord.setMedicalDevelopmental((ChildCaseRecord.MedicalDevelopmentalSection) sectionData);
//			break;
//		case "socialenvironmental":
//			existingRecord.setSocialEnvironmental((ChildCaseRecord.SocialEnvironmentalSection) sectionData);
//			break;
//		case "assessment":
//			existingRecord.setAssessment((ChildCaseRecord.AssessmentSection) sectionData);
//			break;
//		default:
//			throw new IllegalArgumentException("Invalid section name: " + sectionName);
//		}
//
//		// Update metadata
//		updateMetadata(existingRecord, sectionName);
//
//		return repository.save(existingRecord);
//	}

	public ChildCaseRecord updateSection(String childId, String registrationNo, String sectionName,
			Object sectionData) {

		// ---- ENTRY LOG (business intent) ----
		log.info("Updating section '{}' | childId={}, registrationNo={}", sectionName, childId, registrationNo);

		try {
			// ---- FETCH EXISTING RECORD ----
			ChildCaseRecord existingRecord = repository.findByChildIdAndRegistrationNo(childId, registrationNo);

			// ---- HANDLE NEW RECORD CASE ----
			if (existingRecord == null) {

				log.warn("No existing record found. Creating new record | childId={}, registrationNo={}", childId,
						registrationNo);

				existingRecord = new ChildCaseRecord();
				existingRecord.setChildId(childId);
				existingRecord.setRegistrationNo(registrationNo);

				ChildCaseRecord.Metadata metadata = new ChildCaseRecord.Metadata();
				metadata.setSubmissionDate(LocalDateTime.now());
				metadata.setStatus("draft");

				existingRecord.setMetadata(metadata);
			}

			// ---- UPDATE SECTION ----
			switch (sectionName.toLowerCase()) {

			case "identification":
				existingRecord.setIdentification((ChildCaseRecord.IdentificationSection) sectionData);
				break;

			case "demographics":
				existingRecord.setDemographics((ChildCaseRecord.DemographicsSection) sectionData);
				break;

			case "casehistory":
				existingRecord.setCaseHistory((ChildCaseRecord.CaseHistorySection) sectionData);
				break;

			case "medicaldevelopmental":
				existingRecord.setMedicalDevelopmental((ChildCaseRecord.MedicalDevelopmentalSection) sectionData);
				break;

			case "socialenvironmental":
				existingRecord.setSocialEnvironmental((ChildCaseRecord.SocialEnvironmentalSection) sectionData);
				break;

			case "assessment":
				existingRecord.setAssessment((ChildCaseRecord.AssessmentSection) sectionData);
				break;

			default:
				log.error("Invalid section name received: '{}' | childId={}, registrationNo={}", sectionName, childId,
						registrationNo);
				throw new IllegalArgumentException("Invalid section name: " + sectionName);
			}

			// ---- UPDATE METADATA ----
			updateMetadata(existingRecord, sectionName);

			// ---- SAVE RECORD ----
			ChildCaseRecord savedRecord = repository.save(existingRecord);

			// ---- SUCCESS LOG ----
			log.info("Section '{}' updated successfully | childId={}, registrationNo={}", sectionName, childId,
					registrationNo);

			return savedRecord;

		} catch (IllegalArgumentException e) {
			// ---- BUSINESS VALIDATION ERROR ----
			log.warn("Business validation failed while updating section '{}' | childId={}, registrationNo={}",
					sectionName, childId, registrationNo);
			throw e;

		} catch (Exception e) {
			// ---- UNEXPECTED ERROR ----
			log.error("Unexpected error while updating section '{}' | childId={}, registrationNo={}", sectionName,
					childId, registrationNo, e);
			throw e;
		}
	}

	/**
	 * Update metadata for section completion
	 */

	/**
	 * Update metadata for section completion
	 */
//	private void updateMetadata(ChildCaseRecord record, String updatedSection) {
//		ChildCaseRecord.Metadata metadata = record.getMetadata();
//		if (metadata == null) {
//			metadata = new ChildCaseRecord.Metadata();
//			metadata.setSubmissionDate(LocalDateTime.now()); // Set submission date if null
//			metadata.setStatus("draft");
//			record.setMetadata(metadata);
//		}
//
//		metadata.setLastUpdated(LocalDateTime.now());
//
//		// Track completed sections
//		List<String> completedSections = metadata.getCompletedSectionNames();
//		if (completedSections == null) {
//			completedSections = new ArrayList<>();
//		}
//
//		// Only add if section is now completed (non-null)
//		boolean sectionCompleted = false;
//		switch (updatedSection.toLowerCase()) {
//		case "identification":
//			sectionCompleted = record.getIdentification() != null;
//			break;
//		case "demographics":
//			sectionCompleted = record.getDemographics() != null;
//			break;
//		case "casehistory":
//			sectionCompleted = record.getCaseHistory() != null;
//			break;
//		case "medicaldevelopmental":
//			sectionCompleted = record.getMedicalDevelopmental() != null;
//			break;
//		case "socialenvironmental":
//			sectionCompleted = record.getSocialEnvironmental() != null;
//			break;
//		case "assessment":
//			sectionCompleted = record.getAssessment() != null;
//			break;
//		}
//
//		if (sectionCompleted && !completedSections.contains(updatedSection.toLowerCase())) {
//			completedSections.add(updatedSection.toLowerCase());
//			metadata.setCompletedSectionNames(completedSections);
//			metadata.setCompletedSections(completedSections.size());
//
//			// Calculate completion percentage (6 sections total)
//			if (completedSections.size() == 6) {
//				metadata.setCompletionPercentage(100);
//				metadata.setStatus("completed");
//			} else {
//				metadata.setCompletionPercentage((completedSections.size() * 100) / 6);
//				metadata.setStatus("in-progress");
//			}
//		}
//
//		// Ensure totalSections is set
//		metadata.setTotalSections(6);
//	}
	private void updateMetadata(ChildCaseRecord record, String updatedSection) {

		log.debug("Updating metadata for section | section={}", updatedSection);

		ChildCaseRecord.Metadata metadata = record.getMetadata();
		if (metadata == null) {
			metadata = new ChildCaseRecord.Metadata();
			metadata.setSubmissionDate(LocalDateTime.now());
			metadata.setStatus("draft");
			record.setMetadata(metadata);

			log.debug("Metadata initialized for new record");
		}

		metadata.setLastUpdated(LocalDateTime.now());

		// ---- Track completed sections ----
		List<String> completedSections = metadata.getCompletedSectionNames();
		if (completedSections == null) {
			completedSections = new ArrayList<>();
		}

		boolean sectionCompleted = false;

		switch (updatedSection.toLowerCase()) {
		case "identification":
			sectionCompleted = record.getIdentification() != null;
			break;
		case "demographics":
			sectionCompleted = record.getDemographics() != null;
			break;
		case "casehistory":
			sectionCompleted = record.getCaseHistory() != null;
			break;
		case "medicaldevelopmental":
			sectionCompleted = record.getMedicalDevelopmental() != null;
			break;
		case "socialenvironmental":
			sectionCompleted = record.getSocialEnvironmental() != null;
			break;
		case "assessment":
			sectionCompleted = record.getAssessment() != null;
			break;
		default:
			log.warn("Unknown section name received while updating metadata | section={}", updatedSection);
			break;
		}

		if (sectionCompleted && !completedSections.contains(updatedSection.toLowerCase())) {

			completedSections.add(updatedSection.toLowerCase());
			metadata.setCompletedSectionNames(completedSections);
			metadata.setCompletedSections(completedSections.size());

			int completionPercentage = (completedSections.size() * 100) / 6;

			metadata.setCompletionPercentage(completionPercentage);
			metadata.setStatus(completedSections.size() == 6 ? "completed" : "in-progress");

			log.debug("Metadata updated | sectionAdded={}, completedSections={}, completionPercentage={}",
					updatedSection, completedSections.size(), completionPercentage);
		}

		metadata.setTotalSections(6);
	}

	/**
	 * Submit final record
	 */
//	public ChildCaseRecord submitRecord(String childId, String registrationNo, String submittedBy) {
//		ChildCaseRecord record = repository.findByChildIdAndRegistrationNo(childId, registrationNo);
//
//		if (record == null) {
//			throw new RuntimeException("Record not found for child: " + childId);
//		}
//
//		// Get existing metadata or create new
//		ChildCaseRecord.Metadata metadata;
//		if (record.getMetadata() == null) {
//			metadata = new ChildCaseRecord.Metadata();
//			metadata.setSubmissionDate(LocalDateTime.now());
//		} else {
//			metadata = record.getMetadata();
//			// Preserve existing submission date
//			if (metadata.getSubmissionDate() == null) {
//				metadata.setSubmissionDate(LocalDateTime.now());
//			}
//		}
//
//		metadata.setStatus("submitted");
//		metadata.setSubmittedBy(submittedBy); // Set submittedBy only here for final submission
//		metadata.setLastUpdated(LocalDateTime.now());
//
//		// Ensure completion data is set
//		int completedSections = calculateCompletedSections(record);
//		metadata.setCompletedSections(completedSections);
//		metadata.setTotalSections(6);
//		metadata.setCompletionPercentage((completedSections * 100) / 6);
//		metadata.setCompletedSectionNames(getCompletedSectionNames(record));
//
//		record.setMetadata(metadata);
//
//		return repository.save(record);
//	}
	public ChildCaseRecord submitRecord(String childId, String registrationNo, String submittedBy) {

		log.info("Submitting final record | childId={}, registrationNo={}, submittedBy={}", childId, registrationNo,
				submittedBy);

		ChildCaseRecord record = repository.findByChildIdAndRegistrationNo(childId, registrationNo);

		if (record == null) {
			log.warn("Final submission failed: record not found | childId={}, registrationNo={}", childId,
					registrationNo);
			throw new RuntimeException("Record not found for child: " + childId);
		}

		// ---- Metadata handling ----
		ChildCaseRecord.Metadata metadata = record.getMetadata() != null ? record.getMetadata()
				: new ChildCaseRecord.Metadata();

		if (metadata.getSubmissionDate() == null) {
			metadata.setSubmissionDate(LocalDateTime.now());
		}

		metadata.setStatus("submitted");
		metadata.setSubmittedBy(submittedBy);
		metadata.setLastUpdated(LocalDateTime.now());

		// ---- Completion calculation ----
		int completedSections = calculateCompletedSections(record);

		log.debug("Calculated completed sections at submission | childId={}, completedSections={}", childId,
				completedSections);

		metadata.setCompletedSections(completedSections);
		metadata.setTotalSections(6);
		metadata.setCompletionPercentage((completedSections * 100) / 6);
		metadata.setCompletedSectionNames(getCompletedSectionNames(record));

		record.setMetadata(metadata);

		ChildCaseRecord savedRecord = repository.save(record);

		log.info("Final record submitted successfully | childId={}, registrationNo={}", childId, registrationNo);

		return savedRecord;
	}

	/**
	 * Get specific section
	 */
//	public Object getSection(String childId, String registrationNo, String sectionName) {
//		ChildCaseRecord record = repository.findByChildIdAndRegistrationNo(childId, registrationNo);
//
//		if (record == null) {
//			return null;
//		}
//
//		switch (sectionName.toLowerCase()) {
//		case "identification":
//			return record.getIdentification();
//		case "demographics":
//			return record.getDemographics();
//		case "casehistory":
//			return record.getCaseHistory();
//		case "medicaldevelopmental":
//			return record.getMedicalDevelopmental();
//		case "socialenvironmental":
//			return record.getSocialEnvironmental();
//		case "assessment":
//			return record.getAssessment();
//		default:
//			throw new IllegalArgumentException("Invalid section name: " + sectionName);
//		}
//	}
	public Object getSection(String childId, String registrationNo, String sectionName) {

		log.debug("Fetching section | childId={}, registrationNo={}, section={}", childId, registrationNo, sectionName);

		ChildCaseRecord record = repository.findByChildIdAndRegistrationNo(childId, registrationNo);

		if (record == null) {
			log.debug("No record found while fetching section | childId={}, registrationNo={}", childId,
					registrationNo);
			return null;
		}

		switch (sectionName.toLowerCase()) {
		case "identification":
			return record.getIdentification();
		case "demographics":
			return record.getDemographics();
		case "casehistory":
			return record.getCaseHistory();
		case "medicaldevelopmental":
			return record.getMedicalDevelopmental();
		case "socialenvironmental":
			return record.getSocialEnvironmental();
		case "assessment":
			return record.getAssessment();
		default:
			log.warn("Invalid section name requested | section={}", sectionName);
			throw new IllegalArgumentException("Invalid section name: " + sectionName);
		}
	}

}