package com.cdac.esaadhya.mdps.repository;

import com.cdac.esaadhya.mdps.entity.ChildRegistration;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ChildRegistrationRepositoryMdps extends MongoRepository<ChildRegistration, String> {
    Optional<ChildRegistration> findByFullname(String fullname);
}
