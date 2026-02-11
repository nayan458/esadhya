package com.cdac.esaadhya.aarambh.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.transaction.annotation.Transactional;

import com.cdac.esaadhya.aarambh.entity.AarambhChildQuestions;


public interface AarambhChildQuestionsRepo extends MongoRepository<AarambhChildQuestions,String>  {

    List<AarambhChildQuestions> findByChildId(String childId);

    List<AarambhChildQuestions> findByChildIdAndMonth(String childId, String month);

    AarambhChildQuestions findByChildIdAndMonthAndQuestionAndDomain(String childId, String month, String question, String domain);

    @Transactional
     Integer deleteByChildIdAndMonthAndQuestionAndDomain(String childId, String month, String question, String domain);

}
