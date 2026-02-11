package com.cdac.esaadhya.modules.controller;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.modules.dto.AssignFreeModulesDTO;
import com.cdac.esaadhya.modules.dto.ModuleAccessInfo;
import com.cdac.esaadhya.modules.dto.ModuleApprovalDTO;
import com.cdac.esaadhya.modules.dto.ModuleRequestDTO;
import com.cdac.esaadhya.modules.model.Module;
import com.cdac.esaadhya.modules.model.ModuleCategory;
import com.cdac.esaadhya.modules.model.SchoolModuleAccess;
import com.cdac.esaadhya.modules.model.SchoolModuleRequest;
import com.cdac.esaadhya.modules.repository.SchoolModuleAccessRepository;
import com.cdac.esaadhya.modules.repository.SchoolModuleRequestRepository;
import com.cdac.esaadhya.modules.service.ModuleService;

import lombok.RequiredArgsConstructor;

@CrossOrigin
@RestController
@RequestMapping("/api/modules")
@RequiredArgsConstructor
public class ModuleController {

	private final ModuleService moduleService;
	// ADD THESE REPOSITORY INJECTIONS
	private final SchoolModuleRequestRepository requestRepository;
	private final SchoolModuleAccessRepository accessRepository;

	@GetMapping("/all")
	public ResponseEntity<Map<String, Object>> getAllModules() {
		Map<String, List<Module>> modules = moduleService.getAllModulesGrouped();
		List<ModuleCategory> categories = moduleService.getAllCategories();

		Map<String, Object> response = new HashMap<>();
		response.put("success", true);
		response.put("modules", modules);
		response.put("categories", categories);
		response.put("message", "Modules retrieved successfully");

		return ResponseEntity.ok(response);
	}

//	@GetMapping("/school/{schoolRegNumber}")
//	public ResponseEntity<Map<String, Object>> getSchoolModules(@PathVariable String schoolRegNumber) {
//		Map<String, List<ModuleAccessInfo>> modules = moduleService.getSchoolModules(schoolRegNumber);
//		List<ModuleCategory> categories = moduleService.getAllCategories();
//
//		Map<String, Object> response = new HashMap<>();
//		response.put("success", true);
//		response.put("modules", modules);
//		response.put("categories", categories);
//		response.put("schoolRegNumber", schoolRegNumber);
//		response.put("message", "School modules retrieved successfully");
//
//		return ResponseEntity.ok(response);
//	}

	@GetMapping("/school/{schoolRegNumber}")
	public ResponseEntity<Map<String, Object>> getSchoolModules(@PathVariable String schoolRegNumber) {
		Map<String, List<ModuleAccessInfo>> modules = moduleService.getSchoolModules(schoolRegNumber);
		List<ModuleCategory> allCategories = moduleService.getAllCategories();

		// ⬇️ FILTER OUT ADMIN_MODULES CATEGORY
		List<ModuleCategory> filteredCategories = allCategories.stream()
				.filter(category -> !"ADMIN_MODULES".equals(category.getCategoryCode())).collect(Collectors.toList());

		Map<String, Object> response = new HashMap<>();
		response.put("success", true);
		response.put("modules", modules);
		response.put("categories", filteredCategories); // ⬅️ Use filtered list
		response.put("schoolRegNumber", schoolRegNumber);
		response.put("message", "School modules retrieved successfully");

		return ResponseEntity.ok(response);
	}

	@GetMapping("/school/id/{schoolId}")
	public ResponseEntity<Map<String, Object>> getSchoolModulesBySchoolId(@PathVariable String schoolId) {
		Map<String, List<ModuleAccessInfo>> modules = moduleService.getSchoolModulesBySchoolId(schoolId);
		List<ModuleCategory> allCategories = moduleService.getAllCategories();

		// Filter out ADMIN_MODULES category
		List<ModuleCategory> filteredCategories = allCategories.stream()
				.filter(category -> !"ADMIN_MODULES".equals(category.getCategoryCode())).collect(Collectors.toList());

		Map<String, Object> response = new HashMap<>();
		response.put("success", true);
		response.put("modules", modules);
		response.put("categories", filteredCategories);
		response.put("schoolId", schoolId);
		response.put("message", "School modules retrieved successfully");

		return ResponseEntity.ok(response);
	}

//	@PostMapping("/request-access")
//	public ResponseEntity<Map<String, Object>> requestModuleAccess(@RequestBody ModuleRequestDTO request) {
//		try {
//			SchoolModuleRequest moduleRequest = moduleService.requestModuleAccess(request.getSchoolRegNumber(),
//					request.getModuleCode(), request.getRequestedBy());
//
//			Map<String, Object> response = new HashMap<>();
//			response.put("success", true);
//			response.put("data", moduleRequest);
//			response.put("message", "Module access requested successfully");
//
//			return ResponseEntity.ok(response);
//
//		} catch (RuntimeException e) {
//			Map<String, Object> response = new HashMap<>();
//			response.put("success", false);
//			response.put("message", e.getMessage());
//
//			return ResponseEntity.badRequest().body(response);
//		}
//	}

	@PostMapping("/request-access")
	public ResponseEntity<Map<String, Object>> requestModuleAccess(@RequestBody ModuleRequestDTO request) {
		try {
			SchoolModuleRequest moduleRequest = moduleService.requestModuleAccess(request.getSchoolId(),
					request.getModuleCode(), request.getRequestedBy());

			Map<String, Object> response = new HashMap<>();
			response.put("success", true);
			response.put("data", moduleRequest);
			response.put("message", "Module access requested successfully");

			return ResponseEntity.ok(response);

		} catch (RuntimeException e) {
			Map<String, Object> response = new HashMap<>();
			response.put("success", false);
			response.put("message", e.getMessage());

			return ResponseEntity.badRequest().body(response);
		}
	}

	@PostMapping("/approve-request/{requestId}")
	public ResponseEntity<Map<String, Object>> processModuleRequest(@PathVariable String requestId,
			@RequestBody ModuleApprovalDTO request) {
		try {
			Map<String, Object> response = new HashMap<>();

			if ("APPROVE".equals(request.getAction())) {
				SchoolModuleAccess access = moduleService.approveModuleRequest(requestId, request.getApprovedBy(),
						request.getReason());
				response.put("data", access);
				response.put("message", "Module access approved successfully");
			} else {
				SchoolModuleRequest deniedRequest = moduleService.denyModuleRequest(requestId, request.getApprovedBy(),
						request.getReason());
				response.put("data", deniedRequest);
				response.put("message", "Module access denied");
			}

			response.put("success", true);
			return ResponseEntity.ok(response);

		} catch (RuntimeException e) {
			Map<String, Object> response = new HashMap<>();
			response.put("success", false);
			response.put("message", e.getMessage());

			return ResponseEntity.badRequest().body(response);
		}
	}

	@GetMapping("/pending-requests")
	public ResponseEntity<Map<String, Object>> getPendingRequests() {
		List<SchoolModuleRequest> requests = moduleService.getPendingRequests();

		Map<String, Object> response = new HashMap<>();
		response.put("success", true);
		response.put("data", requests);
		response.put("count", requests.size());
		response.put("message", "Pending requests retrieved successfully");

		return ResponseEntity.ok(response);
	}

	@PostMapping("/grant-free-modules/{schoolRegNumber}")
	public ResponseEntity<Map<String, Object>> grantFreeModules(@PathVariable String schoolRegNumber) {
		try {
			moduleService.grantFreeModules(schoolRegNumber);

			Map<String, Object> response = new HashMap<>();
			response.put("success", true);
			response.put("message", "Free modules granted successfully");

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			Map<String, Object> response = new HashMap<>();
			response.put("success", false);
			response.put("message", "Error granting free modules: " + e.getMessage());

			return ResponseEntity.badRequest().body(response);
		}
	}

	// Get all requests with proper error handling
//	@GetMapping("/all-requests")
//	public ResponseEntity<Map<String, Object>> getAllRequests(@RequestParam(defaultValue = "ALL") String status) {
//		try {
//			List<SchoolModuleRequest> requests;
//
//			if ("ALL".equals(status)) {
//				requests = requestRepository.findByIsActiveTrueOrderByRequestedDateDesc();
//			} else {
//				requests = requestRepository.findByStatusAndIsActiveTrueOrderByRequestedDateDesc(status);
//			}
//
//			Map<String, Object> response = new HashMap<>();
//			response.put("success", true);
//			response.put("data", requests);
//			response.put("count", requests.size());
//			response.put("message", "All requests retrieved successfully");
//
//			return ResponseEntity.ok(response);
//
//		} catch (Exception e) {
//			Map<String, Object> response = new HashMap<>();
//			response.put("success", false);
//			response.put("message", "Error retrieving requests: " + e.getMessage());
//			return ResponseEntity.badRequest().body(response);
//		}
//	}

	@GetMapping("/all-requests")
	public ResponseEntity<Map<String, Object>> getAllRequests(@RequestParam(defaultValue = "ALL") String status) {
		try {
			List<Map<String, Object>> requests = moduleService.getAllRequestsWithSchoolName(status);

			Map<String, Object> response = new HashMap<>();
			response.put("success", true);
			response.put("data", requests);
			response.put("count", requests.size());
			response.put("message", "All requests retrieved successfully");

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			Map<String, Object> response = new HashMap<>();
			response.put("success", false);
			response.put("message", "Error retrieving requests: " + e.getMessage());
			return ResponseEntity.badRequest().body(response);
		}
	}

	// Revoke access with proper error handling
	@PostMapping("/revoke-access/{requestId}")
	public ResponseEntity<Map<String, Object>> revokeModuleAccess(@PathVariable String requestId,
			@RequestBody Map<String, String> request) {
		try {
			String revokedBy = request.get("revokedBy");
			String reason = request.get("reason");

			// Find the original request
			SchoolModuleRequest moduleRequest = requestRepository.findById(requestId)
					.orElseThrow(() -> new RuntimeException("Request not found"));

			if (!"APPROVED".equals(moduleRequest.getStatus())) {
				throw new RuntimeException("Can only revoke approved modules");
			}

			// Find and deactivate the access record
			Optional<SchoolModuleAccess> accessOpt = accessRepository.findBySchoolRegNumberAndModuleCodeAndIsActiveTrue(
					moduleRequest.getSchoolRegNumber(), moduleRequest.getModuleCode());

			if (accessOpt.isPresent()) {
				SchoolModuleAccess access = accessOpt.get();
				access.setIsActive(false);
				access.setUpdatedDate(LocalDateTime.now());
				accessRepository.save(access);
			}

			// Update the request status to REVOKED
			moduleRequest.setStatus("REVOKED");
			moduleRequest.setReviewedBy(revokedBy);
			moduleRequest.setReviewedDate(LocalDateTime.now());
			moduleRequest.setDenialReason(reason); // Using denial reason field for revoke reason
			moduleRequest.setUpdatedDate(LocalDateTime.now());

			SchoolModuleRequest updatedRequest = requestRepository.save(moduleRequest);

			Map<String, Object> response = new HashMap<>();
			response.put("success", true);
			response.put("data", updatedRequest);
			response.put("message", "Module access revoked successfully");

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			Map<String, Object> response = new HashMap<>();
			response.put("success", false);
			response.put("message", "Error revoking access: " + e.getMessage());
			return ResponseEntity.badRequest().body(response);
		}
	}

	// ✅ FIXED: Reactivate access with proper error handling
	@PostMapping("/reactivate-access/{requestId}")
	public ResponseEntity<Map<String, Object>> reactivateModuleAccess(@PathVariable String requestId,
			@RequestBody Map<String, String> request) {
		try {
			String reactivatedBy = request.get("reactivatedBy");
			String reason = request.get("reason");

			// Find the original request
			SchoolModuleRequest moduleRequest = requestRepository.findById(requestId)
					.orElseThrow(() -> new RuntimeException("Request not found"));

			if (!"REVOKED".equals(moduleRequest.getStatus())) {
				throw new RuntimeException("Can only reactivate revoked modules");
			}

			// Create new access record or reactivate existing one
			Optional<SchoolModuleAccess> existingAccessOpt = accessRepository.findBySchoolRegNumberAndModuleCode(
					moduleRequest.getSchoolRegNumber(), moduleRequest.getModuleCode());

			SchoolModuleAccess access;
			if (existingAccessOpt.isPresent()) {
				access = existingAccessOpt.get();
				access.setIsActive(true);
				access.setGrantedBy(reactivatedBy);
				access.setGrantedDate(LocalDateTime.now());
				access.setUpdatedDate(LocalDateTime.now());
			} else {
				access = new SchoolModuleAccess();
				access.setSchoolRegNumber(moduleRequest.getSchoolRegNumber());
				access.setModuleCode(moduleRequest.getModuleCode());
				access.setAccessType("PAID");
				access.setGrantedBy(reactivatedBy);
				access.setGrantedDate(LocalDateTime.now());
				access.setIsActive(true);
				access.setCreatedDate(LocalDateTime.now());
				access.setUpdatedDate(LocalDateTime.now());
			}

			accessRepository.save(access);

			// Update request status back to APPROVED
			moduleRequest.setStatus("APPROVED");
			moduleRequest.setReviewedBy(reactivatedBy);
			moduleRequest.setReviewedDate(LocalDateTime.now());
			moduleRequest.setApprovalReason(reason);
			moduleRequest.setDenialReason(null); // Clear revoke reason
			moduleRequest.setUpdatedDate(LocalDateTime.now());

			SchoolModuleRequest updatedRequest = requestRepository.save(moduleRequest);

			Map<String, Object> response = new HashMap<>();
			response.put("success", true);
			response.put("data", updatedRequest);
			response.put("message", "Module access reactivated successfully");

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			Map<String, Object> response = new HashMap<>();
			response.put("success", false);
			response.put("message", "Error reactivating access: " + e.getMessage());
			return ResponseEntity.badRequest().body(response);
		}
	}

//	@PostMapping("/assign-free")
//	public ResponseEntity<Map<String, Object>> assignFreeModules(@RequestBody AssignFreeModulesDTO request) {
//		try {
//			moduleService.assignFreeModules(request.getSchoolRegNumber(), request.getModuleCodes());
//
//			Map<String, Object> response = new HashMap<>();
//			response.put("success", true);
//			response.put("message", "Free module access updated successfully");
//
//			return ResponseEntity.ok(response);
//		} catch (Exception e) {
//			Map<String, Object> response = new HashMap<>();
//			response.put("success", false);
//			response.put("message", "Error updating free modules: " + e.getMessage());
//
//			return ResponseEntity.badRequest().body(response);
//		}
//	}

	@PostMapping("/assign-free")
	public ResponseEntity<Map<String, Object>> assignFreeModules(@RequestBody AssignFreeModulesDTO request) {
		try {
			moduleService.assignFreeModules(request.getSchoolId(), request.getModuleCodes());

			Map<String, Object> response = new HashMap<>();
			response.put("success", true);
			response.put("message", "Free module access updated successfully");

			return ResponseEntity.ok(response);
		} catch (Exception e) {
			Map<String, Object> response = new HashMap<>();
			response.put("success", false);
			response.put("message", "Error updating free modules: " + e.getMessage());

			return ResponseEntity.badRequest().body(response);
		}
	}

}
