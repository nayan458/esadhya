package com.cdac.esaadhya.iep.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.cdac.esaadhya.iep.model.IepPartB;

public interface IepPartBRepository extends MongoRepository<IepPartB, String> {

	List<IepPartB> findByChildId(String childId); // ✅ Changed

	IepPartB findByChildIdAndShorttermgoal(String childId, String shorttermgoal); // ✅ Changed

	long deleteByChildIdAndShorttermgoal(String childId, String shorttermgoal); // ✅ Changed
}
