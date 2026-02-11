package com.cdac.esaadhya.mdps.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.mdps.model.ComputerModel;

@Repository
public interface ComputerRepository extends MongoRepository<ComputerModel, String> {
    // Custom query method to find by section name
    ComputerModel findBySectionname(String sectionname);
}
