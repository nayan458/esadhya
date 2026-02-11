package com.cdac.esaadhya.modules.repository;

import com.cdac.esaadhya.modules.model.ModuleCategory;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ModuleCategoryRepository extends MongoRepository<ModuleCategory, String> {
    List<ModuleCategory> findByIsActiveTrueOrderByCategoryName();
    Optional<ModuleCategory> findByCategoryCodeAndIsActiveTrue(String categoryCode);
}
