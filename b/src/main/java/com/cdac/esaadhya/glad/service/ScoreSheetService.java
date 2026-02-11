package com.cdac.esaadhya.glad.service;

import com.cdac.esaadhya.child_registration.model.ChildRegistration;
import com.cdac.esaadhya.child_registration.repository.ChildRegistrationRepository;
import com.cdac.esaadhya.glad.dto.ReportResponseDTO;
import com.cdac.esaadhya.glad.dto.ScoreSheetRequestDTO;
import com.cdac.esaadhya.glad.dto.ScoreSheetResponseDTO;
import com.cdac.esaadhya.glad.exception.ResourceNotFoundException;
import com.cdac.esaadhya.glad.model.GladObservationResponse;
import com.cdac.esaadhya.glad.model.GladRecommendation;
import com.cdac.esaadhya.glad.model.ReportDocument;
import com.cdac.esaadhya.glad.model.Subject;
import com.cdac.esaadhya.glad.model.WorksheetAssessment;
import com.cdac.esaadhya.glad.repository.GladObservationRepository;
import com.cdac.esaadhya.glad.repository.GladRecommendationRepository;
import com.cdac.esaadhya.glad.repository.ReportRepository;
import com.cdac.esaadhya.glad.repository.SubjectRepository;
import com.cdac.esaadhya.glad.repository.WorksheetAssessmentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Period;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.Collections;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class ScoreSheetService {

	private final WorksheetAssessmentRepository worksheetAssessmentRepository;
	private final ChildRegistrationRepository childRegistrationRepository;
	private final GladObservationRepository gladObservationRepository;
	private final GladRecommendationRepository gladRecommendationRepository;
	private final ReportRepository reportRepository;
	private final SubjectRepository subjectRepository;

	public ScoreSheetService(WorksheetAssessmentRepository worksheetAssessmentRepository,
			ChildRegistrationRepository childRegistrationRepository,
			GladObservationRepository gladObservationRepository,
			GladRecommendationRepository gladRecommendationRepository, 
			SubjectRepository subjectRepository,
			ReportRepository reportRepository) {
		this.worksheetAssessmentRepository = worksheetAssessmentRepository;
		this.childRegistrationRepository = childRegistrationRepository;
		this.gladObservationRepository = gladObservationRepository;
		this.gladRecommendationRepository = gladRecommendationRepository;
		this.subjectRepository = subjectRepository;
		this.reportRepository = reportRepository;
	}

	public ScoreSheetResponseDTO generateScoreSheet(ScoreSheetRequestDTO request) {
		// Fetch child details from m_childregistration collection
		ChildRegistration child = childRegistrationRepository.findById(request.getChildId())
				.orElseThrow(() -> new ResourceNotFoundException("Child not found with ID: " + request.getChildId()));

		// Calculate age from date of birth
		String age = calculateAgeFromObject(child.getDateOfBirth());

		// Fetch worksheet assessments
		List<WorksheetAssessment> assessments = worksheetAssessmentRepository.findByChildIdAndClassNameAndSubjectName(
				request.getChildId(), request.getClassName(), request.getSubjectName());

		if (assessments.size() < request.getDataLength()) {
			throw new ResourceNotFoundException(
					"Insufficient records. Found " + assessments.size() + " but required " + request.getDataLength());
		}

		// Map assessments to response
		ScoreSheetResponseDTO response = new ScoreSheetResponseDTO();
		response.setChildId(request.getChildId());
		response.setName(child.getFullname());
		response.setAge(age);
		response.setClassName(request.getClassName());
		response.setSubjectName(request.getSubjectName());

		response.setStartDateTime(
				assessments.stream().map(WorksheetAssessment::getDateOfAnswering).min(Date::compareTo).orElse(null));

		response.setEndDateTime(
				assessments.stream().map(WorksheetAssessment::getDateOfAnswering).max(Date::compareTo).orElse(null));

		response.setTotalMarks(assessments.stream().mapToInt(WorksheetAssessment::getTotalMarksInWrksheet).sum());
		response.setMarksObtained(assessments.stream().mapToInt(WorksheetAssessment::getMarksObtainedInWrksheet).sum());
		response.setPercentage((double) response.getMarksObtained() / response.getTotalMarks() * 100);

		// Populate worksheet details
		response.setWorksheetDetails(assessments.stream().map(assessment -> {
			ScoreSheetResponseDTO.WorksheetDetailDTO worksheetDetail = new ScoreSheetResponseDTO.WorksheetDetailDTO();
			worksheetDetail.setWorksheetId(assessment.getWorksheetId());
			worksheetDetail.setWorksheetNumber(assessment.getWorksheetNumber());
			worksheetDetail.setMarksObtainedInWrksheet(assessment.getMarksObtainedInWrksheet());
			worksheetDetail.setTotalMarksInWrksheet(assessment.getTotalMarksInWrksheet());

			// Populate items
			worksheetDetail.setItems(assessment.getItems().stream().map(item -> {
				ScoreSheetResponseDTO.ItemDetailDTO itemDetail = new ScoreSheetResponseDTO.ItemDetailDTO();
				itemDetail.setItemId(item.getItemId());
				itemDetail.setItemName(item.getItemName());
				itemDetail.setWhetherAnswered(item.getWhetherAnswered());
				return itemDetail;
			}).collect(Collectors.toList()));

			return worksheetDetail;
		}).collect(Collectors.toList()));

		return response;
	}

	public ReportResponseDTO generateReport(String childId, String className) {

		// Fetch child details
		ChildRegistration child = childRegistrationRepository.findById(childId)
				.orElseThrow(() -> new ResourceNotFoundException("Child not found with ID: " + childId));

		List<WorksheetAssessment> assessments = worksheetAssessmentRepository.findAllByChildIdAndClassName(childId,
				className);
		if (assessments.isEmpty()) {
			throw new ResourceNotFoundException(
					"No worksheet data found for child ID: " + childId + " in class: " + className);
		}

		// Fetch observations
		List<GladObservationResponse> observations = gladObservationRepository.findAllByChildId(childId);

		// Fetch recommendations
		GladRecommendation recommendation = gladRecommendationRepository.findFirstByChildId(childId);

		// Extract unique subject IDs from observations
		Set<String> subjectIds = observations.stream().map(GladObservationResponse::getSubjectId)
				.collect(Collectors.toSet());

		// Fetch subjects and create a mapping of subjectId -> subjectName
		Map<String, String> subjectNameMap = subjectRepository.findAllById(subjectIds).stream().collect(
				Collectors.toMap(Subject::getId, Subject::getSubjectName, (existing, replacement) -> existing));

		// Group worksheets by subject
		Map<String, List<ReportResponseDTO.WorksheetDetailDTO>> worksheetData = assessments.stream()
				.collect(Collectors.groupingBy(WorksheetAssessment::getSubjectName,
						Collectors.mapping(this::mapToWorksheetDetail, Collectors.toList())));

		// Group observations by subject (replacing subjectId with subjectName)
		Map<String, List<ReportResponseDTO.ObservationDTO>> observationsData = observations.stream()
				.collect(Collectors.groupingBy(obs -> subjectNameMap.getOrDefault(obs.getSubjectId(), "Unknown"),
						Collectors.flatMapping(obs -> mapToObservationDTOs(obs).stream(), Collectors.toList())));

		// Build response
		ReportResponseDTO response = new ReportResponseDTO();
		response.setChildId(childId);
		response.setClassName(className);
		response.setName(child.getFullname());
		response.setAge(calculateAgeFromObject(child.getDateOfBirth()));
		response.setGender(child.getGender());
		response.setRegistrationNo(child.getRegistrationNo());
		response.setDateOfReportGeneration(LocalDateTime.now());
		response.setWorksheetData(worksheetData);
		response.setObservations(observationsData);

		if (recommendation != null) {
			response.setRecommendations(Map.of(
				"general", recommendation.getGeneralRecommendation(), 
				"English", recommendation.getEnglishRecommendation(), 
				"Hindi", recommendation.getHindiRecommendation(),
				"Maths", recommendation.getMathsRecommendation()
			));
		} else {
			response.setRecommendations(Collections.emptyMap());
		}
		saveOrUpdateReport(response);
		return response;
	}

	// **Method to Save or Update Report in t_asm_glad_reports**
	private void saveOrUpdateReport(ReportResponseDTO report) {
		Optional<ReportDocument> existingReport = reportRepository.findByChildIdAndClassName(report.getChildId(),
				report.getClassName());

		ReportDocument reportDocument = existingReport.orElse(new ReportDocument());
		reportDocument.setChildId(report.getChildId());
		reportDocument.setClassName(report.getClassName());
		reportDocument.setReportData(report);
		reportDocument.setGeneratedAt(LocalDateTime.now());

		reportRepository.save(reportDocument);
	}

	// **New API to View Report from t_asm_glad_reports**
	public ReportResponseDTO getReport(String childId, String className) {
		ReportDocument report = reportRepository.findByChildIdAndClassName(childId, className)
				.orElseThrow(() -> new ResourceNotFoundException(
						"No report found for the selected child for class " + className));

		return report.getReportData();
	}

	private ReportResponseDTO.WorksheetDetailDTO mapToWorksheetDetail(WorksheetAssessment assessment) {
		ReportResponseDTO.WorksheetDetailDTO dto = new ReportResponseDTO.WorksheetDetailDTO();
		dto.setWorksheetId(assessment.getWorksheetId());
		dto.setWorksheetNumber(assessment.getWorksheetNumber());
		dto.setMarksObtained(assessment.getMarksObtainedInWrksheet());
		dto.setTotalMarks(assessment.getTotalMarksInWrksheet());

		dto.setReadingStrengths(assessment.getReadingStrengths());
		dto.setReadingWeaknesses(assessment.getReadingWeaknesses());
		dto.setWritingStrengths(assessment.getWritingStrengths());
		dto.setWritingWeaknesses(assessment.getWritingWeaknesses());
		dto.setComprehStrengths(assessment.getComprehStrengths());
		dto.setComprehWeaknesses(assessment.getComprehWeaknesses());

		return dto;
	}

	private List<ReportResponseDTO.ObservationDTO> mapToObservationDTOs(GladObservationResponse observation) {
		return observation.getResponses().stream().map(section -> {
			ReportResponseDTO.ObservationDTO dto = new ReportResponseDTO.ObservationDTO();
			dto.setSectionId(section.getSectionid());
			dto.setSectionName(section.getSectionname());

			if (section.getResponseData() != null && !section.getResponseData().isEmpty()) {
				List<ReportResponseDTO.ResponseDataDTO> responseDataDTOList = section.getResponseData().stream()
						.map(subsection -> {
							ReportResponseDTO.ResponseDataDTO responseDataDTO = new ReportResponseDTO.ResponseDataDTO();
							responseDataDTO.setSubSecId(subsection.getSubsecid());
							responseDataDTO.setSubSecName(subsection.getSubsecname());
							responseDataDTO.setResponse(subsection.getResponse());
							return responseDataDTO;
						}).collect(Collectors.toList());

				dto.setResponseData(responseDataDTOList);
			}
			return dto;
		}).collect(Collectors.toList());
	}

	// **Universal Age Calculator - handles all date types**
	private String calculateAgeFromObject(Object dateOfBirth) {
		if (dateOfBirth == null) {
			return "N/A";
		}

		// Handle String
		if (dateOfBirth instanceof String) {
			return calculateAge((String) dateOfBirth);
		}
		
		// Handle Date
		if (dateOfBirth instanceof Date) {
			return calculateAge((Date) dateOfBirth);
		}
		
		// Handle LocalDateTime
		if (dateOfBirth instanceof LocalDateTime) {
			return calculateAge((LocalDateTime) dateOfBirth);
		}
		
		// Handle LocalDate
		if (dateOfBirth instanceof LocalDate) {
			return calculateAge((LocalDate) dateOfBirth);
		}

		return "N/A";
	}

	// Method to calculate age from String date
	private String calculateAge(String dateString) {
		if (dateString == null || dateString.trim().isEmpty()) {
			return "N/A";
		}

		try {
			// Try parsing as ISO DateTime format: "2000-11-25T18:30:00.000Z"
			LocalDateTime dateTime = LocalDateTime.parse(dateString, DateTimeFormatter.ISO_DATE_TIME);
			return calculateAge(dateTime.toLocalDate());
		} catch (DateTimeParseException e1) {
			try {
				// Try parsing as date only: "2000-11-25"
				LocalDate date = LocalDate.parse(dateString, DateTimeFormatter.ISO_LOCAL_DATE);
				return calculateAge(date);
			} catch (DateTimeParseException e2) {
				try {
					// Try parsing with custom format: "dd-MM-yyyy" or "dd/MM/yyyy"
					DateTimeFormatter customFormatter = DateTimeFormatter.ofPattern("[dd-MM-yyyy][dd/MM/yyyy]");
					LocalDate date = LocalDate.parse(dateString, customFormatter);
					return calculateAge(date);
				} catch (DateTimeParseException e3) {
					return "N/A";
				}
			}
		}
	}

	// Method to calculate age from Date of Birth
	private String calculateAge(Date dateOfBirth) {
		if (dateOfBirth == null) {
			return "N/A";
		}

		LocalDate dob = dateOfBirth.toInstant().atZone(ZoneId.systemDefault()).toLocalDate();
		return calculateAge(dob);
	}

	private String calculateAge(LocalDateTime dateOfBirth) {
		if (dateOfBirth == null) {
			return "N/A";
		}

		LocalDate dob = dateOfBirth.toLocalDate();
		return calculateAge(dob);
	}

	private String calculateAge(LocalDate dob) {
		LocalDate today = LocalDate.now();
		Period period = Period.between(dob, today);

		return period.getYears() + " years " + period.getMonths() + " months";
	}
}
