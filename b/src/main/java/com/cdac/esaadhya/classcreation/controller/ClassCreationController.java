package com.cdac.esaadhya.classcreation.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.classcreation.service.ClassCreationService;

@RestController
@RequestMapping("/class-creation")
public class ClassCreationController {

    @Autowired
    ClassCreationService classCreationService;

    @PostMapping("/fetch-classes")
    public ResponseEntity<?> fetchClasses(String schoolId) {
        return classCreationService.fetchClasses(schoolId);
    }

    @PostMapping("/create-group")
    public ResponseEntity<?> createGroup(String schoolId, String groupName, int fromAge, int toAge) {
        return classCreationService.createGroup(schoolId, groupName, fromAge, toAge);
    }

    @PostMapping("/update-group")
    public ResponseEntity<?> updateGroup(String schoolId, String groupId, String groupName, int fromAge, int toAge) {
        return classCreationService.updateGroup(schoolId, groupId, groupName, fromAge, toAge);
    }

    @PostMapping("/delete-group")
    public ResponseEntity<?> deleteGroup(String groupId) {
        return classCreationService.deleteGroup(groupId);
    }

    @PostMapping("/create-classes")
    public ResponseEntity<?> createClasses(String schoolId, String groupId, String className, Integer fromAge,
            Integer toAge, String classDuration, String... sections) {
        return classCreationService.createClasses(schoolId, groupId, className, fromAge, toAge, classDuration,
                sections);
    }

    @PostMapping("/update-class")
    public ResponseEntity<?> updateClass(String schoolId, String groupId, Integer classId, String className,
            Integer fromAge,
            Integer toAge, String classDuration, String... sections) {
        return classCreationService.updateClass(schoolId, groupId,classId, className, fromAge, toAge,
                classDuration,
                sections);
    }

    @PostMapping("/delete-class")
    public ResponseEntity<?> deleteClass(String schoolId, String groupId, String className) {
        return classCreationService.deleteClass(schoolId, groupId, className);
    }

    @PostMapping("/add-master-class")
    public ResponseEntity<?> addMasterClass(String schoolId, String... groupId) {
        return classCreationService.addMasterClass(schoolId, groupId);
    }

    
    @PostMapping("/fetch-master")
    public ResponseEntity<?> fetchMasterClass() {
        return classCreationService.fetchMasterClass();
    }
    
}
