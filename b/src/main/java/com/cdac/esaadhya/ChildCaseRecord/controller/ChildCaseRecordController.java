package com.cdac.esaadhya.ChildCaseRecord.controller;

import java.util.HashMap;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.ChildCaseRecord.dto.CaseHistoryRequestDTO;
import com.cdac.esaadhya.ChildCaseRecord.dto.CaseHistorySectionDTO;
import com.cdac.esaadhya.ChildCaseRecord.dto.DemographicsRequestDTO;
import com.cdac.esaadhya.ChildCaseRecord.dto.DemographicsSectionDTO;
import com.cdac.esaadhya.ChildCaseRecord.dto.IdentificationRequestDTO;
import com.cdac.esaadhya.ChildCaseRecord.dto.IdentificationSectionDTO;
import com.cdac.esaadhya.ChildCaseRecord.dto.MedicalDevelopmentalRequestDTO;
import com.cdac.esaadhya.ChildCaseRecord.dto.MedicalDevelopmentalSectionDTO;
import com.cdac.esaadhya.ChildCaseRecord.dto.SocialEnvironmentRequestDTO;
import com.cdac.esaadhya.ChildCaseRecord.dto.SocialEnvironmentSectionDTO;
import com.cdac.esaadhya.ChildCaseRecord.model.ChildCaseRecord;
import com.cdac.esaadhya.ChildCaseRecord.service.ChildCaseRecordService;
import com.fasterxml.jackson.databind.ObjectMapper;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/child-case-record")
@CrossOrigin(origins = "*")
public class ChildCaseRecordController {

	@Autowired
	private ChildCaseRecordService childCaseRecordService;

	private static final Logger log = LoggerFactory.getLogger(ChildCaseRecordController.class);

	@GetMapping("/test")
	public String test() {
		log.debug("DEBUG log working");
		log.info("INFO log working");
		return "OK";
	}

	// ==================== EXISTENCE CHECK ====================

//	@GetMapping("/isexist/{childId}/{registrationNo}")
//	public ResponseEntity<?> checkRecordExists(@PathVariable String childId, @PathVariable String registrationNo) {
//		try {
//			boolean exists = childCaseRecordService.checkIfExists(childId, registrationNo);
//			Map<String, Object> response = new HashMap<>();
//			response.put("exists", exists);
//			return ResponseEntity.ok(response);
//		} catch (Exception e) {
//			return ResponseEntity.badRequest().body("Error checking record: " + e.getMessage());
//		}
//	}
	@GetMapping("/isexist/{childId}/{registrationNo}")
	public ResponseEntity<?> checkRecordExists(@PathVariable String childId, @PathVariable String registrationNo) {

		log.info("API CALL: Check record existence | childId={}, registrationNo={}", childId, registrationNo);

		try {
			boolean exists = childCaseRecordService.checkIfExists(childId, registrationNo);

			log.debug("Record existence result | childId={}, registrationNo={}, exists={}", childId, registrationNo,
					exists);

			Map<String, Object> response = new HashMap<>();
			response.put("exists", exists);

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			log.error("Error while checking record existence | childId={}, registrationNo={}", childId, registrationNo,
					e);

			return ResponseEntity.badRequest().body("Error checking record");
		}
	}

	// ==================== COMPLETE RECORD OPERATIONS ====================

//	@PostMapping("/complete/submit")
//	public ResponseEntity<?> saveCompleteRecord(@RequestBody ChildCaseRecord record) {
//		try {
//			// Validate required fields
//			if (record.getChildId() == null || record.getRegistrationNo() == null) {
//				return ResponseEntity.badRequest().body("childId and registrationNo are required");
//			}
//
//			ChildCaseRecord savedRecord = childCaseRecordService.saveCompleteRecord(record);
//			return ResponseEntity.ok(savedRecord);
//		} catch (Exception e) {
//			return ResponseEntity.badRequest().body("Error saving complete record: " + e.getMessage());
//		}
//	}
	@PostMapping("/complete/submit")
	public ResponseEntity<?> saveCompleteRecord(@RequestBody ChildCaseRecord record) {

		log.info("API CALL: Save complete record | childId={}, registrationNo={}", record.getChildId(),
				record.getRegistrationNo());

		try {
			// ---- Validation ----
			if (record.getChildId() == null || record.getRegistrationNo() == null) {

				log.warn("Validation failed: childId or registrationNo missing");

				return ResponseEntity.badRequest().body("childId and registrationNo are required");
			}

			// ---- Service Call ----
			ChildCaseRecord savedRecord = childCaseRecordService.saveCompleteRecord(record);

			log.info("Complete record saved successfully | childId={}, registrationNo={}", record.getChildId(),
					record.getRegistrationNo());

			return ResponseEntity.ok(savedRecord);

		} catch (Exception e) {

			log.error("Error saving complete record | childId={}, registrationNo={}", record.getChildId(),
					record.getRegistrationNo(), e);

			return ResponseEntity.badRequest().body("Error saving complete record");
		}
	}

//	@GetMapping("/complete/get/{childId}/{registrationNo}")
//	public ResponseEntity<?> getCompleteRecord(@PathVariable String childId, @PathVariable String registrationNo) {
//		try {
//			ChildCaseRecord record = childCaseRecordService.getCompleteRecord(childId, registrationNo);
//			if (record == null) {
//				return ResponseEntity.notFound().build();
//			}
//			return ResponseEntity.ok(record);
//		} catch (Exception e) {
//			return ResponseEntity.badRequest().body("Error retrieving record: " + e.getMessage());
//		}
//	}
	@GetMapping("/complete/get/{childId}/{registrationNo}")
	public ResponseEntity<?> getCompleteRecord(@PathVariable String childId, @PathVariable String registrationNo) {

		log.info("API CALL: Get complete record | childId={}, registrationNo={}", childId, registrationNo);

		try {
			ChildCaseRecord record = childCaseRecordService.getCompleteRecord(childId, registrationNo);

			if (record == null) {
				log.warn("Record not found | childId={}, registrationNo={}", childId, registrationNo);
				return ResponseEntity.notFound().build();
			}

			log.debug("Record retrieved successfully | childId={}, registrationNo={}", childId, registrationNo);

			return ResponseEntity.ok(record);

		} catch (Exception e) {

			log.error("Error retrieving complete record | childId={}, registrationNo={}", childId, registrationNo, e);

			return ResponseEntity.badRequest().body("Error retrieving record");
		}
	}

	// ==================== SECTION-SPECIFIC ENDPOINTS ====================

	// Section 1: Identification
//	@PostMapping("/section/identification/submit")
//	public ResponseEntity<?> saveIdentificationSection(@RequestBody Map<String, Object> request) {
//		try {
//			String childId = (String) request.get("childId");
//			String registrationNo = (String) request.get("registrationNo");
//			String fullname = (String) request.get("fullname");
//
//			// Extract identification section data
//			ChildCaseRecord.IdentificationSection identification = new ChildCaseRecord.IdentificationSection();
//			identification.setAssessmentdate((String) request.get("assessmentdate"));
//			identification.setInformant((String) request.get("informant"));
//			identification.setEducation((String) request.get("education"));
//			identification.setRefBy((String) request.get("refBy"));
//			identification.setOccupation((String) request.get("occupation"));
//			identification.setLanguagespoken((String) request.get("languagespoken"));
//			identification.setOtherlanguagespoken((String) request.get("otherlanguagespoken"));
//
//			ChildCaseRecord record = childCaseRecordService.updateSection(childId, registrationNo, "identification",
//					identification);
//
//			// Update fullname if provided
//			if (fullname != null && !fullname.isEmpty()) {
//				record.setFullname(fullname);
//				childCaseRecordService.saveCompleteRecord(record);
//			}
//
//			return ResponseEntity.ok(record);
//		} catch (Exception e) {
//			return ResponseEntity.badRequest().body("Error saving identification section: " + e.getMessage());
//		}
//	}
	@PostMapping("/section/identification/submit")
	public ResponseEntity<?> saveIdentificationSection(@Valid @RequestBody IdentificationRequestDTO request) {

		log.info("Saving Identification | childId={}, registrationNo={}", request.getChildId(),
				request.getRegistrationNo());

		IdentificationSectionDTO dto = request.getIdentification();

		ChildCaseRecord.IdentificationSection identification = new ChildCaseRecord.IdentificationSection(
				dto.getAssessmentdate(), dto.getInformant(), dto.getEducation(), dto.getRefBy(), dto.getOccupation(),
				dto.getLanguagespoken(), dto.getOtherlanguagespoken());

		ChildCaseRecord record = childCaseRecordService.updateSection(request.getChildId(), request.getRegistrationNo(),
				"identification", identification);

		if (request.getFullname() != null && !request.getFullname().trim().isEmpty()) {
			record.setFullname(request.getFullname());
			childCaseRecordService.saveCompleteRecord(record);
		}

		return ResponseEntity.ok(record);
	}

//	@GetMapping("/section/identification/get/{childId}/{registrationNo}")
//	public ResponseEntity<?> getIdentificationSection(@PathVariable String childId,
//			@PathVariable String registrationNo) {
//		try {
//			Object section = childCaseRecordService.getSection(childId, registrationNo, "identification");
//			if (section == null) {
//				return ResponseEntity.notFound().build();
//			}
//			return ResponseEntity.ok(section);
//		} catch (Exception e) {
//			return ResponseEntity.badRequest().body("Error retrieving identification section: " + e.getMessage());
//		}
//	}
	@GetMapping("/section/identification/get/{childId}/{registrationNo}")
	public ResponseEntity<?> getIdentificationSection(@PathVariable String childId,
			@PathVariable String registrationNo) {

		log.info("API CALL: Get Identification Section | childId={}, registrationNo={}", childId, registrationNo);

		try {
			Object section = childCaseRecordService.getSection(childId, registrationNo, "identification");

			if (section == null) {
				log.warn("Identification section not found | childId={}, registrationNo={}", childId, registrationNo);
				return ResponseEntity.notFound().build();
			}

			log.debug("Identification section retrieved successfully | childId={}, registrationNo={}", childId,
					registrationNo);

			return ResponseEntity.ok(section);

		} catch (Exception e) {

			log.error("Error retrieving identification section | childId={}, registrationNo={}", childId,
					registrationNo, e);

			return ResponseEntity.badRequest().body("Error retrieving identification section");
		}
	}

	// Section 2: Demographics
//	@PostMapping("/section/demographics/submit")
//	public ResponseEntity<?> saveDemographicsSection(@RequestBody Map<String, Object> request) {
//		try {
//			String childId = (String) request.get("childId");
//			String registrationNo = (String) request.get("registrationNo");
//
//			ChildCaseRecord.DemographicsSection demographics = new ChildCaseRecord.DemographicsSection();
//			demographics.setFathername((String) request.get("fathername"));
//			demographics.setMothername((String) request.get("mothername"));
//			demographics.setLocaladdress((String) request.get("localaddress"));
//			demographics.setPermannentaddress((String) request.get("permannentaddress"));
//			demographics.setFathereducation((String) request.get("fathereducation"));
//			demographics.setMothereducation((String) request.get("mothereducation"));
//			demographics.setFatheroccupation((String) request.get("fatheroccupation"));
//			demographics.setMotheroccupation((String) request.get("motheroccupation"));
//			demographics.setFamilyincome((String) request.get("familyincome"));
//
//			ChildCaseRecord record = childCaseRecordService.updateSection(childId, registrationNo, "demographics",
//					demographics);
//
//			return ResponseEntity.ok(record);
//		} catch (Exception e) {
//			return ResponseEntity.badRequest().body("Error saving demographics section: " + e.getMessage());
//		}
//	}
	@PostMapping("/section/demographics/submit")
	public ResponseEntity<?> saveDemographicsSection(@Valid @RequestBody DemographicsRequestDTO request) {

		log.info("Saving Demographics | childId={}, registrationNo={}", request.getChildId(),
				request.getRegistrationNo());

		DemographicsSectionDTO dto = request.getDemographics();

		ChildCaseRecord.DemographicsSection demographics = new ChildCaseRecord.DemographicsSection(dto.getFathername(),
				dto.getMothername(), dto.getLocaladdress(), dto.getPermannentaddress(), dto.getFathereducation(),
				dto.getMothereducation(), dto.getFatheroccupation(), dto.getMotheroccupation(), dto.getFamilyincome());

		ChildCaseRecord record = childCaseRecordService.updateSection(request.getChildId(), request.getRegistrationNo(),
				"demographics", demographics);

		if (request.getFullname() != null && !request.getFullname().trim().isEmpty()) {
			record.setFullname(request.getFullname());
			childCaseRecordService.saveCompleteRecord(record);
		}

		return ResponseEntity.ok(record);
	}

//	@GetMapping("/section/demographics/get/{childId}/{registrationNo}")
//	public ResponseEntity<?> getDemographicsSection(@PathVariable String childId, @PathVariable String registrationNo) {
//		try {
//			Object section = childCaseRecordService.getSection(childId, registrationNo, "demographics");
//			if (section == null) {
//				return ResponseEntity.notFound().build();
//			}
//			return ResponseEntity.ok(section);
//		} catch (Exception e) {
//			return ResponseEntity.badRequest().body("Error retrieving demographics section: " + e.getMessage());
//		}
//	}
	@GetMapping("/section/demographics/get/{childId}/{registrationNo}")
	public ResponseEntity<?> getDemographicsSection(@PathVariable String childId, @PathVariable String registrationNo) {

		log.info("API CALL: Get Demographics Section | childId={}, registrationNo={}", childId, registrationNo);

		try {
			Object section = childCaseRecordService.getSection(childId, registrationNo, "demographics");

			if (section == null) {
				log.warn("Demographics section not found | childId={}, registrationNo={}", childId, registrationNo);
				return ResponseEntity.notFound().build();
			}

			log.debug("Demographics section retrieved successfully | childId={}, registrationNo={}", childId,
					registrationNo);

			return ResponseEntity.ok(section);

		} catch (Exception e) {

			log.error("Error retrieving demographics section | childId={}, registrationNo={}", childId, registrationNo,
					e);

			return ResponseEntity.badRequest().body("Error retrieving demographics section");
		}
	}

	// Section 3: Case History
	@PostMapping("/section/case-history/submit")
	public ResponseEntity<?> saveCaseHistorySection(@Valid @RequestBody CaseHistoryRequestDTO request) {

		log.info("Saving Case History | childId={}, registrationNo={}", request.getChildId(),
				request.getRegistrationNo());

		CaseHistorySectionDTO dto = request.getCaseHistory();

		ChildCaseRecord.CaseHistorySection caseHistory = new ChildCaseRecord.CaseHistorySection(dto.getPurposeOfVisit(),
				dto.getPurposeOfVisitOther(), dto.getPreviousConsultationsTaken(), dto.getConsultationNature(),
				dto.getConsultationName(), dto.getConsultationNameOther(), dto.getTreatmentUndergone(),
				dto.getTreatmentType(), dto.getTherapyType(), dto.getTherapyTypeOther(),
				dto.getPresentingComplaintsTable().stream()
						.map(c -> new ChildCaseRecord.CaseHistorySection.PresentingComplaint(c.getVerbatim(),
								c.getOnset(), c.getDuration()))
						.toList(),
				dto.getHistoryOfPresentCondition());

		ChildCaseRecord record = childCaseRecordService.updateSection(request.getChildId(), request.getRegistrationNo(),
				"casehistory", caseHistory);

		if (request.getFullname() != null && !request.getFullname().trim().isEmpty()) {
			record.setFullname(request.getFullname());
			childCaseRecordService.saveCompleteRecord(record);
		}

		return ResponseEntity.ok(record);
	}

//	@GetMapping("/section/case-history/get/{childId}/{registrationNo}")
//	public ResponseEntity<?> getCaseHistorySection(@PathVariable String childId, @PathVariable String registrationNo) {
//		try {
//			Object section = childCaseRecordService.getSection(childId, registrationNo, "casehistory");
//			if (section == null) {
//				return ResponseEntity.notFound().build();
//			}
//			return ResponseEntity.ok(section);
//		} catch (Exception e) {
//			return ResponseEntity.badRequest().body("Error retrieving case history section: " + e.getMessage());
//		}
//	}
	@GetMapping("/section/case-history/get/{childId}/{registrationNo}")
	public ResponseEntity<?> getCaseHistorySection(@PathVariable String childId, @PathVariable String registrationNo) {

		log.info("API CALL: Get Case History Section | childId={}, registrationNo={}", childId, registrationNo);

		try {
			Object section = childCaseRecordService.getSection(childId, registrationNo, "casehistory");

			if (section == null) {
				log.warn("Case history section not found | childId={}, registrationNo={}", childId, registrationNo);
				return ResponseEntity.notFound().build();
			}

			log.debug("Case history section retrieved successfully | childId={}, registrationNo={}", childId,
					registrationNo);

			return ResponseEntity.ok(section);

		} catch (Exception e) {

			log.error("Error retrieving case history section | childId={}, registrationNo={}", childId, registrationNo,
					e);

			return ResponseEntity.badRequest().body("Error retrieving case history section");
		}
	}

	// Section 4: Medical & Developmental History
//	@PostMapping("/section/medical-developmental/submit")
//	public ResponseEntity<?> saveMedicalDevelopmentalSection(@RequestBody Map<String, Object> request) {
//		try {
//			// Debug logging
//			System.out.println("=== MEDICAL DEVELOPMENTAL REQUEST ===");
//			System.out.println("Child ID: " + request.get("childId"));
//			System.out.println("Registration No: " + request.get("registrationNo"));
//			System.out.println("Full request data: " + new ObjectMapper().writeValueAsString(request));
//
//			String childId = (String) request.get("childId");
//			String registrationNo = (String) request.get("registrationNo");
//
//			// Extract only the medical developmental data from the request
//			Map<String, Object> medicalData = new HashMap<>();
//
//			// Remove non-medical fields
//			request.remove("childId");
//			request.remove("registrationNo");
//			request.remove("fullname");
//
//			// Copy all medical developmental fields
//			medicalData.putAll(request);
//
//			// Use ObjectMapper to convert Map to MedicalDevelopmentalSection
//			ObjectMapper objectMapper = new ObjectMapper();
//			ChildCaseRecord.MedicalDevelopmentalSection medicalDevelopmental = objectMapper.convertValue(medicalData,
//					ChildCaseRecord.MedicalDevelopmentalSection.class);
//
//			ChildCaseRecord record = childCaseRecordService.updateSection(childId, registrationNo,
//					"medicaldevelopmental", medicalDevelopmental);
//
//			return ResponseEntity.ok(record);
//		} catch (Exception e) {
//			e.printStackTrace();
//			return ResponseEntity.badRequest().body("Error saving medical-developmental section: " + e.getMessage());
//		}
//	}
	@PostMapping("/section/medical-developmental/submit")
	public ResponseEntity<?> saveMedicalDevelopmentalSection(
			@Valid @RequestBody MedicalDevelopmentalRequestDTO request) {

		log.info("Saving Medical & Developmental | childId={}, registrationNo={}", request.getChildId(),
				request.getRegistrationNo());

		MedicalDevelopmentalSectionDTO dto = request.getMedicalDevelopmental();

		ChildCaseRecord.MedicalDevelopmentalSection medical = new ChildCaseRecord.MedicalDevelopmentalSection();

		medical.setChromosomalAberrations(dto.getChromosomalAberrations());
		medical.setChromosomalAberrationsDesc(dto.getChromosomalAberrationsDesc());
		medical.setGeneticAberrations(dto.getGeneticAberrations());
		medical.setGeneticAberrationsDesc(dto.getGeneticAberrationsDesc());
		medical.setConsanguinity(dto.getConsanguinity());
		medical.setConsanguinityDesc(dto.getConsanguinityDesc());
		medical.setRhIncompatibility(dto.getRhIncompatibility());
		medical.setRhIncompatibilityDesc(dto.getRhIncompatibilityDesc());

		medical.setPregnancyType(dto.getPregnancyType());
		medical.setPregnancyPlannedDetails(dto.getPregnancyPlannedDetails());
		medical.setAgeAtConception(dto.getAgeAtConception());
		medical.setAttemptedAbortion(dto.getAttemptedAbortion());
		medical.setThreatenedAbortion(dto.getThreatenedAbortion());
		medical.setAntenatalCheckups(dto.getAntenatalCheckups());
		medical.setNutritionDuringPregnancy(dto.getNutritionDuringPregnancy());

		medical.setHypertension(dto.getHypertension());
		medical.setDiabetes(dto.getDiabetes());
		medical.setPsychologicalTrauma(dto.getPsychologicalTrauma());
		medical.setPrenatalJaundice(dto.getPrenatalJaundice());

		medical.setFetalMovements(dto.getFetalMovements());
		medical.setFetalMovementsRemarks(dto.getFetalMovementsRemarks());

		medical.setPrenatalAccidents(dto.getPrenatalAccidents());
		medical.setAmnioticFluid(dto.getAmnioticFluid());
		medical.setPrenatalInfections(dto.getPrenatalInfections());
		medical.setPrenatalInfectionTypes(dto.getPrenatalInfectionTypes());

		medical.setIrradiationExposure(dto.getIrradiationExposure());
		medical.setBleedingLatePregnancy(dto.getBleedingLatePregnancy());
		medical.setNicotineExposure(dto.getNicotineExposure());
		medical.setAlcoholExposure(dto.getAlcoholExposure());
		medical.setHarmfulMedication(dto.getHarmfulMedication());

		medical.setPedigreeChart(dto.getPedigreeChart());
		medical.setPedigreeChartName(dto.getPedigreeChartName());
		medical.setPedigreeChartType(dto.getPedigreeChartType());
		medical.setPedigreeChartSize(dto.getPedigreeChartSize());

		medical.setPhysicaldeformity(dto.getPhysicaldeformity());
		medical.setPhysicaldeformityRemarks(dto.getPhysicaldeformityRemarks());
		medical.setSensoryimpairments(dto.getSensoryimpairments());
		medical.setSensoryimpairmentsRemarks(dto.getSensoryimpairmentsRemarks());
		medical.setFits(dto.getFits());
		medical.setFitsRemarks(dto.getFitsRemarks());

		ChildCaseRecord record = childCaseRecordService.updateSection(request.getChildId(), request.getRegistrationNo(),
				"medicaldevelopmental", medical);

		if (request.getFullname() != null && !request.getFullname().trim().isEmpty()) {
			record.setFullname(request.getFullname());
			childCaseRecordService.saveCompleteRecord(record);
		}

		return ResponseEntity.ok(record);
	}

//	@GetMapping("/section/medical-developmental/get/{childId}/{registrationNo}")
//	public ResponseEntity<?> getMedicalDevelopmentalSection(@PathVariable String childId,
//			@PathVariable String registrationNo) {
//		try {
//			Object section = childCaseRecordService.getSection(childId, registrationNo, "medicaldevelopmental");
//			if (section == null) {
//				return ResponseEntity.notFound().build();
//			}
//			return ResponseEntity.ok(section);
//		} catch (Exception e) {
//			return ResponseEntity.badRequest()
//					.body("Error retrieving medical-developmental section: " + e.getMessage());
//		}
//	}
	@GetMapping("/section/medical-developmental/get/{childId}/{registrationNo}")
	public ResponseEntity<?> getMedicalDevelopmentalSection(@PathVariable String childId,
			@PathVariable String registrationNo) {

		log.info("API CALL: Get Medical-Developmental Section | childId={}, registrationNo={}", childId,
				registrationNo);

		try {
			Object section = childCaseRecordService.getSection(childId, registrationNo, "medicaldevelopmental");

			if (section == null) {
				log.warn("Medical-developmental section not found | childId={}, registrationNo={}", childId,
						registrationNo);
				return ResponseEntity.notFound().build();
			}

			log.debug("Medical-developmental section retrieved successfully | childId={}, registrationNo={}", childId,
					registrationNo);

			return ResponseEntity.ok(section);

		} catch (Exception e) {

			log.error("Error retrieving medical-developmental section | childId={}, registrationNo={}", childId,
					registrationNo, e);

			return ResponseEntity.badRequest().body("Error retrieving medical-developmental section");
		}
	}

	// Section 5: Social & Environmental History
//	@PostMapping("/section/social-environmental/submit")
//	public ResponseEntity<?> saveSocialEnvironmentalSection(@RequestBody Map<String, Object> request) {
//		try {
//			// Debug logging
//			System.out.println("=== SOCIAL ENVIRONMENTAL REQUEST ===");
//			System.out.println("Child ID: " + request.get("childId"));
//			System.out.println("Registration No: " + request.get("registrationNo"));
//
//			String childId = (String) request.get("childId");
//			String registrationNo = (String) request.get("registrationNo");
//
//			// Extract only the social environmental data from the request
//			Map<String, Object> socialData = new HashMap<>();
//
//			// Remove non-social fields
//			request.remove("childId");
//			request.remove("registrationNo");
//			request.remove("fullname");
//
//			// Copy all social environmental fields
//			socialData.putAll(request);
//
//			// Use ObjectMapper to convert Map to SocialEnvironmentalSection
//			ObjectMapper objectMapper = new ObjectMapper();
//			ChildCaseRecord.SocialEnvironmentalSection socialEnvironmental = objectMapper.convertValue(socialData,
//					ChildCaseRecord.SocialEnvironmentalSection.class);
//
//			ChildCaseRecord record = childCaseRecordService.updateSection(childId, registrationNo,
//					"socialenvironmental", socialEnvironmental);
//
//			return ResponseEntity.ok(record);
//		} catch (Exception e) {
//			e.printStackTrace();
//			return ResponseEntity.badRequest().body("Error saving social-environmental section: " + e.getMessage());
//		}
//	}

	@PostMapping("/section/social-environmental/submit")
	public ResponseEntity<?> saveSocialEnvironmentSection(@Valid @RequestBody SocialEnvironmentRequestDTO request) {

		SocialEnvironmentSectionDTO dto = request.getSocialEnvironmental();

		ChildCaseRecord.SocialEnvironmentalSection social = new ChildCaseRecord.SocialEnvironmentalSection();

		BeanUtils.copyProperties(dto, social); // easiest & safe

		ChildCaseRecord record = childCaseRecordService.updateSection(request.getChildId(), request.getRegistrationNo(),
				"socialenvironmental", social);

		if (request.getFullname() != null && !request.getFullname().trim().isEmpty()) {
			record.setFullname(request.getFullname());
			childCaseRecordService.saveCompleteRecord(record);
		}

		return ResponseEntity.ok(record);
	}

//	@GetMapping("/section/social-environmental/get/{childId}/{registrationNo}")
//	public ResponseEntity<?> getSocialEnvironmentalSection(@PathVariable String childId,
//			@PathVariable String registrationNo) {
//		try {
//			Object section = childCaseRecordService.getSection(childId, registrationNo, "socialenvironmental");
//			if (section == null) {
//				return ResponseEntity.notFound().build();
//			}
//			return ResponseEntity.ok(section);
//		} catch (Exception e) {
//			return ResponseEntity.badRequest().body("Error retrieving social-environmental section: " + e.getMessage());
//		}
//	}
	@GetMapping("/section/social-environmental/get/{childId}/{registrationNo}")
	public ResponseEntity<?> getSocialEnvironmentalSection(@PathVariable String childId,
			@PathVariable String registrationNo) {

		log.info("API CALL: Get Social-Environmental Section | childId={}, registrationNo={}", childId, registrationNo);

		try {
			Object section = childCaseRecordService.getSection(childId, registrationNo, "socialenvironmental");

			if (section == null) {
				log.warn("Social-environmental section not found | childId={}, registrationNo={}", childId,
						registrationNo);
				return ResponseEntity.notFound().build();
			}

			log.debug("Social-environmental section retrieved successfully | childId={}, registrationNo={}", childId,
					registrationNo);

			return ResponseEntity.ok(section);

		} catch (Exception e) {

			log.error("Error retrieving social-environmental section | childId={}, registrationNo={}", childId,
					registrationNo, e);

			return ResponseEntity.badRequest().body("Error retrieving social-environmental section");
		}
	}

	// Section 6: Assessment
//	@PostMapping("/section/assessment/submit")
//	public ResponseEntity<?> saveAssessmentSection(@RequestBody Map<String, Object> request) {
//		try {
//			// Debug logging
//			System.out.println("=== ASSESSMENT REQUEST ===");
//			System.out.println("Child ID: " + request.get("childId"));
//			System.out.println("Registration No: " + request.get("registrationNo"));
//
//			String childId = (String) request.get("childId");
//			String registrationNo = (String) request.get("registrationNo");
//
//			// Extract only the assessment data from the request
//			Map<String, Object> assessmentData = new HashMap<>();
//
//			// Remove non-assessment fields
//			request.remove("childId");
//			request.remove("registrationNo");
//			request.remove("fullname");
//
//			// Copy all assessment fields
//			assessmentData.putAll(request);
//
//			// Use ObjectMapper to convert Map to AssessmentSection
//			ObjectMapper objectMapper = new ObjectMapper();
//			ChildCaseRecord.AssessmentSection assessment = objectMapper.convertValue(assessmentData,
//					ChildCaseRecord.AssessmentSection.class);
//
//			ChildCaseRecord record = childCaseRecordService.updateSection(childId, registrationNo, "assessment",
//					assessment);
//
//			return ResponseEntity.ok(record);
//		} catch (Exception e) {
//			e.printStackTrace();
//			return ResponseEntity.badRequest().body("Error saving assessment section: " + e.getMessage());
//		}
//	}
	@PostMapping("/section/assessment/submit")
	public ResponseEntity<?> saveAssessmentSection(@RequestBody Map<String, Object> request) {

		String childId = (String) request.get("childId");
		String registrationNo = (String) request.get("registrationNo");

		log.info("API CALL: Save Assessment Section | childId={}, registrationNo={}", childId, registrationNo);

		try {
			// ---- Basic validation ----
			if (childId == null || registrationNo == null) {
				log.warn("Validation failed: childId or registrationNo missing");
				return ResponseEntity.badRequest().body("childId and registrationNo are required");
			}

			// ---- Extract assessment data ----
			Map<String, Object> assessmentData = new HashMap<>();

			request.remove("childId");
			request.remove("registrationNo");
			request.remove("fullname");

			assessmentData.putAll(request);

			// ---- Convert to section object ----
			ObjectMapper objectMapper = new ObjectMapper();
			ChildCaseRecord.AssessmentSection assessment = objectMapper.convertValue(assessmentData,
					ChildCaseRecord.AssessmentSection.class);

			// ---- Update section ----
			ChildCaseRecord record = childCaseRecordService.updateSection(childId, registrationNo, "assessment",
					assessment);

			log.info("Assessment section updated successfully | childId={}, registrationNo={}", childId,
					registrationNo);

			return ResponseEntity.ok(record);

		} catch (Exception e) {

			log.error("Error saving assessment section | childId={}, registrationNo={}", childId, registrationNo, e);

			return ResponseEntity.badRequest().body("Error saving assessment section");
		}
	}

//	@GetMapping("/section/assessment/get/{childId}/{registrationNo}")
//	public ResponseEntity<?> getAssessmentSection(@PathVariable String childId, @PathVariable String registrationNo) {
//		try {
//			Object section = childCaseRecordService.getSection(childId, registrationNo, "assessment");
//			if (section == null) {
//				return ResponseEntity.notFound().build();
//			}
//			return ResponseEntity.ok(section);
//		} catch (Exception e) {
//			return ResponseEntity.badRequest().body("Error retrieving assessment section: " + e.getMessage());
//		}
//	}
	@GetMapping("/section/assessment/get/{childId}/{registrationNo}")
	public ResponseEntity<?> getAssessmentSection(@PathVariable String childId, @PathVariable String registrationNo) {

		log.info("API CALL: Get Assessment Section | childId={}, registrationNo={}", childId, registrationNo);

		try {
			Object section = childCaseRecordService.getSection(childId, registrationNo, "assessment");

			if (section == null) {
				log.warn("Assessment section not found | childId={}, registrationNo={}", childId, registrationNo);
				return ResponseEntity.notFound().build();
			}

			log.debug("Assessment section retrieved successfully | childId={}, registrationNo={}", childId,
					registrationNo);

			return ResponseEntity.ok(section);

		} catch (Exception e) {

			log.error("Error retrieving assessment section | childId={}, registrationNo={}", childId, registrationNo,
					e);

			return ResponseEntity.badRequest().body("Error retrieving assessment section");
		}
	}

	// ==================== FINAL SUBMISSION ====================

//	@PostMapping("/submit-final/{childId}/{registrationNo}")
//	public ResponseEntity<?> submitFinalRecord(@PathVariable String childId, @PathVariable String registrationNo,
//			@RequestParam String submittedBy) {
//		try {
//			ChildCaseRecord record = childCaseRecordService.submitRecord(childId, registrationNo, submittedBy);
//			return ResponseEntity.ok(record);
//		} catch (Exception e) {
//			return ResponseEntity.badRequest().body("Error submitting final record: " + e.getMessage());
//		}
//	}
	@PostMapping("/submit-final/{childId}/{registrationNo}")
	public ResponseEntity<?> submitFinalRecord(@PathVariable String childId, @PathVariable String registrationNo,
			@RequestParam String submittedBy) {

		log.info("API CALL: Submit Final Record | childId={}, registrationNo={}, submittedBy={}", childId,
				registrationNo, submittedBy);

		try {
			// ---- Service call ----
			ChildCaseRecord record = childCaseRecordService.submitRecord(childId, registrationNo, submittedBy);

			log.info("Final record submitted successfully | childId={}, registrationNo={}", childId, registrationNo);

			return ResponseEntity.ok(record);

		} catch (IllegalArgumentException e) {

			log.warn("Final submission validation failed | childId={}, registrationNo={} | reason={}", childId,
					registrationNo, e.getMessage());

			return ResponseEntity.badRequest().body(e.getMessage());

		} catch (Exception e) {

			log.error("Error submitting final record | childId={}, registrationNo={}", childId, registrationNo, e);

			return ResponseEntity.badRequest().body("Error submitting final record");
		}
	}

}