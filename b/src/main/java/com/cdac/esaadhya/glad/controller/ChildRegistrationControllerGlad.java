package com.cdac.esaadhya.glad.controller;

import com.cdac.esaadhya.glad.dto.ChildRegistrationDTO;
import com.cdac.esaadhya.glad.dto.ChildRequestDTO;
import com.cdac.esaadhya.glad.model.ApiResponse;
import com.cdac.esaadhya.glad.service.ChildRegistrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import java.util.List;

@RestController
@RequestMapping("/api/children")
public class ChildRegistrationControllerGlad {

    @Autowired
    private ChildRegistrationService childRegistrationService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<ChildRegistrationDTO>>> getAllChildren() {
        List<ChildRegistrationDTO> children = childRegistrationService.getAllChildRegistrations();
        return ResponseEntity.ok(ApiResponse.success(children, "Children retrieved successfully"));
    }

    @PostMapping("/by-id")
    public ResponseEntity<ApiResponse<ChildRegistrationDTO>> getChildById(@RequestBody @Valid ChildRequestDTO request) {
        ChildRegistrationDTO child = childRegistrationService.getChildById(request.getChildId());
        return ResponseEntity.ok(ApiResponse.success(child, "Child retrieved successfully"));
    }

    @GetMapping("/parent/{parentId}")
    public ResponseEntity<ApiResponse<List<ChildRegistrationDTO>>> getChildrenByParentId(@PathVariable String parentId) {
        List<ChildRegistrationDTO> children = childRegistrationService.getChildrenByParentId(parentId);
        return ResponseEntity.ok(ApiResponse.success(children, "Children retrieved successfully for parent ID: " + parentId));
    }
}
