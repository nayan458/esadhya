package com.cdac.esaadhya.glad.repository;

import com.cdac.esaadhya.glad.model.WorksheetItem;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface WorksheetItemRepository extends MongoRepository<WorksheetItem, String> {
    List<WorksheetItem> findByWorksheetId(String worksheetId);
}
