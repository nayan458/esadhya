package com.cdac.esaadhya.glad.repository;

import com.cdac.esaadhya.glad.model.ChildRegistration;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface ChildRegistrationRepositoryGlad extends MongoRepository<ChildRegistration, String> {
    List<ChildRegistration> findByParentId(String parentId);
}
