package com.cdac.esaadhya.cai.repository;


import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.cai.model.CaiChildLessons;
@Repository
public interface CaiChildLessonsRepository extends MongoRepository<CaiChildLessons,String> {
	
	CaiChildLessons findByLessonid(String lessonid);

}
