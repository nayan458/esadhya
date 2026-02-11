// com.cdac.esaadhya.niti.repository.NitiDimensionRepository.java
package com.cdac.esaadhya.niti.repository;

import com.cdac.esaadhya.niti.model.NitiDimension;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface NitiDimensionRepository extends MongoRepository<NitiDimension, String> {
	Optional<NitiDimension> findByName(String name);
}
