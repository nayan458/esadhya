package com.cdac.esaadhya.mdps.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.mdps.entity.ChildSelection;

import java.util.Optional;

@Repository
public interface ChildSelectionRepository extends MongoRepository<ChildSelection, String> {
    Optional<ChildSelection> findByName(String name);
}
