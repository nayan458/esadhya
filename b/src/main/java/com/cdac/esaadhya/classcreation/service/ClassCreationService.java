package com.cdac.esaadhya.classcreation.service;

import org.springframework.http.ResponseEntity;

public interface ClassCreationService {

    ResponseEntity<?> fetchClasses(String schoolId);

    ResponseEntity<?> createGroup(String schoolId, String groupName, int fromAge, int toAge);

    ResponseEntity<?> updateGroup(String schoolId, String groupName, String groupName2, int fromAge, int toAge);

    ResponseEntity<?> deleteGroup(String groupId);

    ResponseEntity<?> createClasses(String schoolId, String groupId, String className, Integer fromAge, Integer toAge,
            String classDuration, String[] sections);

    ResponseEntity<?> updateClass(String schoolId, String groupId, Integer classId, String className, Integer fromAge, Integer toAge,
            String classDuration, String[] sections);

    ResponseEntity<?> deleteClass(String schoolId, String groupId, String className);

    ResponseEntity<?> addMasterClass(String schoolId, String[] groupId);

    ResponseEntity<?> fetchMasterClass();

}
