// com.cdac.esaadhya.niti.repository.NitiFactorRepository.java
package com.cdac.esaadhya.niti.repository;

import com.cdac.esaadhya.niti.model.NitiFactor;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface NitiFactorRepository extends MongoRepository<NitiFactor, String> {
    // Now Spring will correctly map factorName to factor_name field
    // You can remove the custom method if you don't need it
}
