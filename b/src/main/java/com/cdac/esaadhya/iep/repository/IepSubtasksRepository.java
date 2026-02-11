package com.cdac.esaadhya.iep.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.iep.model.IepSubtasks;

@Repository
public interface IepSubtasksRepository extends MongoRepository<IepSubtasks, String> {

	long deleteByChildIdAndShorttermgoal(String childId, String shorttermgoal); // ✅ Changed

	List<IepSubtasks> findByChildId(String childId); // ✅ Changed

	IepSubtasks findByChildIdAndShorttermgoal(String childId, String shorttermgoal); // ✅ Changed
}
