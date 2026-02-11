// com.cdac.esaadhya.niti.repository.NitiItemRepository.java
package com.cdac.esaadhya.niti.repository;

import com.cdac.esaadhya.niti.model.NitiTestItem;

import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface NitiItemRepository extends MongoRepository<NitiTestItem, String> {
	List<NitiTestItem> findByDimensionId(ObjectId dimensionId);
}
