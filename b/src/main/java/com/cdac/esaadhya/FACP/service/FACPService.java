package com.cdac.esaadhya.FACP.service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.FACP.dto.FACPAcademicRecordTableDTO;
import com.cdac.esaadhya.FACP.dto.FACPResponseDTO;
import com.cdac.esaadhya.FACP.dto.FACPResponseOrQuestionDTO;
import com.cdac.esaadhya.FACP.dto.FacpGroupDTO;
import com.cdac.esaadhya.FACP.dto.QuestionRequestDTO;
import com.cdac.esaadhya.FACP.dto.SectionNameAndStatus;
import com.cdac.esaadhya.FACP.model.FACPAssessmentResponse;
import com.cdac.esaadhya.FACP.model.FACPExtraActivity;
import com.cdac.esaadhya.FACP.model.FacpGroup;
import com.cdac.esaadhya.FACP.model.FacpTerm;
import com.cdac.esaadhya.FACP.repository.FACPAssessmentResponseRepository;
import com.cdac.esaadhya.FACP.repository.FACPExtraActivityRepository;
import com.cdac.esaadhya.FACP.repository.FacpGroupRepository;
import com.cdac.esaadhya.FACP.repository.FacpTermRepository;
import com.cdac.esaadhya.child_registration.model.ChildRegistration;
import com.cdac.esaadhya.child_registration.repository.ChildRegistrationRepository;
import com.cdac.esaadhya.school_registration.model.SchoolRegistration;
import com.cdac.esaadhya.school_registration.repository.SchoolRegistrationRepository;
import com.cdac.esaadhya.sensory_screening_checklist.model.SensoryAssessmentResult.SensoryResponse;
import com.cdac.esaadhya.sensory_screening_checklist.model.SensoryScreeningAssessment;
import com.cdac.esaadhya.sensory_screening_checklist.model.SensoryScreeningAssessment.Subsection;
import com.cdac.esaadhya.sensory_screening_checklist.repository.SensoryScreeningAssessmentRepository;

@Service
public class FACPService {

	@Autowired
	SchoolRegistrationRepository schoolRegistrationRepository;
	@Autowired
	FacpGroupRepository facpGroupRepository;
	@Autowired
	FacpTermRepository facpTermRepository;
	@Autowired
	SensoryScreeningAssessmentRepository questionsRepository;
	@Autowired
	FACPAssessmentResponseRepository facpResponseRepository;
	@Autowired
	FACPExtraActivityRepository facpExtraActivityrepository;
	@Autowired
	FACPAssessmentPDFGenerationService facppdfservice;
	@Autowired
	ChildRegistrationRepository childreository;

	public ResponseEntity<?> getallfacpgroups() {
		List<FacpGroup> allfacpGroups = facpGroupRepository.findAll();
		List<FacpGroupDTO> facpDTO = new ArrayList<>();

		for (FacpGroup facpg : allfacpGroups) {
			if (!facpg.getGroupId().equals("grp_0"))
				facpDTO.add(new FacpGroupDTO(facpg.getId(), facpg.getGroupId(), facpg.getGroupName()));
		}

		return ResponseEntity.ok(facpDTO);
	}

	public ResponseEntity<?> getAllfacpYears() {
		List<FacpTerm> allterm = facpTermRepository.findAll();
		List<String> uniqueYears = allterm.stream().map(FacpTerm::getYear).distinct().collect(Collectors.toList());

		return ResponseEntity.ok(uniqueYears);
	}

	public ResponseEntity<?> getAllfacpTerms() {
		List<FacpTerm> allterm = facpTermRepository.findAll();

		List<String> uniqueTerms = allterm.stream().map(FacpTerm::getTermName).distinct().collect(Collectors.toList());

		return ResponseEntity.ok(uniqueTerms);
	}

	public String getsectionId(String groupId, String sectionname) {

		groupId = facpGroupRepository.findByGroupName(groupId).getGroupId();

		return questionsRepository.findByGroupIdAndSectionname(groupId, sectionname).getSectionid();

	}

	public ResponseEntity<?> getAllQuestions(String childId, String groupId, String sectionname) {
		groupId = facpGroupRepository.findByGroupName(groupId).getGroupId();
		String sectionid = questionsRepository.findByGroupIdAndSectionname(groupId, sectionname).getSectionid();

		try {
			SensoryScreeningAssessment questionstosend = questionsRepository.findByGroupIdAndSectionname(groupId,
					sectionname);
			// add extra activity questions in it
			List<FACPExtraActivity> extraquestion = facpExtraActivityrepository
					.findByChildIdAndGroupIdAndSectionId(childId, groupId, sectionid);

			List<Subsection> alloldquestion = questionstosend.getSubsection_details();

			for (FACPExtraActivity temp : extraquestion) {
				Subsection section = new Subsection(temp.getId(), temp.getSubsecname(), "selective");
				alloldquestion.add(section);
			}
			questionstosend.setSubsection_details(alloldquestion);

			return ResponseEntity.ok(questionstosend);
		} catch (Exception e) {
			return ResponseEntity.badRequest().body("questions not found" + e);
		}
	}

	public ResponseEntity<?> getQuestionorResponse(FACPResponseOrQuestionDTO response) {

		String termid = facpTermRepository.findByTermNameAndYear(response.getTermName(), response.getYear())
				.getTermId();
		String groupid = facpGroupRepository.findByGroupName(response.getGroupId()).getGroupId();

		FACPAssessmentResponse oldresponse = facpResponseRepository
				.findByChildIdAndGroupIdAndTermIdAndSectionidAndAcademicYears(response.getChildId(), groupid, termid,
						response.getSectionId(), response.getAcademicYears());

		Map<String, Object> mp = new HashMap<>();

		if (oldresponse == null) {
			ResponseEntity<?> questionresponse = getAllQuestions(response.getChildId(), response.getGroupId(),
					response.getSectionName());
			mp.put("message", "questions");
			mp.put("response", questionresponse.getBody());
		} else {
			// FACPAssessmentResponse questionresponse =
			// facpResponseRepository.findByGroupIdAndTermIdAndSectionId(groupid,
			// termid,response.getSectionId());
			ResponseEntity<?> questionresponse = getAllQuestions(response.getChildId(), response.getGroupId(),
					response.getSectionName());

			// filter the question which are not in previous but activity may be added in
			// future in same section
			Set<String> subsecidOldresponse = oldresponse.getResponses().stream().map(SensoryResponse::getSubsecid)
					.collect(Collectors.toSet());

			SensoryScreeningAssessment questionresponsebody = (SensoryScreeningAssessment) questionresponse.getBody();
			List<Subsection> filteredSubsections;
			if (questionresponsebody != null) {

				filteredSubsections = questionresponsebody.getSubsection_details().stream()
						.filter(sub -> subsecidOldresponse.contains(sub.getSubsecid())).collect(Collectors.toList());
				questionresponsebody.setSubsection_details(filteredSubsections);
			} else {
				return ResponseEntity.badRequest().body("Questions Not Found");
			}
			mp.put("message", "responses");
			mp.put("response", oldresponse);
			mp.put("questions", questionresponsebody);
		}
		return ResponseEntity.ok(mp);
	}

	// groupid is actually groupName in frontend
	public ResponseEntity<?> getAllsectionNamebyGroup(String childId, String groupId, String termId) {

		// groupId=facpGroupRepository.findByGroupName(groupId).getGroupId();
		List<SensoryScreeningAssessment> allquestions = questionsRepository.findByGroupId(groupId);

		List<SectionNameAndStatus> resultToSend = new ArrayList<>();

		for (SensoryScreeningAssessment temp : allquestions) {

			if (facpResponseRepository.findByChildIdAndGroupIdAndTermIdAndSectionid(childId, groupId, termId,
					temp.getSectionid()) != null) {
				resultToSend.add(new SectionNameAndStatus(temp.getSectionname(), temp.getSectionid(), true));
			} else {
				resultToSend.add(new SectionNameAndStatus(temp.getSectionname(), temp.getSectionid(), false));
			}
		}
		return ResponseEntity.ok(resultToSend);

		// List<String> sectionNames = allquestions.stream()
		// .map(SensoryScreeningAssessment::getSectionname)
		// .distinct()
		// .collect(Collectors.toList());
		// return ResponseEntity.ok(sectionNames);
	}

	public ResponseEntity<?> checkIfTermValidSendQuestion(QuestionRequestDTO request) {

		request.setGroupId(facpGroupRepository.findByGroupName(request.getGroupId()).getGroupId());

		// for which term the request is
		String termId = facpTermRepository.findByTermNameAndYear(request.getTermName(), request.getYear()).getTermId();

		List<FACPAssessmentResponse> existingResponse = facpResponseRepository
				.findByChildIdAndGroupIdAndTermIdAndAcademicYears(request.getChildId(), request.getGroupId(), termId,
						request.getAcademicYears());
		List<FACPAssessmentResponse> allresdponseofchild = facpResponseRepository.findByChildId(request.getChildId());

		if (!existingResponse.isEmpty()) {
			// Term already attempted in this academic year
			return getAllsectionNamebyGroup(request.getChildId(), request.getGroupId(), termId);
		}

		if (termId.equals("trm_1") && allresdponseofchild.isEmpty()) {
			return getAllsectionNamebyGroup(request.getChildId(), request.getGroupId(), termId);
		}

		List<FACPAssessmentResponse> allChildResponses = facpResponseRepository.findByChildId(request.getChildId());

		if (allChildResponses.isEmpty()) {
			return ResponseEntity.badRequest().body("No prior data found. Please begin with the first term (trm_1).");
		}

		// Sort by date
		allChildResponses.sort(Comparator.comparing(FACPAssessmentResponse::getDateofassessment).reversed());

		// Get latest response
		FACPAssessmentResponse lastDone = allChildResponses.get(0);
		String lastTermId = lastDone.getTermId();
		String lastGroupId = lastDone.getGroupId();
		String lastAcademicYear = lastDone.getAcademicYears();

		int lastTermNum = extractTermNumber(lastTermId);
		int currentTermNum = extractTermNumber(termId);

		boolean isSameGroup = request.getGroupId().equals(lastGroupId);

		if (isSameGroup) {

			List<FACPAssessmentResponse> lastassess = facpResponseRepository
					.findByChildIdAndGroupIdAndTermId(request.getChildId(), request.getGroupId(), lastTermId);
			if (lastTermNum == currentTermNum && lastassess.size() != 6
					&& request.getAcademicYears().equals(lastAcademicYear)) {
				return getAllsectionNamebyGroup(request.getChildId(), request.getGroupId(), termId);
			}

			if (currentTermNum == lastTermNum + 1) {
				if (currentTermNum % 4 == 1 && isNextAcademicYear(lastAcademicYear, request.getAcademicYears())
						&& lastassess.size() == 6) {
					return getAllsectionNamebyGroup(request.getChildId(), request.getGroupId(), termId);
				}

				if (currentTermNum % 4 != 1 && request.getAcademicYears().equals(lastAcademicYear)
						&& lastassess.size() == 6) {
					return getAllsectionNamebyGroup(request.getChildId(), request.getGroupId(), termId);
				}
			}

			// if (currentTermNum != lastTermNum + 1) {
			// return ResponseEntity.badRequest().body("Please complete previous terms
			// before proceeding.");
			// }
			//
			//
			// if (request.getAcademicYears().equals(lastAcademicYear) &&
			// currentTermNum%4==1) {
			// return ResponseEntity.badRequest().body("Incorrect academic year for this
			// term.");
			// }
			// if(!isNextAcademicYear(lastAcademicYear,request.getAcademicYears()) &&
			// currentTermNum%4==1){
			// return ResponseEntity.badRequest().body("Incorrect academic year for this
			// term.");
			// }
			//
			// return getAllsectionNamebyGroup(request.getGroupId());

			return ResponseEntity.badRequest()
					.body("Incorrect Request please select the correct data or Previous term is in Pending State");
		} else {
			int lastGroupNum = extractGroupNumber(lastGroupId); // e.g., grp_1 => 1
			int currentGroupNum = extractGroupNumber(request.getGroupId());

			if (currentGroupNum != lastGroupNum + 1) {
				return ResponseEntity.badRequest()
						.body("You must complete all terms in previous group before starting this group.");
			}

			if (!isNextAcademicYear(lastAcademicYear, request.getAcademicYears())) {
				return ResponseEntity.badRequest().body("Academic year is not in proper sequence.");
			}
			List<FACPAssessmentResponse> lastgroupresponses = facpResponseRepository
					.findByChildIdAndGroupId(request.getChildId(), lastGroupId);
			// If first term of new group — allow
			if (currentTermNum == 1 && (lastgroupresponses.size() == 72 || lastgroupresponses.size() == 0)) {
				return getAllsectionNamebyGroup(request.getChildId(), request.getGroupId(), termId);
			} else {
				return ResponseEntity.badRequest().body("Start with entry term in the new group.");
			}
		}

	}

	public int extractGroupNumber(String groupId) {
		return Integer.parseInt(groupId.replace("grp_", ""));
	}

	public boolean isNextAcademicYear(String prevYear, String newYear) {
		String[] prev = prevYear.split("-");
		String[] next = newYear.split("-");

		int prevStart = Integer.parseInt(prev[0]);
		int nextStart = Integer.parseInt(next[0]);

		return nextStart == prevStart + 1;
	}

	private int extractTermNumber(String termId) {
		try {
			return Integer.parseInt(termId.split("_")[1]);
		} catch (Exception e) {
			return -1;
		}
	}

	public ResponseEntity<?> saveAssessmentFACP(FACPResponseDTO response) {

		FACPAssessmentResponse newresponse = new FACPAssessmentResponse();

		if(response.getId() != null){

		Optional<FACPAssessmentResponse> resp = facpResponseRepository.findById(response.getId());

		System.out.println(resp.get().getAcademicYears());

		if (resp.isPresent()) {
			newresponse = resp.get();
		}

		}

		String termid = facpTermRepository.findByTermNameAndYear(response.getTermName(), response.getYear())
				.getTermId();

		String groupid = facpGroupRepository.findByGroupName(response.getGroupId()).getGroupId();

		System.out.println(termid + " " + groupid);

		for (SensoryResponse temp : response.getResponses()) {

			FACPExtraActivity newactivity = new FACPExtraActivity();

			if (temp.getSubsecid().startsWith("new_")) {
				String questionText = temp.getSubsecid().substring(4);
				newactivity.setChildId(response.getChildId());
				newactivity.setGroupId(groupid);
				newactivity.setSectionId(response.getSectionId());
				newactivity.setSubsecname(questionText);
				newactivity.setCreatedBy("shadab");

				FACPExtraActivity saved = facpExtraActivityrepository.save(newactivity);

				temp.setSubsecid(saved.getId());
			}
		}

		newresponse.setChildId(response.getChildId());
		newresponse.setSectionid(response.getSectionId());
		newresponse.setScore(response.getScore());
		newresponse.setResponses(response.getResponses());
		newresponse.setRecommendations(response.getRecommendations());
		newresponse.setNoofactivity(response.getNoofactivity());
		newresponse.setGroupId(groupid);
		newresponse.setTermId(termid);
		newresponse.setAcademicYears(response.getAcademicYears());

		facpResponseRepository.save(newresponse);
		return ResponseEntity.ok(true);
	}

	public ResponseEntity<?> fetchTableData(String childId) {

		Map<String, List<FACPAcademicRecordTableDTO>> allTableData = new LinkedHashMap<>(); // preserve order

		List<String> terms = Arrays.asList("trm_1", "trm_2", "trm_3", "trm_4", "trm_5", "trm_6", "trm_7", "trm_8",
				"trm_9", "trm_10", "trm_11", "trm_12");

		@SuppressWarnings("unchecked")
		List<FacpGroupDTO> groups = (List<FacpGroupDTO>) getallfacpgroups().getBody();

		String[] years = { "first", "second", "third" };
		boolean stopProcessingGroups = false;

		for (FacpGroupDTO group : groups) {
			if (stopProcessingGroups)
				break;

			List<FACPAcademicRecordTableDTO> groupRecords = new ArrayList<>();
			int termIndex = 0;
			boolean groupHasData = false;

			// Loop over 3 years per group
			for (int y = 0; y < 3; y++) {
				FACPAcademicRecordTableDTO yearRecord = new FACPAcademicRecordTableDTO();
				yearRecord.setYear(years[y]);

				boolean isYearCompleted = true;
				boolean isYearTouched = false;

				// Loop over 4 terms per year
				for (int t = 0; t < 4; t++) {
					String termId = terms.get(termIndex++);
					List<FACPAssessmentResponse> response = facpResponseRepository
							.findByChildIdAndGroupIdAndTermId(childId, group.getGroupId(), termId);

					if (!response.isEmpty() && response.get(0).getAcademicYears() != null) {
						yearRecord.setAcademicYear(response.get(0).getAcademicYears());
					}

					if (response.size() == 6) {
						// Term is completed
						isYearTouched = true;
						switch (t) {
							case 0:
								yearRecord.setEntryLevel("completed");
								break;
							case 1:
								yearRecord.setFirstTerm("completed");
								break;
							case 2:
								yearRecord.setSecondTerm("completed");
								break;
							case 3:
								yearRecord.setThirdTerm("completed");
								break;
						}
					} else if (!response.isEmpty()) {
						// Term is pending
						isYearTouched = true;
						isYearCompleted = false;
						switch (t) {
							case 0:
								yearRecord.setEntryLevel("Pending");
								break;
							case 1:
								yearRecord.setFirstTerm("Pending");
								break;
							case 2:
								yearRecord.setSecondTerm("Pending");
								break;
							case 3:
								yearRecord.setThirdTerm("Pending");
								break;
						}
						break; // stop processing further terms for this year
					} else {
						isYearCompleted = false;
						break; // No data means skip the year
					}
				}

				if (isYearTouched) {
					groupHasData = true;
					groupRecords.add(yearRecord);
				} else {
					break; // This year is empty → stop processing further years in this group
				}
			}

			if (groupHasData) {
				allTableData.put(group.getGroupName(), groupRecords);
			} else {
				continue;
				// stopProcessingGroups = true; // break the group loop entirely
			}
		}

		return ResponseEntity.ok(allTableData);

	}

	// public byte[] generateReport(String childId, String groupName, String
	// academicYear) throws Exception {
	// String groupId = facpGroupRepository.findByGroupName(groupName).getGroupId();
	//
	// // Get all assessment responses for the child, group, and academic year
	// List<FACPAssessmentResponse> allAssessmentResponses = facpResponseRepository
	// .findByChildIdAndGroupIdAndAcademicYears(childId, groupId, academicYear);
	//
	// if (allAssessmentResponses == null || allAssessmentResponses.isEmpty()) {
	// throw new Exception("No assessment responses found for the given criteria");
	// }
	//
	// // Get sorted section IDs
	// List<String> sortedSectionIds =
	// allAssessmentResponses.stream().map(FACPAssessmentResponse::getSectionid)
	// .filter(Objects::nonNull).distinct()
	// .sorted(Comparator.comparingInt(s -> Integer.parseInt(s.replaceAll("\\D+",
	// ""))))
	// .collect(Collectors.toList());
	//
	//// System.out.println("Found sections: " + sortedSectionIds);
	//
	// // Create a map to store section-specific data
	// Map<String, SensoryScreeningAssessment> sectionQuestionMap = new HashMap<>();
	// Map<String, String> sectionNameMap = new HashMap<>();
	//
	// // Process each section individually
	// for (String sectionId : sortedSectionIds) {
	//// System.out.println("Processing section ID: " + sectionId);
	//
	// try {
	// // Get section name
	// String sectionName = questionsRepository.findByGroupIdAndSectionid(groupId,
	// sectionId).getSectionname();
	// sectionNameMap.put(sectionId, sectionName);
	//// System.out.println("Section name for " + sectionId + ": " + sectionName);
	//
	// // Get questions for this specific section
	// SensoryScreeningAssessment questionResponse = (SensoryScreeningAssessment)
	// getAllQuestions(childId,
	// groupName, sectionName).getBody();
	//
	// if (questionResponse != null) {
	// // Store with section ID as key
	// sectionQuestionMap.put(sectionId, questionResponse);
	//
	//// System.out.println("Questions loaded for section " + sectionId + ": " +
	//// (questionResponse.getSubsection_details() != null ?
	// questionResponse.getSubsection_details().size() : 0) + " questions");
	//// System.out.println("Assessment type: " +
	// questionResponse.getAssesstypeid());
	// } else {
	//// System.err.println("Question response is null for section: " +
	// sectionName);
	// }
	// } catch (Exception e) {
	//// System.err.println("Error processing section " + sectionId + ": " +
	// e.getMessage());
	// e.printStackTrace();
	// }
	// }
	//
	// if (sectionQuestionMap.isEmpty()) {
	// throw new Exception("No question responses found for any section");
	// }
	//
	//// System.out.println("Total sections with questions: " +
	// sectionQuestionMap.size());
	//
	// // Get child name
	// String childName = getChildName(childId);
	//
	// // Generate the complete PDF report using the new method
	// byte[] pdfBytes =
	// facppdfservice.generateCompleteFACPAssessmentReportWithMap(childId,
	// childName, groupName,
	// academicYear, allAssessmentResponses, sectionQuestionMap, sectionNameMap,
	// sortedSectionIds);
	//
	// return pdfBytes;
	// }

	public byte[] generateReport(String childId, String groupName, String academicYear) throws Exception {
		System.out.println("📄 Generating FACP report for child ID: " + childId);

		String groupId = facpGroupRepository.findByGroupName(groupName).getGroupId();

		// Get all assessment responses for the child, group, and academic year
		List<FACPAssessmentResponse> allAssessmentResponses = facpResponseRepository
				.findByChildIdAndGroupIdAndAcademicYears(childId, groupId, academicYear);

		if (allAssessmentResponses == null || allAssessmentResponses.isEmpty()) {
			throw new Exception("No assessment responses found for the given criteria");
		}

		// Get sorted section IDs
		List<String> sortedSectionIds = allAssessmentResponses.stream().map(FACPAssessmentResponse::getSectionid)
				.filter(Objects::nonNull).distinct()
				.sorted(Comparator.comparingInt(s -> Integer.parseInt(s.replaceAll("\\D+", ""))))
				.collect(Collectors.toList());

		System.out.println("✅ Found sections: " + sortedSectionIds);

		// Create a map to store section-specific data
		Map<String, SensoryScreeningAssessment> sectionQuestionMap = new HashMap<>();
		Map<String, String> sectionNameMap = new HashMap<>();

		// Process each section individually
		for (String sectionId : sortedSectionIds) {
			System.out.println("📋 Processing section ID: " + sectionId);

			try {
				// Get section name
				String sectionName = questionsRepository.findByGroupIdAndSectionid(groupId, sectionId).getSectionname();
				sectionNameMap.put(sectionId, sectionName);

				// Get questions for this specific section
				SensoryScreeningAssessment questionResponse = (SensoryScreeningAssessment) getAllQuestions(childId,
						groupName, sectionName).getBody();

				if (questionResponse != null) {
					// Store with section ID as key
					sectionQuestionMap.put(sectionId, questionResponse);
					System.out.println("✅ Loaded " + questionResponse.getSubsection_details().size()
							+ " questions for section: " + sectionName);
				} else {
					System.err.println("❌ Question response is null for section: " + sectionName);
				}
			} catch (Exception e) {
				System.err.println("❌ Error processing section " + sectionId + ": " + e.getMessage());
				e.printStackTrace();
			}
		}

		if (sectionQuestionMap.isEmpty()) {
			throw new Exception("No question responses found for any section");
		}

		System.out.println("✅ Total sections with questions: " + sectionQuestionMap.size());

		// ✅ Get child name using MongoDB _id
		ChildRegistration child = getChild(childId);

		SchoolRegistration school = getSchoolLogo(child.getSchoolId().toString());

		System.out.println("✅ Generating PDF for child: " + child.getFullname());

		// Generate the complete PDF report using the new method
		String schoolName = school.getSchoolName() + " " + school.getSchoolCityOrMandal() + " "
				+ school.getSchoolDistrict();

		byte[] pdfBytes = facppdfservice.generateCompleteFACPAssessmentReportWithMap(childId, child.getFullname(),
				groupName,
				academicYear, allAssessmentResponses, sectionQuestionMap, sectionNameMap, sortedSectionIds,
				child.getRegistrationNo(), school.getSchoolLogoBase64(), schoolName);

		System.out.println("✅ PDF generated successfully (" + pdfBytes.length + " bytes)");

		return pdfBytes;
	}

	// ✅ UPDATED: Helper method to get child name using MongoDB _id
	private ChildRegistration getChild(String childId) {
		try {
			return childreository.findById(childId)
					.orElseThrow(() -> new RuntimeException("Child not found with ID: " + childId));
		} catch (Exception e) {
			System.err.println("❌ Error fetching child name for ID: " + childId);
			e.printStackTrace();
			throw new RuntimeException("Child not found", e);
		}
	}

	private SchoolRegistration getSchoolLogo(String schoolId) {

		return schoolRegistrationRepository.findById(schoolId)
				.orElseThrow(() -> new RuntimeException("School not found with ID: " + schoolId));

	}

	// Helper method to get child name - implement according to your data structure
	// private String getChildName(String childId) {
	//
	// return childreository.findByRegistrationNo(childId).getFullname();
	// }

}
