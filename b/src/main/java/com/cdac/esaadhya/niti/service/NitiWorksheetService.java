package com.cdac.esaadhya.niti.service;

import com.cdac.esaadhya.niti.dto.DimensionRequestDTO;
import com.cdac.esaadhya.niti.exception.ResourceNotFoundExceptionNiti;
import com.cdac.esaadhya.niti.model.ApiResponseNiti;
import com.cdac.esaadhya.niti.model.NitiDimension;
import com.cdac.esaadhya.niti.model.NitiTestItem;
import com.cdac.esaadhya.niti.repository.NitiDimensionRepository;
import com.cdac.esaadhya.niti.repository.NitiItemRepository;
import lombok.RequiredArgsConstructor;

import org.bson.types.ObjectId;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import jakarta.servlet.http.HttpServletRequest;
import java.util.*;

@Service
@RequiredArgsConstructor
public class NitiWorksheetService {

	private final NitiDimensionRepository dimensionRepo;
	private final NitiItemRepository itemRepo;

	@Value("${app.base-url:}")
	private String configuredBaseUrl;

	public ApiResponseNiti<Object> getWorksheetsByDimension(DimensionRequestDTO requestDTO) {
		String name = requestDTO.getDimension_name();

		NitiDimension dimension = dimensionRepo.findByName(name)
				.orElseThrow(() -> new ResourceNotFoundExceptionNiti("Dimension not found: " + name));

		System.out.println("Looking for dimension: " + name);
		System.out.println("Found dimension ID: " + dimension.getId());

		List<NitiTestItem> items = itemRepo.findByDimensionId(new ObjectId(dimension.getId()));

		System.out.println("Items found: " + items.size());

		// Get base URL (auto-detect if not configured)
		String baseUrl = getBaseUrl();

		// Enrich each item with dimension metadata and serial number
		List<Map<String, Object>> enriched = new ArrayList<>();
		int srl = 1;
		for (NitiTestItem item : items) {
			Map<String, Object> obj = new LinkedHashMap<>();
			obj.put("_id", item.getId());
			obj.put("dimension_id", item.getDimensionId().toHexString());
			obj.put("srlno", srl++);
			obj.put("item_no", item.getItemNo());
			obj.put("item_type", item.getItemType());
			obj.put("max_score", dimension.getMax_score());
			obj.put("total_questions", dimension.getTotal_questions());
			obj.put("max_points_per_question", dimension.getMax_points_per_question());
			obj.put("score_evaluation_levels", dimension.getScore_evaluation_levels());

			// Process content to prepend base URL to item_file_URL
			Map<String, Object> content = item.getContent();
			if (content != null && content.containsKey("item_file_URL")) {
				content = new LinkedHashMap<>(content); // Create a copy
				String relativeUrl = (String) content.get("item_file_URL");
				if (relativeUrl != null && !relativeUrl.isEmpty()) {
					content.put("item_file_URL", baseUrl + relativeUrl);
				}
			}
			obj.put("content", content);

			enriched.add(obj);
		}

		return ApiResponseNiti.success(enriched, "Worksheets fetched successfully");
	}

	/**
	 * Get base URL from configuration or auto-detect from current request
	 */
	private String getBaseUrl() {
		// If explicitly configured, use that
		if (configuredBaseUrl != null && !configuredBaseUrl.isEmpty()) {
			return configuredBaseUrl;
		}

		// Otherwise, auto-detect from current request
		try {
			ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder
					.getRequestAttributes();
			if (attributes != null) {
				HttpServletRequest request = attributes.getRequest();
				String scheme = request.getScheme();
				String serverName = request.getServerName();
				int serverPort = request.getServerPort();

				String baseUrl = scheme + "://" + serverName;
				if ((scheme.equals("http") && serverPort != 80) || (scheme.equals("https") && serverPort != 443)) {
					baseUrl += ":" + serverPort;
				}
				return baseUrl;
			}
		} catch (Exception e) {
			System.err.println("Could not auto-detect base URL: " + e.getMessage());
		}

		// Fallback
		return "http://localhost:8081";
	}
}