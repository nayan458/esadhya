package com.cdac.esaadhya.modules.repository;

import com.cdac.esaadhya.modules.model.Module;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ModuleRepository extends MongoRepository<Module, String> {
    List<Module> findByIsActiveTrueOrderByDisplayOrder();
    List<Module> findByIsPaidFalseAndIsActiveTrue();
    Optional<Module> findByModuleCodeAndIsActiveTrue(String moduleCode);
    List<Module> findByCategoryCodeAndIsActiveTrue(String categoryCode);
    List<Module> findByRolesIn(List<String> roles);
}
