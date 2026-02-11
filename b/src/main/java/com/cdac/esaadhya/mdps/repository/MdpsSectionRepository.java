package com.cdac.esaadhya.mdps.repository;

import com.cdac.esaadhya.mdps.model.MdpsSection;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import java.util.List;

public interface MdpsSectionRepository extends MongoRepository<MdpsSection, String> {

    // Query to find sections where sectionid is between startId and endId
    @Query("{ 'sectionid' : { $gte: ?0, $lte: ?1 } }")
    List<MdpsSection> findBySectionidBetween(String startId, String endId);

    // Query to find section by sectionid
    MdpsSection findBySectionid(String sectionid);
    
    List<MdpsSection> findBySectionidIn(List<String> sectionIds);
}
