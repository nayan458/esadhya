package com.cdac.esaadhya.aarambh.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.aarambh.dto.AarambhAssessdetailsDTO;
import com.cdac.esaadhya.aarambh.entity.AarambhAssessmentData;
import com.cdac.esaadhya.aarambh.entity.AarambhChildQuestions;
import com.cdac.esaadhya.aarambh.entity.AarambhQuesrions;
import com.cdac.esaadhya.aarambh.repository.AarambhAssessmentDataRepo;
import com.cdac.esaadhya.aarambh.repository.AarambhChildQuestionsRepo;
import com.cdac.esaadhya.aarambh.repository.AarambhQuestionRepo;
import com.cdac.esaadhya.child_registration.repository.ChildRegistrationRepository;
import com.cdac.esaadhya.exception.ESaadhyaException;
import com.cdac.esaadhya.utility.Response;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class AarambhServiceImp implements AarambhService {

    private AarambhQuestionRepo aarambhQuestionRepo;

    private AarambhAssessmentDataRepo aarambhAssessmentDataRepo;

    private AarambhChildQuestionsRepo aarambhChildQuestionsRepo;

    private ChildRegistrationRepository childRegistrationRepository;

    @Override
    public ResponseEntity<?> getAarambhQuestions(String month, String childId) {

        List<AarambhQuesrions> monthQuestions = aarambhQuestionRepo.findByAssessTypeIdAndMonthNo("ASSESSTYPE_12",
                month);

        List<AarambhAssessdetailsDTO> lsQuestionAarambh = new LinkedList<>();

        monthQuestions.forEach(elem -> {

            lsQuestionAarambh.add(new AarambhAssessdetailsDTO().domain(elem.domainName())
                    .id(elem.sectionName().toLowerCase())
                    .title(elem.sectionName())
                    .questions((elem.subsectionDetails().stream()
                            .map(subsec -> subsec.subsecName()).toList())));

        });

        List<AarambhChildQuestions> childQuestions = aarambhChildQuestionsRepo
                .findByChildIdAndMonth(childId, month);

        for (AarambhChildQuestions elem : childQuestions) {

            AarambhAssessdetailsDTO dto = lsQuestionAarambh.stream()
                    .filter(lselem -> lselem.domain().equals(elem.getDomain())).findFirst().orElse(null);

            if (dto != null) {
                // dto.questions().add(elem.getQuestion());
                dto.buttons().add(dto.questions().size());
                List<String> questions = new LinkedList<>(dto.getQuestions());
                questions.add(elem.getQuestion());
                dto.setQuestions(questions);
            }

        }

        Integer totalQuestionsAnswered = 0;

        AarambhAssessmentData resp = aarambhAssessmentDataRepo
                .findByChildIdAndAssessmentMonth(childId, month);

        // System.out.println(childId + " checkkkkkk " + month);

        if (resp != null && resp.assessmentSteps() != null && !(resp.assessmentSteps().get("0") == null)) {
            for (Map.Entry<String, Map<String, String>> entry : resp.assessmentSteps()
                    .get("0")
                    .assessmentSections().entrySet()) {
                totalQuestionsAnswered += entry.getValue().size();
            }
        }

        Integer totalQuestions = 0;
        for (AarambhAssessdetailsDTO elem : lsQuestionAarambh) {
            totalQuestions += elem.questions().size();
        }

        if (totalQuestionsAnswered == totalQuestions) {
            lsQuestionAarambh.get(0).buttons(null);
        }

        Map<String, Object> responseMap = new LinkedHashMap<>();

        responseMap.put("ls", lsQuestionAarambh);
        responseMap.put("status", totalQuestionsAnswered == totalQuestions);

        // return Response.responseHandler("Fetched Questions", HttpStatus.OK,
        // lsQuestionAarambh);
        return Response.responseHandler("Fetched Questions", HttpStatus.OK, responseMap);
    }

    @Override
    public ResponseEntity<?> saveAarambhAssessementData(AarambhAssessmentData aarambhAssessmentData) {

        AarambhAssessmentData childData = aarambhAssessmentDataRepo.findByChildIdAndAssessmentMonth(
                aarambhAssessmentData.childId(), aarambhAssessmentData.assessmentMonth());

        if (childData != null) {
            aarambhAssessmentDataRepo.save(childData.assessmentSteps(aarambhAssessmentData.assessmentSteps()));
        } else {
            aarambhAssessmentDataRepo.save(aarambhAssessmentData);
        }

        return Response.responseHandler("Assessment Data Saved Successfully", HttpStatus.OK, true);
    }

    @Override
    public ResponseEntity<?> getfetchChildAssessmentDataAarambhQuestions(String month, String childId) {

        AarambhAssessmentData childData = aarambhAssessmentDataRepo.findByChildIdAndAssessmentMonth(childId, month);

        return Response.responseHandler("Fetched Child Data", HttpStatus.OK, childData);
    }

    @Override
    public ResponseEntity<?> addChildQuestions(AarambhChildQuestions aarambhChildQuestions) {

        if (childRegistrationRepository.findById(aarambhChildQuestions.getChildId()).isEmpty()) {

            throw new ESaadhyaException("Invalid Child Id", HttpStatus.BAD_REQUEST);

        }
        List<String> domains = new LinkedList<>(
                List.of("C-1", "C-2", "C-3", "C-4", "C-5", "C-6", "G", "St", "S/R", "Cr"));

        if (!domains.stream().anyMatch(el -> el.equals(aarambhChildQuestions.getDomain()))) {
            throw new ESaadhyaException("Invalid Domain", HttpStatus.BAD_REQUEST);
        }

        aarambhChildQuestionsRepo.save(aarambhChildQuestions);

        return Response.responseHandler("Child Questions Added Successfully", HttpStatus.OK, true);

    }

    @Override
    public ResponseEntity<?> deleteChildQuestions(AarambhChildQuestions aarambhChildQuestions) {

        if (childRegistrationRepository.findById(aarambhChildQuestions.getChildId()).isEmpty()) {

            throw new ESaadhyaException("Invalid Child Id", HttpStatus.BAD_REQUEST);

        }
      
      
       
      
        Integer deleted = aarambhChildQuestionsRepo.deleteByChildIdAndMonthAndQuestionAndDomain(
                aarambhChildQuestions.getChildId(),
                aarambhChildQuestions.getMonth(), aarambhChildQuestions.getQuestion(),
                aarambhChildQuestions.getDomain());



        if (deleted == 0) {
            throw new ESaadhyaException("Invalid Delete Request not found", HttpStatus.BAD_REQUEST);
        }

        return Response.responseHandler("Child Questions deleted Successfully", HttpStatus.OK, true);
    }

}
