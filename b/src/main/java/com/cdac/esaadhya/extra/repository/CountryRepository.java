package com.cdac.esaadhya.extra.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.extra.model.Country;

@Repository
public interface CountryRepository extends MongoRepository<Country, String> {

}
