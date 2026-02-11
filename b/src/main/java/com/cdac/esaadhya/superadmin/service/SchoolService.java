package com.cdac.esaadhya.superadmin.service;

import com.cdac.esaadhya.superadmin.dto.SchoolResponseDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface SchoolService {

    List<SchoolResponseDto> getAllSchools();

    Page<SchoolResponseDto> getAllSchools(Pageable pageable);

    List<SchoolResponseDto> getSchoolsByType(String schoolType);

    List<SchoolResponseDto> getSchoolsByState(String state);

    List<SchoolResponseDto> getSchoolsByDistrict(String district);

    SchoolResponseDto getSchoolById(String id);

    // ✅ NEW: Get school by registration number
    SchoolResponseDto getSchoolByRegNumber(String schoolRegNumber);

    long getTotalSchoolsCount();

    SchoolResponseDto approveSchool(String id);

    SchoolResponseDto denySchool(String id);

    SchoolResponseDto updateSchoolStatus(String id, Boolean activeStatus);

    // ✅ NEW: Approve/Deny by registration number
    SchoolResponseDto approveSchoolByRegNumber(String schoolRegNumber);

    SchoolResponseDto denySchoolByRegNumber(String schoolRegNumber);
}
