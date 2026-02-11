package com.cdac.esaadhya.cai.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.cai.model.Utl_PictureGlossary;

@Repository
public interface Utl_PictureGlossary_repository extends MongoRepository<Utl_PictureGlossary,String> {
	
	List<Utl_PictureGlossary> findBySubid(String subid);
	List<Utl_PictureGlossary> findByPicturetype(String picturetype);
}
