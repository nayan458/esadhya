package com.cdac.esaadhya.iep.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.iep.model.Iep_taskanalysisRecord;

@Repository
public interface Iep_taskAnalysisrecordRepository extends MongoRepository<Iep_taskanalysisRecord, String> {
	List<Iep_taskanalysisRecord> findByChildIdAndShorttermgoalOrderBySessionDateAsc(String childId,
			String shorttermgoal); // ✅ Changed
}