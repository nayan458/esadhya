package com.cdac.esaadhya.cai.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.cdac.esaadhya.cai.model.CAIComprehensions;

public interface CAIComprehensionRepository extends MongoRepository<CAIComprehensions, String> {
    Optional<CAIComprehensions> findByLessonid(String lessonid);
}
