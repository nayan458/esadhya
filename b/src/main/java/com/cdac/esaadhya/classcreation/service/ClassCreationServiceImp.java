package com.cdac.esaadhya.classcreation.service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import com.cdac.esaadhya.child_registration.repository.ChildRegistrationRepository;
import com.cdac.esaadhya.classcreation.model.ClassDetails;
import com.cdac.esaadhya.classcreation.model.GroupAndClass;
import com.cdac.esaadhya.classcreation.model.SchoolGroupAndClass;
import com.cdac.esaadhya.classcreation.repository.ClassDetailsRepo;
import com.cdac.esaadhya.classcreation.repository.GroupAndClassRepo;
import com.cdac.esaadhya.classcreation.repository.SchoolGroupAndClassRepo;
import com.cdac.esaadhya.exception.ESaadhyaException;
import com.cdac.esaadhya.isaa.service.IsaaAssessmentPDFGenerationService;
import com.cdac.esaadhya.utility.Response;
import com.mongodb.lang.NonNull;

import jakarta.annotation.PostConstruct;
import jakarta.validation.constraints.NotNull;

@Service
public class ClassCreationServiceImp implements ClassCreationService {

    @Autowired
    private SchoolGroupAndClassRepo schoolGroupAndClassRepo;

    @Autowired
    private ClassDetailsRepo classDetailsRepo;

    @Autowired
    private GroupAndClassRepo groupAndClassRepo;

    @Autowired
    private ChildRegistrationRepository childRegistrationRepository;

    @PostConstruct
    public void insertGroupData() {
        if (groupAndClassRepo.count() > 0) {
            System.out.println("Groups already exist! Skipping insert...");
            return;
        }

        List<GroupAndClass> groups = new ArrayList<>();

        groups.add(GroupAndClass.builder().groupName("Primary").fromAge(3).toAge(5).build());
        groups.add(GroupAndClass.builder().groupName("Primary 1").fromAge(6).toAge(8).build());
        groups.add(GroupAndClass.builder().groupName("Primary 2").fromAge(9).toAge(11).build());
        groups.add(GroupAndClass.builder().groupName("Primary 3").fromAge(12).toAge(14).build());

        groupAndClassRepo.saveAll(groups);

        System.out.println("Group data inserted successfully!13");
    }

    @Override
    public ResponseEntity<?> fetchClasses(String schoolId) {

        // List<GroupAndClass> ls = groupAndClassRepo.findAll();

        Optional<List<SchoolGroupAndClass>> lsSchool = schoolGroupAndClassRepo.findBySchoolId(schoolId);

        List<SchoolGroupAndClass> resp = new LinkedList<>();

        if (lsSchool.isPresent()) {
            resp = lsSchool.get();
        }

        // for (GroupAndClass elem : ls) {
        // Optional<List<ClassDetails>> lsClass =
        // classDetailsRepo.findBySchoolIdAndGroupId(schoolId, elem.getId());
        // resp.add(SchoolGroupAndClass.builder().id(elem.getId()).schoolId(schoolId).groupName(elem.getGroupName())
        // .fromAge(elem.getFromAge())
        // .toAge(elem.getToAge())
        // .classDetails(lsClass.isPresent() ? lsClass.get().stream()
        // .map(el ->
        // SchoolGroupAndClass.ClassDetails.builder().className(el.getClassName())
        // .sections(el.getSections()).fromAge(el.getFromAge()).toAge(el.getToAge())
        // .classDuration(el.getClassDuration()).build())
        // .collect(Collectors.toList())
        // : null)
        // .build());
        // }

        return Response.responseHandler("fertched Data", HttpStatus.OK, resp);
    }

    @Override
    public ResponseEntity<?> createGroup(String schoolId, String groupName, int fromAge, int toAge) {

        Optional<SchoolGroupAndClass> sclGroup = schoolGroupAndClassRepo.findBySchoolIdAndGroupName(schoolId,
                groupName);

        // List<GroupAndClass> ls = groupAndClassRepo.findAll();

        // if (sclGroup.isPresent() || ls.stream().anyMatch(e ->
        // e.getGroupName().equalsIgnoreCase(groupName))) {
        // throw new ESaadhyaException("Already Exist", HttpStatus.CONFLICT);
        // }

        if (sclGroup.isPresent()) {
            throw new ESaadhyaException("Already Exist", HttpStatus.CONFLICT);
        }

        schoolGroupAndClassRepo.save(SchoolGroupAndClass.builder().schoolId(schoolId).groupName(groupName)
                .fromAge(fromAge).toAge(toAge).classDetails(new LinkedList<>()).build());

        return Response.responseHandler("Group Created sucessfully", HttpStatus.OK, true);
    }

    @Override
    public ResponseEntity<?> updateGroup(String schoolId, String groupId, String groupName, int fromAge, int toAge) {

        // List<GroupAndClass> ls = groupAndClassRepo.findAll();

        // if (ls.stream().anyMatch(e -> e.getGroupName().equalsIgnoreCase(groupName)))
        // {
        // throw new ESaadhyaException("Master Data Can't be updated",
        // HttpStatus.CONFLICT);
        // }

        Optional<SchoolGroupAndClass> sclGroup = schoolGroupAndClassRepo.findById(groupId);
        Optional<SchoolGroupAndClass> sclDupGroup = schoolGroupAndClassRepo.findBySchoolIdAndGroupName(schoolId,
                groupName);

        if (sclGroup.isEmpty()) {
            throw new ESaadhyaException("Group Not Found", HttpStatus.BAD_REQUEST);
        }

        if (sclDupGroup.isPresent() && !sclDupGroup.get().getId().equals(groupId)) {
            throw new ESaadhyaException("Group Name Already Exist", HttpStatus.CONFLICT);
        }

        if (sclGroup.get().getClassDetails().size() > 0) {
            throw new ESaadhyaException("Group with Classes can't be updated please delete the class",
                    HttpStatus.BAD_REQUEST);
        }

        sclGroup.get().setFromAge(fromAge);
        sclGroup.get().setToAge(toAge);
        sclGroup.get().setGroupName(groupName);

        schoolGroupAndClassRepo.save(sclGroup.get());
        return Response.responseHandler("Group Updated sucessfully", HttpStatus.OK, true);
    }

    @Override
    public ResponseEntity<?> deleteGroup(String groupId) {
        Optional<SchoolGroupAndClass> sclGroup = schoolGroupAndClassRepo.findById(groupId);

        if (sclGroup.isEmpty()) {
            throw new ESaadhyaException("Group Not Found", HttpStatus.BAD_REQUEST);
        }

        if (sclGroup.get().getClassDetails().size() > 0) {
            throw new ESaadhyaException("Group with Classes can't be deleted please delete the class",
                    HttpStatus.BAD_REQUEST);
        }
        schoolGroupAndClassRepo.deleteById(groupId);
        return Response.responseHandler("Group Deleted sucessfully", HttpStatus.OK, true);

    }

    //// CLass Creation

    @Override
    public ResponseEntity<?> createClasses(String schoolId, String groupId, String className, Integer fromAge,
            Integer toAge, String classDuration, String[] sections) {

        // Optional<GroupAndClass> groupAndClass = groupAndClassRepo.findById(groupId);

        Optional<SchoolGroupAndClass> sclGroup = schoolGroupAndClassRepo.findById(groupId);

        // Object temp = groupAndClass.isPresent() ? groupAndClass.get() :
        // sclGroup.isPresent() ? sclGroup.get() : null;
        Object temp = sclGroup.isPresent() ? sclGroup.get() : null;

        if (temp == null) {
            throw new ESaadhyaException("Group Not Found", HttpStatus.BAD_REQUEST);
        }

        // if (temp instanceof GroupAndClass) {
        // if (schoolId == null) {
        // throw new ESaadhyaException("Invalid School cant Be null",
        // HttpStatus.BAD_REQUEST);
        // }

        // Optional<List<ClassDetails>> dup =
        // classDetailsRepo.findBySchoolIdAndGroupId(schoolId, groupId);

        // if (dup.isEmpty()) {
        // throw new ESaadhyaException("Invalid School ID", HttpStatus.BAD_REQUEST);
        // }

        // if (dup.get().stream().anyMatch(elem ->
        // elem.getClassName().trim().equals(className.trim()))) {
        // throw new ESaadhyaException("Class already exist", HttpStatus.CONFLICT);
        // }

        // if (!(groupAndClass.get().getFromAge() <= fromAge) ||
        // !(groupAndClass.get().getToAge() >= toAge)) {
        // throw new ESaadhyaException("Class age limit should be within group age
        // limit", HttpStatus.BAD_REQUEST);
        // }

        // if (fromAge > toAge) {
        // throw new ESaadhyaException("From age cannot be greater than to age",
        // HttpStatus.BAD_REQUEST);
        // }

        // classDetailsRepo.save(
        // ClassDetails.builder().groupId(groupId).schoolId(schoolId).className(className)
        // .classDuration(classDuration)
        // .fromAge(fromAge).toAge(toAge)
        // .sections(Arrays.stream(sections).toList()).build());

        // return Response.responseHandler("class creatd sucessfully for master group",
        // HttpStatus.OK, true);
        // }

        if (sclGroup.get().getClassDetails().stream()
                .anyMatch(elem -> elem.getClassName().trim().equals(className.trim()))) {
            throw new ESaadhyaException("Class already exist", HttpStatus.CONFLICT);
        }
        if (!(sclGroup.get().getFromAge() <= fromAge) || !(sclGroup.get().getToAge() >= toAge)) {
            throw new ESaadhyaException(
                    "Class age limit should be within group age limit",
                    HttpStatus.BAD_REQUEST);
        }

        if (fromAge > toAge) {
            throw new ESaadhyaException("From age cannot be greater than to age", HttpStatus.BAD_REQUEST);
        }
        sclGroup.get().getClassDetails().add(
                SchoolGroupAndClass.ClassDetails.builder().classDuration(classDuration).className(className)
                        .classId(sclGroup.get().getClassDetails().size() + 1)
                        .fromAge(fromAge).toAge(toAge).sections(Arrays.stream(sections).toList())
                        .build());

        schoolGroupAndClassRepo.save(sclGroup.get());

        return Response.responseHandler("Class created Sucessfully", HttpStatus.OK, true);
    }

    @Override
    public ResponseEntity<?> updateClass(String schoolId, String groupId, Integer classId, String className,
            Integer fromAge,
            Integer toAge, String classDuration, String[] sections) {
        // Optional<GroupAndClass> groupAndClass = groupAndClassRepo.findById(groupId);

        Optional<SchoolGroupAndClass> sclGroup = schoolGroupAndClassRepo.findById(groupId);

        // Object temp = groupAndClass.isPresent() ? groupAndClass.get() :
        // sclGroup.isPresent() ? sclGroup.get() : null;
        Object temp = sclGroup.isPresent() ? sclGroup.get() : null;

        if (temp == null) {
            throw new ESaadhyaException("Group Not Found", HttpStatus.BAD_REQUEST);
        }

        // if (temp instanceof GroupAndClass) {
        // if (schoolId == null) {
        // throw new ESaadhyaException("Invalid School cant Be null",
        // HttpStatus.BAD_REQUEST);
        // }

        // Optional<List<ClassDetails>> dup =
        // classDetailsRepo.findBySchoolIdAndGroupId(schoolId, groupId);

        // if (dup.isEmpty()) {
        // throw new ESaadhyaException("Invalid School ID", HttpStatus.BAD_REQUEST);
        // }

        // if (!dup.get().stream().anyMatch(elem ->
        // elem.getClassName().trim().equals(OldClassName.trim()))) {
        // throw new ESaadhyaException("Class Not exist", HttpStatus.BAD_REQUEST);
        // }

        // if (dup.get().stream().anyMatch(elem ->
        // elem.getClassName().trim().equals(className.trim()))) {
        // throw new ESaadhyaException("Class already exist", HttpStatus.CONFLICT);
        // }

        // ClassDetails update = dup.get().stream()
        // .filter(elem ->
        // elem.getClassName().trim().equals(OldClassName.trim())).toList().get(0);

        // if (!(groupAndClass.get().getFromAge() <= fromAge) ||
        // !(groupAndClass.get().getToAge() >= toAge)) {
        // throw new ESaadhyaException("Class age limit should be within group age
        // limit", HttpStatus.BAD_REQUEST);
        // }

        // if (fromAge > toAge) {
        // throw new ESaadhyaException("From age cannot be greater than to age",
        // HttpStatus.BAD_REQUEST);
        // }

        // update.setClassName(className);
        // update.setClassDuration(classDuration);
        // update.setFromAge(fromAge);
        // update.setToAge(toAge);
        // update.setSections(Arrays.stream(sections).toList());

        // classDetailsRepo.save(update);

        // return Response.responseHandler("class creatd sucessfully for master group",
        // HttpStatus.OK, true);
        // }

        if (!(sclGroup.get().getFromAge() <= fromAge) || !(sclGroup.get().getToAge() >= toAge)) {
            throw new ESaadhyaException("Class age limit should be within group age limit", HttpStatus.BAD_REQUEST);
        }

        if (fromAge > toAge) {
            throw new ESaadhyaException("From age cannot be greater than to age", HttpStatus.BAD_REQUEST);
        }
        // List<SchoolGroupAndClass.ClassDetails> ls =
        // sclGroup.get().getClassDetails().stream()
        // .filter(elem ->
        // elem.getClassName().trim().equals(OldClassName.trim())).toList();

        // List<SchoolGroupAndClass.ClassDetails> tempRef = new
        // ArrayList<>(sclGroup.get().getClassDetails());

        // tempRef.removeIf(elem ->
        // elem.getClassName().trim().equals(OldClassName.trim()));

        // System.out.println(ls.size() + " "+ls.remove(0));

        // tempRef.add(SchoolGroupAndClass.ClassDetails.builder().classDuration(classDuration).className(className)
        // .toAge(toAge)
        // .fromAge(fromAge).sections(Arrays.stream(sections).toList()).build());

        // sclGroup.get().setClassDetails(tempRef);

        if (!sclGroup.get().getClassDetails().stream().anyMatch(elem -> elem.getClassId().equals(classId))) {
            throw new ESaadhyaException("Invalid Class Id", HttpStatus.NOT_FOUND);
        }

        if (sclGroup.get().getClassDetails().stream().filter(elem -> !elem.getClassId().equals(classId))
                .anyMatch(elem -> elem.getClassName().equals(className))) {
            throw new ESaadhyaException("Class name already exist", HttpStatus.CONFLICT);

        }

        SchoolGroupAndClass.ClassDetails updateGroup = sclGroup.get().getClassDetails().stream()
                .filter(elem -> elem.getClassId().equals(classId)).toList().get(0);

        sclGroup.get().getClassDetails().remove(updateGroup);
        updateGroup.setClassName(className);
        updateGroup.setClassDuration(classDuration);
        updateGroup.setClassId(classId);
        updateGroup.setToAge(toAge);
        updateGroup.setFromAge(fromAge);
        updateGroup.setSections(Arrays.stream(sections).toList());

        sclGroup.get().getClassDetails().add(updateGroup);

        schoolGroupAndClassRepo.save(sclGroup.get());

        return Response.responseHandler("Class updated Sucessfully", HttpStatus.OK, true);

    }

    @Override
    public ResponseEntity<?> deleteClass(String schoolId, String groupId, String className) {

        // Optional<GroupAndClass> groupAndClass = groupAndClassRepo.findById(groupId);

        Optional<SchoolGroupAndClass> sclGroup = schoolGroupAndClassRepo.findById(groupId);

        // Object temp = groupAndClass.isPresent() ? groupAndClass.get() :
        // sclGroup.isPresent() ? sclGroup.get() : null;
        Object temp = sclGroup.isPresent() ? sclGroup.get() : null;

        if (temp == null) {
            throw new ESaadhyaException("Group Not Found", HttpStatus.BAD_REQUEST);
        }

        if (temp instanceof GroupAndClass) {
            if (schoolId == null) {
                throw new ESaadhyaException("Invalid School cant Be null", HttpStatus.BAD_REQUEST);
            }

            Optional<List<ClassDetails>> dup = classDetailsRepo.findBySchoolIdAndGroupId(schoolId, groupId);

            if (dup.isEmpty()) {
                throw new ESaadhyaException("Invalid School ID", HttpStatus.BAD_REQUEST);
            }

            if (!dup.get().stream().anyMatch(elem -> elem.getClassName().trim().equals(className.trim()))) {
                throw new ESaadhyaException("Class Not exist", HttpStatus.BAD_REQUEST);
            }

            if (childRegistrationRepository.findBySchoolIdAndGroupAndCurrentClass(schoolId, groupId, className).get()
                    .isEmpty()) {
                classDetailsRepo.delete(dup.get().stream()
                        .filter(elem -> elem.getClassName().trim().equals(className.trim())).toList().get(0));
            } else {
                throw new ESaadhyaException("Class with registered children can't be deleted",
                        HttpStatus.BAD_REQUEST);
            }
            return Response.responseHandler("Class deleted Sucessfully", HttpStatus.OK, true);
        }

        if (!sclGroup.get().getClassDetails().stream().anyMatch(el -> el.getClassName().equals(className))) {
            throw new ESaadhyaException("Class Not exist", HttpStatus.BAD_REQUEST);
        }

        sclGroup.get().setClassDetails(
                sclGroup.get().getClassDetails().stream().filter(elem -> !elem.getClassName().equals(className))
                        .toList());
        ;
        schoolGroupAndClassRepo.save(sclGroup.get());
        return Response.responseHandler("Class deleted Sucessfully", HttpStatus.OK, true);
    }

    @Override
    public ResponseEntity<?> addMasterClass(@NotNull String schoolId, @NotNull String[] groupId) {

        if (groupId.length == 0) {
            throw new ESaadhyaException("Invalid Group ", HttpStatus.BAD_REQUEST);
        }

        List<GroupAndClass> master = groupAndClassRepo.findAllById(Arrays.asList(groupId));

        if (master.size() != groupId.length) {
            throw new ESaadhyaException("Invalid Group ", HttpStatus.BAD_REQUEST);
        }

        master.stream().forEach(elem -> {

            schoolGroupAndClassRepo.save(SchoolGroupAndClass.builder().groupName(elem.getGroupName()).schoolId(schoolId)
                    .toAge(elem.getToAge())
                    .fromAge(elem.getFromAge()).classDetails(new LinkedList<>())
                    .build());

        });

        return Response.responseHandler("Master Group Added Sucessfully", HttpStatus.OK, true);
    }

    @Override
    public ResponseEntity<?> fetchMasterClass() {
        return Response.responseHandler("Fetched Master Group Data", HttpStatus.OK, groupAndClassRepo.findAll());
    }

}