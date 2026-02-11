package com.cdac.esaadhya.glad.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.child_registration.repository.ChildRegistrationRepository;
import com.cdac.esaadhya.glad.dto.ChildRegistrationDTO;
import com.cdac.esaadhya.glad.exception.ResourceNotFoundException;
import com.cdac.esaadhya.glad.model.ChildRegistration;
import com.cdac.esaadhya.glad.repository.ChildRegistrationRepositoryGlad;

@Service
public class ChildRegistrationService {

	@Autowired
	private ChildRegistrationRepositoryGlad childRegistrationRepository;

	public List<ChildRegistrationDTO> getAllChildRegistrations() {
		List<ChildRegistration> children = childRegistrationRepository.findAll();
		return children.stream().map(this::convertToDTO).collect(Collectors.toList());
	}

	public ChildRegistrationDTO getChildById(String id) {
		ChildRegistration child = childRegistrationRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Child not found with ID: " + id));
		return convertToDTO(child);
	}

	public List<ChildRegistrationDTO> getChildrenByParentId(String parentId) {
		List<ChildRegistration> children = childRegistrationRepository.findByParentId(parentId);
		if (children.isEmpty()) {
			throw new ResourceNotFoundException("No children found for parentId: " + parentId);
		}
		return children.stream().map(this::convertToDTO).collect(Collectors.toList());
	}

	private ChildRegistrationDTO convertToDTO(ChildRegistration child) {
		ChildRegistrationDTO dto = new ChildRegistrationDTO();
		dto.setId(child.getId());
		dto.setFullname(child.getFullname());
		dto.setUsername(child.getUsername());
		dto.setGender(child.getGender());
		dto.setDateOfBirth(child.getDateOfBirth());
		dto.setRegistrationNo(child.getRegistrationNo());
		dto.setEmail(child.getEmail());
		dto.setContactNo(child.getContactNo());
		dto.setHouseNo(child.getHouseNo());
		dto.setStreet(child.getStreet());
		dto.setCountry(child.getCountry());
		dto.setState(child.getState());
		dto.setDistrict(child.getDistrict());
		dto.setBelonging(child.getBelonging());
		dto.setCityOrMandal(child.getCityOrMandal());
		dto.setAddress(child.getAddress());
		dto.setClass_s(child.getClass_s());
		dto.setAcademicYear(child.getAcademicYear());
		dto.setParentId(child.getParentId());
		return dto;
	}
}
