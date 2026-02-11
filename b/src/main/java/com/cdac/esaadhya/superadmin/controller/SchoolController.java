package com.cdac.esaadhya.superadmin.controller;

import com.cdac.esaadhya.superadmin.dto.SchoolResponseDto;
import com.cdac.esaadhya.superadmin.service.SchoolService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.constraints.Min;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/superadmin/schools")
@RequiredArgsConstructor
public class SchoolController {

    private final SchoolService schoolService;

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllSchools() {
        log.info("GET request received for all schools");

        List<SchoolResponseDto> schools = schoolService.getAllSchools();
        long totalCount = schoolService.getTotalSchoolsCount();

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Schools retrieved successfully");
        response.put("data", schools);
        response.put("totalCount", totalCount);

        log.info("Returning {} schools", schools.size());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/paginated")
    public ResponseEntity<Map<String, Object>> getAllSchoolsPaginated(
            @RequestParam(defaultValue = "0") @Min(0) int page,
            @RequestParam(defaultValue = "10") @Min(1) int size,
            @RequestParam(defaultValue = "dateofCreation") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {

        log.info("GET request received for paginated schools: page={}, size={}, sortBy={}, sortDir={}",
            page, size, sortBy, sortDir);

        Sort sort = sortDir.equalsIgnoreCase("desc") 
            ? Sort.by(sortBy).descending() 
            : Sort.by(sortBy).ascending();

        Pageable pageable = PageRequest.of(page, size, sort);
        Page<SchoolResponseDto> schoolsPage = schoolService.getAllSchools(pageable);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Schools retrieved successfully");
        response.put("data", schoolsPage.getContent());
        response.put("currentPage", schoolsPage.getNumber());
        response.put("totalPages", schoolsPage.getTotalPages());
        response.put("totalElements", schoolsPage.getTotalElements());
        response.put("pageSize", schoolsPage.getSize());
        response.put("hasNext", schoolsPage.hasNext());
        response.put("hasPrevious", schoolsPage.hasPrevious());

        return ResponseEntity.ok(response);
    }

    @GetMapping("/by-type/{schoolType}")
    public ResponseEntity<Map<String, Object>> getSchoolsByType(@PathVariable String schoolType) {
        log.info("GET request received for schools by type: {}", schoolType);

        List<SchoolResponseDto> schools = schoolService.getSchoolsByType(schoolType);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Schools retrieved successfully by type");
        response.put("data", schools);
        response.put("schoolType", schoolType);
        response.put("count", schools.size());

        return ResponseEntity.ok(response);
    }

    @GetMapping("/by-state/{state}")
    public ResponseEntity<Map<String, Object>> getSchoolsByState(@PathVariable String state) {
        log.info("GET request received for schools by state: {}", state);

        List<SchoolResponseDto> schools = schoolService.getSchoolsByState(state);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Schools retrieved successfully by state");
        response.put("data", schools);
        response.put("state", state);
        response.put("count", schools.size());

        return ResponseEntity.ok(response);
    }

    @GetMapping("/by-district/{district}")
    public ResponseEntity<Map<String, Object>> getSchoolsByDistrict(@PathVariable String district) {
        log.info("GET request received for schools by district: {}", district);

        List<SchoolResponseDto> schools = schoolService.getSchoolsByDistrict(district);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Schools retrieved successfully by district");
        response.put("data", schools);
        response.put("district", district);
        response.put("count", schools.size());

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getSchoolById(@PathVariable String id) {
        log.info("GET request received for school by id: {}", id);

        SchoolResponseDto school = schoolService.getSchoolById(id);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "School retrieved successfully");
        response.put("data", school);

        return ResponseEntity.ok(response);
    }

    // ✅ NEW: Get school by registration number
    @GetMapping("/by-reg-number/{schoolRegNumber}")
    public ResponseEntity<Map<String, Object>> getSchoolByRegNumber(
            @PathVariable String schoolRegNumber) {
        log.info("GET request received for school by registration number: {}", schoolRegNumber);

        SchoolResponseDto school = schoolService.getSchoolByRegNumber(schoolRegNumber);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "School retrieved successfully");
        response.put("data", school);

        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<Map<String, Object>> approveSchool(@PathVariable String id) {
        log.info("PUT request received to approve school with id: {}", id);

        SchoolResponseDto updatedSchool = schoolService.approveSchool(id);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "School approved successfully");
        response.put("data", updatedSchool);

        log.info("School approved successfully: {}", id);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/deny")
    public ResponseEntity<Map<String, Object>> denySchool(@PathVariable String id) {
        log.info("PUT request received to deny school with id: {}", id);

        SchoolResponseDto updatedSchool = schoolService.denySchool(id);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "School denied successfully");
        response.put("data", updatedSchool);

        log.info("School denied successfully: {}", id);
        return ResponseEntity.ok(response);
    }

    // ✅ NEW: Approve by registration number
    @PutMapping("/by-reg-number/{schoolRegNumber}/approve")
    public ResponseEntity<Map<String, Object>> approveSchoolByRegNumber(
            @PathVariable String schoolRegNumber) {
        log.info("PUT request received to approve school with reg number: {}", schoolRegNumber);

        SchoolResponseDto updatedSchool = schoolService.approveSchoolByRegNumber(schoolRegNumber);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "School approved successfully");
        response.put("data", updatedSchool);

        log.info("School approved successfully: {}", schoolRegNumber);
        return ResponseEntity.ok(response);
    }

    // ✅ NEW: Deny by registration number
    @PutMapping("/by-reg-number/{schoolRegNumber}/deny")
    public ResponseEntity<Map<String, Object>> denySchoolByRegNumber(
            @PathVariable String schoolRegNumber) {
        log.info("PUT request received to deny school with reg number: {}", schoolRegNumber);

        SchoolResponseDto updatedSchool = schoolService.denySchoolByRegNumber(schoolRegNumber);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "School denied successfully");
        response.put("data", updatedSchool);

        log.info("School denied successfully: {}", schoolRegNumber);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Map<String, Object>> updateSchoolStatus(
            @PathVariable String id,
            @RequestBody Map<String, Object> requestBody) {

        Boolean activeStatus = (Boolean) requestBody.get("schoolActivestatus");
        log.info("PUT request received to update school status: id={}, status={}", id, activeStatus);

        SchoolResponseDto updatedSchool = schoolService.updateSchoolStatus(id, activeStatus);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "School status updated successfully");
        response.put("data", updatedSchool);

        return ResponseEntity.ok(response);
    }
}
