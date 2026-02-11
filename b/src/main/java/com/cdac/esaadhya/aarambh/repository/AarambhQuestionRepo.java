package com.cdac.esaadhya.aarambh.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.aarambh.entity.AarambhQuesrions;

@Repository
public interface AarambhQuestionRepo extends MongoRepository<AarambhQuesrions,String> {

    List<AarambhQuesrions> findByAssessTypeIdAndMonthNo(String string, String string2);

}
