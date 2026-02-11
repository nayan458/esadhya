package com.cdac.esaadhya.superadmin.service.impl;

import com.cdac.esaadhya.superadmin.dto.SchoolResponseDto;
import com.cdac.esaadhya.superadmin.model.NewSchoolReg;
import com.cdac.esaadhya.superadmin.repository.SchoolRepository;
import com.cdac.esaadhya.superadmin.service.SchoolService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class SchoolServiceImpl implements SchoolService {

	private final SchoolRepository schoolRepository;

	@Override
	public List<SchoolResponseDto> getAllSchools() {
		log.info("Fetching all schools");
		List<NewSchoolReg> schools = schoolRepository.findAll();
		log.info("Found {} schools", schools.size());
		return schools.stream().map(this::convertToDto).collect(Collectors.toList());
	}

	@Override
	public Page<SchoolResponseDto> getAllSchools(Pageable pageable) {
		log.info("Fetching schools with pagination: page={}, size={}", pageable.getPageNumber(),
				pageable.getPageSize());
		Page<NewSchoolReg> schoolsPage = schoolRepository.findAll(pageable);
		log.info("Found {} schools in current page", schoolsPage.getContent().size());
		return schoolsPage.map(this::convertToDto);
	}

	@Override
	public List<SchoolResponseDto> getSchoolsByType(String schoolType) {
		log.info("Fetching schools by type: {}", schoolType);
		List<NewSchoolReg> schools = schoolRepository.findBySchoolType(schoolType);
		return schools.stream().map(this::convertToDto).collect(Collectors.toList());
	}

	@Override
	public List<SchoolResponseDto> getSchoolsByState(String state) {
		log.info("Fetching schools by state: {}", state);
		List<NewSchoolReg> schools = schoolRepository.findBySchoolState(state);
		return schools.stream().map(this::convertToDto).collect(Collectors.toList());
	}

	@Override
	public List<SchoolResponseDto> getSchoolsByDistrict(String district) {
		log.info("Fetching schools by district: {}", district);
		List<NewSchoolReg> schools = schoolRepository.findBySchoolDistrict(district);
		return schools.stream().map(this::convertToDto).collect(Collectors.toList());
	}

	@Override
	public SchoolResponseDto getSchoolById(String id) {
		log.info("Fetching school by id: {}", id);
		NewSchoolReg school = schoolRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("School not found with id: " + id));
		return convertToDto(school);
	}

	// ✅ NEW METHOD: Get school by registration number
	@Override
	public SchoolResponseDto getSchoolByRegNumber(String schoolRegNumber) {
		log.info("Fetching school by registration number: {}", schoolRegNumber);
		NewSchoolReg school = schoolRepository.findBySchoolRegNumber(schoolRegNumber).orElseThrow(
				() -> new RuntimeException("School not found with registration number: " + schoolRegNumber));
		return convertToDto(school);
	}

	@Override
	public long getTotalSchoolsCount() {
		return schoolRepository.count();
	}

	private SchoolResponseDto convertToDto(NewSchoolReg school) {
		return SchoolResponseDto.builder().id(school.getId()).adminName(school.getAdminName())
				.adminEmail(school.getAdminEmail()).adminContactNumber(school.getAdminContactNumber())

				// ✅ ADD: Map admin profile picture
				.adminProfilePic(school.getAdminProfilePicBase64() != null ? SchoolResponseDto.AdminProfilePicDto
						.builder().originalName(school.getAdminProfilePicOriginalName())
						.contentType(school.getAdminProfilePicContentType()).size(school.getAdminProfilePicSize())
						.base64Data(school.getAdminProfilePicBase64()).build() : null)

				// ✅ ADD: Map roles and dateofModification
				.roles(school.getRoles()).dateofModification(school.getDateofModification())

				.schoolName(school.getSchoolName()).schoolRegNumber(school.getSchoolRegNumber())
				.schoolType(school.getSchoolType()).schoolLandline(
						school.getSchoolLandline())
				.schoolContactNumber(
						school.getSchoolContactNumber())
				.schoolAddress(
						SchoolResponseDto.SchoolAddressDto.builder().buildingNumber(school.getSchoolBuildingNumber())
								.street(school.getSchoolStreet()).pincode(school.getSchoolPincode())
								.country(school.getSchoolCountry()).state(school.getSchoolState())
								.district(
										school.getSchoolDistrict())
								.cityOrMandal(school.getSchoolCityOrMandal()).build())
				.schoolLogo(school.getSchoolLogoBase64() != null ? SchoolResponseDto.SchoolLogoDto.builder()
						.originalName(school.getSchoolLogoOriginalName()).contentType(school.getSchoolLogoContentType())
						.size(school.getSchoolLogoSize()).base64Data(school.getSchoolLogoBase64()).build() : null)
				.schoolActivestatus(school.getSchoolActivestatus()).dateofCreation(school.getDateofCreation()).build();
	}

	@Override
	public SchoolResponseDto approveSchool(String id) {
		log.info("Approving school with id: {}", id);

		NewSchoolReg school = schoolRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("School not found with id: " + id));

		school.setSchoolActivestatus(true);

		NewSchoolReg updatedSchool = schoolRepository.save(school);
		log.info("School approved successfully: {}", id);

		return convertToDto(updatedSchool);
	}

	@Override
	public SchoolResponseDto denySchool(String id) {
		log.info("Denying school with id: {}", id);

		NewSchoolReg school = schoolRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("School not found with id: " + id));

		school.setSchoolActivestatus(false);

		NewSchoolReg updatedSchool = schoolRepository.save(school);
		log.info("School denied successfully: {}", id);

		return convertToDto(updatedSchool);
	}

	@Override
	public SchoolResponseDto updateSchoolStatus(String id, Boolean activeStatus) {
		log.info("Updating school status: id={}, status={}", id, activeStatus);

		NewSchoolReg school = schoolRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("School not found with id: " + id));

		school.setSchoolActivestatus(activeStatus);

		NewSchoolReg updatedSchool = schoolRepository.save(school);
		log.info("School status updated successfully: {}", id);

		return convertToDto(updatedSchool);
	}

	// ✅ NEW METHOD: Approve school by registration number
	@Override
	public SchoolResponseDto approveSchoolByRegNumber(String schoolRegNumber) {
		log.info("Approving school with registration number: {}", schoolRegNumber);

		NewSchoolReg school = schoolRepository.findBySchoolRegNumber(schoolRegNumber).orElseThrow(
				() -> new RuntimeException("School not found with registration number: " + schoolRegNumber));

		school.setSchoolActivestatus(true);

		NewSchoolReg updatedSchool = schoolRepository.save(school);
		log.info("School approved successfully: {}", schoolRegNumber);

		return convertToDto(updatedSchool);
	}

	// ✅ NEW METHOD: Deny school by registration number
	@Override
	public SchoolResponseDto denySchoolByRegNumber(String schoolRegNumber) {
		log.info("Denying school with registration number: {}", schoolRegNumber);

		NewSchoolReg school = schoolRepository.findBySchoolRegNumber(schoolRegNumber).orElseThrow(
				() -> new RuntimeException("School not found with registration number: " + schoolRegNumber));

		school.setSchoolActivestatus(false);

		NewSchoolReg updatedSchool = schoolRepository.save(school);
		log.info("School denied successfully: {}", schoolRegNumber);

		return convertToDto(updatedSchool);
	}
}
