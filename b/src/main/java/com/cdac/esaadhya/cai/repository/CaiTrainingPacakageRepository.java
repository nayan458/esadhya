package com.cdac.esaadhya.cai.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import com.cdac.esaadhya.cai.model.CaiTrainingPacakage;

public interface CaiTrainingPacakageRepository extends MongoRepository<CaiTrainingPacakage,String> {
	
	@Query(value = "{}", sort = "{ lessonid: -1 }")
	Optional<CaiTrainingPacakage> findTopByOrderByLessonidDesc(); //it didnt work dont know why

}
