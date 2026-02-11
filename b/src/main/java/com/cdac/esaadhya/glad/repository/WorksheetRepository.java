package com.cdac.esaadhya.glad.repository;

import com.cdac.esaadhya.glad.model.Worksheet;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface WorksheetRepository extends MongoRepository<Worksheet, String> {
	List<Worksheet> findBySubidAndClassNoOrderBySrlno(String subid, String classNo);
}
