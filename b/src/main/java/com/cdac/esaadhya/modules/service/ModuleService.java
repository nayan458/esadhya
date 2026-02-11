package com.cdac.esaadhya.modules.service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

import org.bson.types.ObjectId;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.modules.dto.ModuleAccessInfo;
import com.cdac.esaadhya.modules.model.Module;
import com.cdac.esaadhya.modules.model.ModuleCategory;
import com.cdac.esaadhya.modules.model.SchoolModuleAccess;
import com.cdac.esaadhya.modules.model.SchoolModuleRequest;
import com.cdac.esaadhya.modules.repository.ModuleCategoryRepository;
import com.cdac.esaadhya.modules.repository.ModuleRepository;
import com.cdac.esaadhya.modules.repository.SchoolModuleAccessRepository;
import com.cdac.esaadhya.modules.repository.SchoolModuleRequestRepository;
import com.cdac.esaadhya.school_registration.model.SchoolRegistration;
import com.cdac.esaadhya.school_registration.repository.SchoolRegistrationRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ModuleService {

	private final ModuleRepository moduleRepository;
	private final ModuleCategoryRepository categoryRepository;
	private final SchoolModuleAccessRepository accessRepository;
	private final SchoolModuleRequestRepository requestRepository;

	private final SchoolRegistrationRepository schoolRegistrationRepository;

	// Get all modules grouped by category
	public Map<String, List<Module>> getAllModulesGrouped() {
		List<Module> modules = moduleRepository.findByIsActiveTrueOrderByDisplayOrder();
		return modules.stream().collect(Collectors.groupingBy(Module::getCategoryCode));
	}

	// Get all categories
	public List<ModuleCategory> getAllCategories() {
		return categoryRepository.findByIsActiveTrueOrderByCategoryName();
	}

	public Map<String, List<ModuleAccessInfo>> getSchoolModulesBySchoolId(String schoolId) {

		List<Module> allModules = moduleRepository.findByIsActiveTrueOrderByDisplayOrder();

		// Convert String to ObjectId
		ObjectId schoolObjectId = new ObjectId(schoolId);

		System.out.println("Querying with schoolId: " + schoolId);

		List<SchoolModuleAccess> schoolAccess = accessRepository.findBySchoolIdAndIsActiveTrue(schoolObjectId);

		// Use ObjectId for pending requests query
		List<SchoolModuleRequest> pendingRequests = requestRepository.findBySchoolIdAndIsActiveTrue(schoolObjectId);

		// ADD DEBUG to verify pending requests
		System.out.println("Found " + pendingRequests.size() + " pending requests");
		for (SchoolModuleRequest req : pendingRequests) {
			System.out.println("  - Request: " + req.getModuleCode() + ", Status: " + req.getStatus() + ", SchoolId: "
					+ req.getSchoolId());
		}

		Set<String> accessibleModules = schoolAccess.stream().map(SchoolModuleAccess::getModuleCode)
				.collect(Collectors.toSet());

		Set<String> pendingModules = pendingRequests.stream().filter(req -> "PENDING".equals(req.getStatus()))
				.map(SchoolModuleRequest::getModuleCode).collect(Collectors.toSet());

		return allModules.stream()
				// Filter out ADMIN MODULES
				.filter(module -> !"ADMIN_MODULES".equals(module.getCategoryCode())).map(module -> {
					boolean hasAccess = accessibleModules.contains(module.getModuleCode());
					String status;

					if (hasAccess) {
						status = "AVAILABLE";
					} else if (pendingModules.contains(module.getModuleCode())) {
						status = "PENDING"; // This should now work
					} else {
						status = "NOT_REQUESTED";
					}

					ModuleAccessInfo info = new ModuleAccessInfo(module, hasAccess);
					info.setAccessStatus(status);
					return info;
				}).collect(Collectors.groupingBy(info -> info.getModule().getCategoryCode()));
	}

	// NEW METHOD: Get all requests with school name
	public List<Map<String, Object>> getAllRequestsWithSchoolName(String status) {
		List<SchoolModuleRequest> requests;

		if ("ALL".equals(status)) {
			requests = requestRepository.findByIsActiveTrueOrderByRequestedDateDesc();
		} else {
			requests = requestRepository.findByStatusAndIsActiveTrueOrderByRequestedDateDesc(status);
		}

		return requests.stream().map(request -> {
			Map<String, Object> requestData = new HashMap<>();
			requestData.put("id", request.getId());
			requestData.put("schoolRegNumber", request.getSchoolRegNumber());
			requestData.put("schoolId", request.getSchoolId());
			requestData.put("moduleCode", request.getModuleCode());
			requestData.put("requestType", request.getRequestType());
			requestData.put("requestedBy", request.getRequestedBy());
			requestData.put("requestedDate", request.getRequestedDate());
			requestData.put("status", request.getStatus());
			requestData.put("reviewedBy", request.getReviewedBy());
			requestData.put("reviewedDate", request.getReviewedDate());
			requestData.put("approvalReason", request.getApprovalReason());
			requestData.put("denialReason", request.getDenialReason());
			requestData.put("isActive", request.getIsActive());
			requestData.put("createdDate", request.getCreatedDate());
			requestData.put("updatedDate", request.getUpdatedDate());

			// Fetch and add school name
			try {
				Optional<SchoolRegistration> schoolOpt = schoolRegistrationRepository
						.findBySchoolRegNumber(request.getSchoolRegNumber());
				if (schoolOpt.isPresent()) {
					requestData.put("schoolName", schoolOpt.get().getSchoolName());
				} else {
					requestData.put("schoolName", "N/A");
				}
			} catch (Exception e) {
				requestData.put("schoolName", "N/A");
			}

			return requestData;
		}).collect(Collectors.toList());
	}

	// Get modules by School ObjectId
//	public Map<String, List<ModuleAccessInfo>> getSchoolModulesBySchoolId(String schoolId) {
//
//		List<Module> allModules = moduleRepository.findByIsActiveTrueOrderByDisplayOrder();
//
//		// Convert String to ObjectId
//		ObjectId schoolObjectId = new ObjectId(schoolId);
//
//		// Convert String to ObjectId if needed, or query by string directly
//		// Try this debug line first:
//		System.out.println("Querying with schoolId: " + schoolId);
//
//		List<SchoolModuleAccess> schoolAccess = accessRepository.findBySchoolIdAndIsActiveTrue(schoolObjectId);
//
//		// ADD THESE DEBUG LINES:
//		System.out.println("Found " + schoolAccess.size() + " access records");
//		for (SchoolModuleAccess access : schoolAccess) {
//			System.out.println("  - Module: " + access.getModuleCode() + ", SchoolId: " + access.getSchoolId()
//					+ ", Active: " + access.getIsActive());
//		}
//
//		List<SchoolModuleRequest> pendingRequests = requestRepository.findBySchoolIdAndIsActiveTrue(schoolId);
//
//		Set<String> accessibleModules = schoolAccess.stream().map(SchoolModuleAccess::getModuleCode)
//				.collect(Collectors.toSet());
//
//		Set<String> pendingModules = pendingRequests.stream().filter(req -> "PENDING".equals(req.getStatus()))
//				.map(SchoolModuleRequest::getModuleCode).collect(Collectors.toSet());
//
//		return allModules.stream()
//				// Filter out ADMIN MODULES
//				.filter(module -> !"ADMIN_MODULES".equals(module.getCategoryCode())).map(module -> {
//					boolean hasAccess = accessibleModules.contains(module.getModuleCode());
//					String status;
//
//					if (hasAccess) {
//						status = "AVAILABLE";
//					} else if (pendingModules.contains(module.getModuleCode())) {
//						status = "PENDING";
//					} else {
//						status = "NOT_REQUESTED";
//					}
//
//					ModuleAccessInfo info = new ModuleAccessInfo(module, hasAccess);
//					info.setAccessStatus(status);
//					return info;
//				}).collect(Collectors.groupingBy(info -> info.getModule().getCategoryCode()));
//	}

	// Get modules available for a school
//	public Map<String, List<ModuleAccessInfo>> getSchoolModules(String schoolRegNumber) {
//		List<Module> allModules = moduleRepository.findByIsActiveTrueOrderByDisplayOrder();
//		List<SchoolModuleAccess> schoolAccess = accessRepository.findBySchoolRegNumberAndIsActiveTrue(schoolRegNumber);
//		List<SchoolModuleRequest> pendingRequests = requestRepository
//				.findBySchoolRegNumberAndIsActiveTrue(schoolRegNumber);
//
//		Set<String> accessibleModules = schoolAccess.stream().map(SchoolModuleAccess::getModuleCode)
//				.collect(Collectors.toSet());
//
//		Set<String> pendingModules = pendingRequests.stream().filter(req -> "PENDING".equals(req.getStatus()))
//				.map(SchoolModuleRequest::getModuleCode).collect(Collectors.toSet());
//
//		return allModules.stream().map(module -> {
//			boolean hasAccess = accessibleModules.contains(module.getModuleCode());
//			boolean isAdminModule = "ADMIN_MODULES".equals(module.getCategoryCode());
//			String status;
//
//			if (isAdminModule) {
//				status = "MANDATORY"; // Admin modules are always mandatory
//			} else if (hasAccess) {
//				status = "AVAILABLE";
//			} else if (pendingModules.contains(module.getModuleCode())) {
//				status = "PENDING";
//			} else {
//				status = "NOT_REQUESTED";
//			}
//
//			ModuleAccessInfo info = new ModuleAccessInfo(module, hasAccess || isAdminModule);
//			info.setAccessStatus(status);
//			return info;
//		}).collect(Collectors.groupingBy(info -> info.getModule().getCategoryCode()));
//	}

	public Map<String, List<ModuleAccessInfo>> getSchoolModules(String schoolRegNumber) {
		List<Module> allModules = moduleRepository.findByIsActiveTrueOrderByDisplayOrder();
		List<SchoolModuleAccess> schoolAccess = accessRepository.findBySchoolRegNumberAndIsActiveTrue(schoolRegNumber);
		List<SchoolModuleRequest> pendingRequests = requestRepository
				.findBySchoolRegNumberAndIsActiveTrue(schoolRegNumber);

		Set<String> accessibleModules = schoolAccess.stream().map(SchoolModuleAccess::getModuleCode)
				.collect(Collectors.toSet());

		Set<String> pendingModules = pendingRequests.stream().filter(req -> "PENDING".equals(req.getStatus()))
				.map(SchoolModuleRequest::getModuleCode).collect(Collectors.toSet());

		return allModules.stream()
				// ⬇️ FILTER OUT ADMIN MODULES
				.filter(module -> !"ADMIN_MODULES".equals(module.getCategoryCode())).map(module -> {
					boolean hasAccess = accessibleModules.contains(module.getModuleCode());
					String status;

					if (hasAccess) {
						status = "AVAILABLE";
					} else if (pendingModules.contains(module.getModuleCode())) {
						status = "PENDING";
					} else {
						status = "NOT_REQUESTED";
					}

					ModuleAccessInfo info = new ModuleAccessInfo(module, hasAccess);
					info.setAccessStatus(status);
					return info;
				}).collect(Collectors.groupingBy(info -> info.getModule().getCategoryCode()));
	}

	// Request access to paid module
//	public SchoolModuleRequest requestModuleAccess(String schoolRegNumber, String moduleCode, String requestedBy) {
//		Module module = moduleRepository.findByModuleCodeAndIsActiveTrue(moduleCode)
//				.orElseThrow(() -> new RuntimeException("Module not found"));
//
//		if (!module.getIsPaid()) {
//			throw new RuntimeException("This module is free and automatically available");
//		}
//
//		// Check if request already exists
//		Optional<SchoolModuleRequest> existingRequest = requestRepository
//				.findBySchoolRegNumberAndModuleCodeAndStatus(schoolRegNumber, moduleCode, "PENDING");
//
//		if (existingRequest.isPresent()) {
//			throw new RuntimeException("Request already pending for this module");
//		}
//
//		// Check if already has access
//		Optional<SchoolModuleAccess> existingAccess = accessRepository
//				.findBySchoolRegNumberAndModuleCodeAndIsActiveTrue(schoolRegNumber, moduleCode);
//
//		if (existingAccess.isPresent()) {
//			throw new RuntimeException("School already has access to this module");
//		}
//
//		SchoolModuleRequest request = new SchoolModuleRequest();
//		request.setSchoolRegNumber(schoolRegNumber);
//		request.setModuleCode(moduleCode);
//		request.setRequestType("PAID_MODULE_ACCESS");
//		request.setRequestedBy(requestedBy);
//		request.setRequestedDate(LocalDateTime.now());
//		request.setStatus("PENDING");
//		request.setIsActive(true);
//		request.setCreatedDate(LocalDateTime.now());
//		request.setUpdatedDate(LocalDateTime.now());
//
//		return requestRepository.save(request);
//	}

	// Request access to paid module
	public SchoolModuleRequest requestModuleAccess(String schoolId, String moduleCode, String requestedBy) {
		Module module = moduleRepository.findByModuleCodeAndIsActiveTrue(moduleCode)
				.orElseThrow(() -> new RuntimeException("Module not found"));

		if (!module.getIsPaid()) {
			throw new RuntimeException("This module is free and automatically available");
		}

		// Convert schoolId to ObjectId and get schoolRegNumber
		ObjectId schoolObjectId = new ObjectId(schoolId);
		SchoolRegistration school = schoolRegistrationRepository.findById(schoolId)
				.orElseThrow(() -> new RuntimeException("School not found"));
		String schoolRegNumber = school.getSchoolRegNumber();

		// Check if request already exists (using schoolRegNumber for DB query)
		Optional<SchoolModuleRequest> existingRequest = requestRepository
				.findBySchoolRegNumberAndModuleCodeAndStatus(schoolRegNumber, moduleCode, "PENDING");

		if (existingRequest.isPresent()) {
			throw new RuntimeException("Request already pending for this module");
		}

		// Check if already has access
		Optional<SchoolModuleAccess> existingAccess = accessRepository
				.findBySchoolRegNumberAndModuleCodeAndIsActiveTrue(schoolRegNumber, moduleCode);

		if (existingAccess.isPresent()) {
			throw new RuntimeException("School already has access to this module");
		}

		// Create request with both schoolId and schoolRegNumber
		SchoolModuleRequest request = new SchoolModuleRequest();
		request.setSchoolRegNumber(schoolRegNumber);
		request.setSchoolId(schoolObjectId);
		request.setModuleCode(moduleCode);
		request.setRequestType("PAID_MODULE_ACCESS");
		request.setRequestedBy(requestedBy);
		request.setRequestedDate(LocalDateTime.now());
		request.setStatus("PENDING");
		request.setIsActive(true);
		request.setCreatedDate(LocalDateTime.now());
		request.setUpdatedDate(LocalDateTime.now());

		return requestRepository.save(request);
	}

	// Approve module request (Super Admin)
//	public SchoolModuleAccess approveModuleRequest(String requestId, String approvedBy, String reason) {
//		SchoolModuleRequest request = requestRepository.findById(requestId)
//				.orElseThrow(() -> new RuntimeException("Request not found"));
//
//		if (!"PENDING".equals(request.getStatus())) {
//			throw new RuntimeException("Request is not in pending state");
//		}
//
//		// Update request status
//		request.setStatus("APPROVED");
//		request.setReviewedBy(approvedBy);
//		request.setReviewedDate(LocalDateTime.now());
//		request.setApprovalReason(reason);
//		request.setUpdatedDate(LocalDateTime.now());
//		requestRepository.save(request);
//
//		// Create access record
//		SchoolModuleAccess access = new SchoolModuleAccess();
//		access.setSchoolRegNumber(request.getSchoolRegNumber());
//		access.setModuleCode(request.getModuleCode());
//		access.setAccessType("PAID");
//		access.setGrantedBy(approvedBy);
//		access.setGrantedDate(LocalDateTime.now());
//		access.setIsActive(true);
//		access.setCreatedDate(LocalDateTime.now());
//		access.setUpdatedDate(LocalDateTime.now());
//
//		return accessRepository.save(access);
//	}
	public SchoolModuleAccess approveModuleRequest(String requestId, String approvedBy, String reason) {
		SchoolModuleRequest request = requestRepository.findById(requestId)
				.orElseThrow(() -> new RuntimeException("Request not found"));

		if (!"PENDING".equals(request.getStatus())) {
			throw new RuntimeException("Request is not in pending state");
		}

		// Update request status
		request.setStatus("APPROVED");
		request.setReviewedBy(approvedBy);
		request.setReviewedDate(LocalDateTime.now());
		request.setApprovalReason(reason);
		request.setUpdatedDate(LocalDateTime.now());
		requestRepository.save(request);

		// Get schoolId
		ObjectId schoolId = getSchoolIdFromRegNumber(request.getSchoolRegNumber());

		// Create access record
		SchoolModuleAccess access = new SchoolModuleAccess();
		access.setSchoolRegNumber(request.getSchoolRegNumber());
		access.setSchoolId(schoolId); // ✅ ADD THIS
		access.setModuleCode(request.getModuleCode());
		access.setAccessType("PAID");
		access.setGrantedBy(approvedBy);
		access.setGrantedDate(LocalDateTime.now());
		access.setIsActive(true);
		access.setCreatedDate(LocalDateTime.now());
		access.setUpdatedDate(LocalDateTime.now());

		return accessRepository.save(access);
	}

	// Deny module request (Super Admin)
	public SchoolModuleRequest denyModuleRequest(String requestId, String deniedBy, String reason) {
		SchoolModuleRequest request = requestRepository.findById(requestId)
				.orElseThrow(() -> new RuntimeException("Request not found"));

		if (!"PENDING".equals(request.getStatus())) {
			throw new RuntimeException("Request is not in pending state");
		}

		// Update request status
		request.setStatus("DENIED");
		request.setReviewedBy(deniedBy);
		request.setReviewedDate(LocalDateTime.now());
		request.setDenialReason(reason);
		request.setUpdatedDate(LocalDateTime.now());

		return requestRepository.save(request);
	}

	// Grant free modules automatically when school registers
//	public void grantFreeModules(String schoolRegNumber) {
//		List<Module> freeModules = moduleRepository.findByIsPaidFalseAndIsActiveTrue();
//
//		List<SchoolModuleAccess> accessRecords = freeModules.stream().map(module -> {
//			SchoolModuleAccess access = new SchoolModuleAccess();
//			access.setSchoolRegNumber(schoolRegNumber);
//			access.setModuleCode(module.getModuleCode());
//			access.setAccessType("FREE");
//			access.setGrantedBy("SYSTEM");
//			access.setGrantedDate(LocalDateTime.now());
//			access.setIsActive(true);
//			access.setCreatedDate(LocalDateTime.now());
//			access.setUpdatedDate(LocalDateTime.now());
//			return access;
//		}).collect(Collectors.toList());
//
//		accessRepository.saveAll(accessRecords);
//	}

	public void grantFreeModules(String schoolRegNumber) {
		List<Module> freeModules = moduleRepository.findByIsPaidFalseAndIsActiveTrue();
		ObjectId schoolId = getSchoolIdFromRegNumber(schoolRegNumber);

		List<SchoolModuleAccess> accessRecords = freeModules.stream().map(module -> {
			SchoolModuleAccess access = new SchoolModuleAccess();
			access.setSchoolRegNumber(schoolRegNumber);
			access.setSchoolId(schoolId);
			access.setModuleCode(module.getModuleCode());
			access.setAccessType("FREE");
			access.setGrantedBy("SYSTEM");
			access.setGrantedDate(LocalDateTime.now());
			access.setIsActive(true);
			access.setCreatedDate(LocalDateTime.now());
			access.setUpdatedDate(LocalDateTime.now());
			return access;
		}).collect(Collectors.toList());

		accessRepository.saveAll(accessRecords);
	}

	// Get pending requests for super admin
	public List<SchoolModuleRequest> getPendingRequests() {
		return requestRepository.findByStatusAndIsActiveTrue("PENDING");
	}

//	public void assignFreeModules(String schoolRegNumber, List<String> moduleCodes) {
//		List<Module> freeModules = moduleRepository.findByIsPaidFalseAndIsActiveTrue();
//		List<Module> adminModules = moduleRepository.findByCategoryCodeAndIsActiveTrue("ADMIN_MODULES");
//
//		// Get admin module codes
//		Set<String> adminModuleCodes = adminModules.stream().map(Module::getModuleCode).collect(Collectors.toSet());
//
//		// Ensure all admin modules are included (force add)
//		Set<String> finalModuleCodes = new HashSet<>(moduleCodes);
//		finalModuleCodes.addAll(adminModuleCodes);
//
//		List<String> allFreeCodes = freeModules.stream().map(Module::getModuleCode).collect(Collectors.toList());
//
//		// Grant selected + mandatory admin modules
//		for (String code : finalModuleCodes) {
//			Optional<SchoolModuleAccess> accessOpt = accessRepository
//					.findBySchoolRegNumberAndModuleCode(schoolRegNumber, code);
//			if (accessOpt.isPresent()) {
//				SchoolModuleAccess access = accessOpt.get();
//				if (!Boolean.TRUE.equals(access.getIsActive())) {
//					access.setIsActive(true);
//					access.setUpdatedDate(LocalDateTime.now());
//					accessRepository.save(access);
//				}
//			} else {
//				SchoolModuleAccess access = new SchoolModuleAccess();
//				access.setSchoolRegNumber(schoolRegNumber);
//				access.setModuleCode(code);
//				access.setAccessType(adminModuleCodes.contains(code) ? "ADMIN" : "FREE");
//				access.setGrantedBy("SYSTEM");
//				access.setGrantedDate(LocalDateTime.now());
//				access.setIsActive(true);
//				access.setCreatedDate(LocalDateTime.now());
//				access.setUpdatedDate(LocalDateTime.now());
//				accessRepository.save(access);
//			}
//		}
//
//		// Revoke non-selected non-admin modules
//		for (String code : allFreeCodes) {
//			if (!finalModuleCodes.contains(code) && !adminModuleCodes.contains(code)) {
//				Optional<SchoolModuleAccess> accessOpt = accessRepository
//						.findBySchoolRegNumberAndModuleCode(schoolRegNumber, code);
//				accessOpt.ifPresent(access -> {
//					if (Boolean.TRUE.equals(access.getIsActive())) {
//						access.setIsActive(false);
//						access.setUpdatedDate(LocalDateTime.now());
//						accessRepository.save(access);
//					}
//				});
//			}
//		}
//	}

	// ADD THIS HELPER METHOD
	private ObjectId getSchoolIdFromRegNumber(String schoolRegNumber) {
		SchoolRegistration school = schoolRegistrationRepository.findBySchoolRegNumber(schoolRegNumber)
				.orElseThrow(() -> new RuntimeException("School not found with reg number: " + schoolRegNumber));

		// Convert String ID to ObjectId
		return new ObjectId(school.getId());
	}

//	public void assignFreeModules(String schoolRegNumber, List<String> moduleCodes) {
//		
//		List<Module> freeModules = moduleRepository.findByIsPaidFalseAndIsActiveTrue();
//		List<Module> adminModules = moduleRepository.findByCategoryCodeAndIsActiveTrue("ADMIN_MODULES");
//
//		// Get admin module codes
//		Set<String> adminModuleCodes = adminModules.stream().map(Module::getModuleCode).collect(Collectors.toSet());
//
//		// Ensure all admin modules are included (force add)
//		Set<String> finalModuleCodes = new HashSet<>(moduleCodes);
//		finalModuleCodes.addAll(adminModuleCodes);
//
//		List<String> allFreeCodes = freeModules.stream().map(Module::getModuleCode).collect(Collectors.toList());
//
//		// ✅ ADD THIS: Convert schoolRegNumber to schoolId ObjectId
//		// You need to fetch the school document to get its ObjectId
//		ObjectId schoolId = getSchoolIdFromRegNumber(schoolRegNumber);
//
//		// Grant selected + mandatory admin modules
//		for (String code : finalModuleCodes) {
//			Optional<SchoolModuleAccess> accessOpt = accessRepository
//					.findBySchoolRegNumberAndModuleCode(schoolRegNumber, code);
//			if (accessOpt.isPresent()) {
//				SchoolModuleAccess access = accessOpt.get();
//				if (!Boolean.TRUE.equals(access.getIsActive())) {
//					access.setIsActive(true);
//					access.setSchoolId(schoolId); // ✅ ADD THIS
//					access.setUpdatedDate(LocalDateTime.now());
//					accessRepository.save(access);
//				}
//			} else {
//				SchoolModuleAccess access = new SchoolModuleAccess();
//				access.setSchoolRegNumber(schoolRegNumber);
//				access.setSchoolId(schoolId); // ✅ ADD THIS
//				access.setModuleCode(code);
//				access.setAccessType(adminModuleCodes.contains(code) ? "ADMIN" : "FREE");
//				access.setGrantedBy("SYSTEM");
//				access.setGrantedDate(LocalDateTime.now());
//				access.setIsActive(true);
//				access.setCreatedDate(LocalDateTime.now());
//				access.setUpdatedDate(LocalDateTime.now());
//				accessRepository.save(access);
//			}
//		}
//
//		// Revoke non-selected non-admin modules
//		for (String code : allFreeCodes) {
//			if (!finalModuleCodes.contains(code) && !adminModuleCodes.contains(code)) {
//				Optional<SchoolModuleAccess> accessOpt = accessRepository
//						.findBySchoolRegNumberAndModuleCode(schoolRegNumber, code);
//				accessOpt.ifPresent(access -> {
//					if (Boolean.TRUE.equals(access.getIsActive())) {
//						access.setIsActive(false);
//						access.setUpdatedDate(LocalDateTime.now());
//						accessRepository.save(access);
//					}
//				});
//			}
//		}
//	}

//	public void assignFreeModules(String schoolRegNumber, List<String> moduleCodes) {
//
//		List<Module> freeModules = moduleRepository.findByIsPaidFalseAndIsActiveTrue();
//		List<Module> adminModules = moduleRepository.findByCategoryCodeAndIsActiveTrue("ADMIN_MODULES");
//
//		Set<String> adminModuleCodes = adminModules.stream().map(Module::getModuleCode).collect(Collectors.toSet());
//
//		Set<String> finalModuleCodes = new HashSet<>(moduleCodes);
//		finalModuleCodes.addAll(adminModuleCodes);
//
//		List<String> allFreeCodes = freeModules.stream().map(Module::getModuleCode).collect(Collectors.toList());
//
//		ObjectId schoolId = getSchoolIdFromRegNumber(schoolRegNumber);
//
//		// Grant selected + mandatory admin modules
//		for (String code : finalModuleCodes) {
//			Optional<SchoolModuleAccess> accessOpt = accessRepository
//					.findBySchoolRegNumberAndModuleCode(schoolRegNumber, code);
//
//			if (accessOpt.isPresent()) {
//				SchoolModuleAccess access = accessOpt.get();
//
//				// ✅ FIX: Always ensure schoolId is set and record is active
//				boolean needsUpdate = false;
//
//				if (!Boolean.TRUE.equals(access.getIsActive())) {
//					access.setIsActive(true);
//					needsUpdate = true;
//				}
//
//				// ✅ Set schoolId if missing or different
//				if (access.getSchoolId() == null || !access.getSchoolId().equals(schoolId)) {
//					access.setSchoolId(schoolId);
//					needsUpdate = true;
//				}
//
//				if (needsUpdate) {
//					access.setUpdatedDate(LocalDateTime.now());
//					accessRepository.save(access);
//				}
//
//			} else {
//				// Create new access record
//				SchoolModuleAccess access = new SchoolModuleAccess();
//				access.setSchoolRegNumber(schoolRegNumber);
//				access.setSchoolId(schoolId);
//				access.setModuleCode(code);
//				access.setAccessType(adminModuleCodes.contains(code) ? "ADMIN" : "FREE");
//				access.setGrantedBy("SYSTEM");
//				access.setGrantedDate(LocalDateTime.now());
//				access.setIsActive(true);
//				access.setCreatedDate(LocalDateTime.now());
//				access.setUpdatedDate(LocalDateTime.now());
//				accessRepository.save(access);
//			}
//		}
//
//		// Revoke non-selected non-admin modules
//		for (String code : allFreeCodes) {
//			if (!finalModuleCodes.contains(code) && !adminModuleCodes.contains(code)) {
//				Optional<SchoolModuleAccess> accessOpt = accessRepository
//						.findBySchoolRegNumberAndModuleCode(schoolRegNumber, code);
//				accessOpt.ifPresent(access -> {
//					if (Boolean.TRUE.equals(access.getIsActive())) {
//						access.setIsActive(false);
//						access.setUpdatedDate(LocalDateTime.now());
//						accessRepository.save(access);
//					}
//				});
//			}
//		}
//	}

	public void assignFreeModules(String schoolId, List<String> moduleCodes) {
		List<Module> freeModules = moduleRepository.findByIsPaidFalseAndIsActiveTrue();
		List<Module> adminModules = moduleRepository.findByCategoryCodeAndIsActiveTrue("ADMIN_MODULES");

		Set<String> adminModuleCodes = adminModules.stream().map(Module::getModuleCode).collect(Collectors.toSet());

		Set<String> finalModuleCodes = new HashSet<>(moduleCodes);
		finalModuleCodes.addAll(adminModuleCodes);

		List<String> allFreeCodes = freeModules.stream().map(Module::getModuleCode).collect(Collectors.toList());

		// ✅ Convert schoolId to ObjectId and get schoolRegNumber
		ObjectId schoolObjectId = new ObjectId(schoolId);
		SchoolRegistration school = schoolRegistrationRepository.findById(schoolId)
				.orElseThrow(() -> new RuntimeException("School not found"));
		String schoolRegNumber = school.getSchoolRegNumber();

		// Grant selected + mandatory admin modules
		for (String code : finalModuleCodes) {
			Optional<SchoolModuleAccess> accessOpt = accessRepository
					.findBySchoolRegNumberAndModuleCode(schoolRegNumber, code);

			if (accessOpt.isPresent()) {
				SchoolModuleAccess access = accessOpt.get();
				boolean needsUpdate = false;

				if (!Boolean.TRUE.equals(access.getIsActive())) {
					access.setIsActive(true);
					needsUpdate = true;
				}

				// Set schoolId if missing or different
				if (access.getSchoolId() == null || !access.getSchoolId().equals(schoolObjectId)) {
					access.setSchoolId(schoolObjectId);
					needsUpdate = true;
				}

				if (needsUpdate) {
					access.setUpdatedDate(LocalDateTime.now());
					accessRepository.save(access);
				}
			} else {
				// Create new access record
				SchoolModuleAccess access = new SchoolModuleAccess();
				access.setSchoolRegNumber(schoolRegNumber);
				access.setSchoolId(schoolObjectId);
				access.setModuleCode(code);
				access.setAccessType(adminModuleCodes.contains(code) ? "ADMIN" : "FREE");
				access.setGrantedBy("SYSTEM");
				access.setGrantedDate(LocalDateTime.now());
				access.setIsActive(true);
				access.setCreatedDate(LocalDateTime.now());
				access.setUpdatedDate(LocalDateTime.now());
				accessRepository.save(access);
			}
		}

		// Revoke non-selected non-admin modules
		for (String code : allFreeCodes) {
			if (!finalModuleCodes.contains(code) && !adminModuleCodes.contains(code)) {
				Optional<SchoolModuleAccess> accessOpt = accessRepository
						.findBySchoolRegNumberAndModuleCode(schoolRegNumber, code);
				accessOpt.ifPresent(access -> {
					if (Boolean.TRUE.equals(access.getIsActive())) {
						access.setIsActive(false);
						access.setUpdatedDate(LocalDateTime.now());
						accessRepository.save(access);
					}
				});
			}
		}
	}

	// Auto-grant admin modules during school registration
//	public void grantAdminModules(String schoolRegNumber) {
//		List<Module> adminModules = moduleRepository.findByCategoryCodeAndIsActiveTrue("ADMIN_MODULES");
//
//		List<SchoolModuleAccess> accessRecords = adminModules.stream().map(module -> {
//			SchoolModuleAccess access = new SchoolModuleAccess();
//			access.setSchoolRegNumber(schoolRegNumber);
//			access.setModuleCode(module.getModuleCode());
//			access.setAccessType("ADMIN"); // New type for mandatory admin modules
//			access.setGrantedBy("SYSTEM");
//			access.setGrantedDate(LocalDateTime.now());
//			access.setIsActive(true);
//			access.setCreatedDate(LocalDateTime.now());
//			access.setUpdatedDate(LocalDateTime.now());
//			return access;
//		}).collect(Collectors.toList());
//
//		accessRepository.saveAll(accessRecords);
//	}
	public void grantAdminModules(String schoolRegNumber) {
		List<Module> adminModules = moduleRepository.findByCategoryCodeAndIsActiveTrue("ADMIN_MODULES");
		ObjectId schoolId = getSchoolIdFromRegNumber(schoolRegNumber);

		List<SchoolModuleAccess> accessRecords = adminModules.stream().map(module -> {
			SchoolModuleAccess access = new SchoolModuleAccess();
			access.setSchoolRegNumber(schoolRegNumber);
			access.setSchoolId(schoolId);
			access.setModuleCode(module.getModuleCode());
			access.setAccessType("ADMIN");
			access.setGrantedBy("SYSTEM");
			access.setGrantedDate(LocalDateTime.now());
			access.setIsActive(true);
			access.setCreatedDate(LocalDateTime.now());
			access.setUpdatedDate(LocalDateTime.now());
			return access;
		}).collect(Collectors.toList());

		accessRepository.saveAll(accessRecords);
	}

}
