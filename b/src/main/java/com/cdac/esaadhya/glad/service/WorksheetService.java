package com.cdac.esaadhya.glad.service;

import com.cdac.esaadhya.glad.dto.ItemResponseDTO;
import com.cdac.esaadhya.glad.dto.WorksheetRequestDTO;
import com.cdac.esaadhya.glad.dto.WorksheetResponseDTO;
import com.cdac.esaadhya.glad.exception.ResourceNotFoundException;
import com.cdac.esaadhya.glad.model.Worksheet;
import com.cdac.esaadhya.glad.model.WorksheetItem;
import com.cdac.esaadhya.glad.repository.WorksheetRepository;
import com.cdac.esaadhya.glad.repository.WorksheetItemRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class WorksheetService {

	private final WorksheetRepository worksheetRepository;
	private final WorksheetItemRepository worksheetItemRepository;
	private final HttpServletRequest request;

	@Value("${app.base-url:}")
	private String configuredBaseUrl;

	public WorksheetService(WorksheetRepository worksheetRepository, WorksheetItemRepository worksheetItemRepository,
			HttpServletRequest request) {
		this.worksheetRepository = worksheetRepository;
		this.worksheetItemRepository = worksheetItemRepository;
		this.request = request;
	}

	/**
	 * Builds the full URL for worksheet files dynamically
	 * 
	 * @param relativePath - relative path like "/worksheets/page0015.jpg"
	 * @return full URL
	 */
	private String buildFullUrl(String relativePath) {
		if (relativePath == null || relativePath.isEmpty()) {
			return null;
		}

		// If already a full URL, return as is
		if (relativePath.startsWith("http://") || relativePath.startsWith("https://")) {
			return relativePath;
		}

		// Use configured base URL if available
		if (configuredBaseUrl != null && !configuredBaseUrl.isEmpty()) {
			return configuredBaseUrl + relativePath;
		}

		// Otherwise, build from request
		String scheme = request.getScheme();
		String serverName = request.getServerName();
		int serverPort = request.getServerPort();

		StringBuilder baseUrl = new StringBuilder();
		baseUrl.append(scheme).append("://").append(serverName);

		// Add port only if it's not the default port
		if ((scheme.equals("http") && serverPort != 80) || (scheme.equals("https") && serverPort != 443)) {
			baseUrl.append(":").append(serverPort);
		}

		return baseUrl.append(relativePath).toString();
	}

	public List<WorksheetResponseDTO> getWorksheetsWithItems(WorksheetRequestDTO request) {
		List<Worksheet> worksheets = worksheetRepository.findBySubidAndClassNoOrderBySrlno(request.getSubid(),
				request.getClassNo());

		if (worksheets.isEmpty()) {
			throw new ResourceNotFoundException("No worksheets found for the given criteria.");
		}

		return worksheets.stream().map(worksheet -> {
			// Fetch items for this worksheet
			List<ItemResponseDTO> items = worksheetItemRepository.findByWorksheetId(worksheet.getWorksheetId()).stream()
					.map(item -> {
						ItemResponseDTO itemDTO = new ItemResponseDTO();
						itemDTO.setItemId(item.getItemId());
						itemDTO.setItemName(item.getItemName());
						return itemDTO;
					}).collect(Collectors.toList());

			// Build response DTO
			WorksheetResponseDTO responseDTO = new WorksheetResponseDTO();
			responseDTO.setId(worksheet.getId());
			responseDTO.setWorksheetId(worksheet.getWorksheetId());
			responseDTO.setSrlno(worksheet.getSrlno());
			responseDTO.setWorksheetNo(worksheet.getWorksheetNo());
			responseDTO.setSubid(worksheet.getSubid());
			responseDTO.setClassNo(worksheet.getClassNo());
			responseDTO.setResponseType(worksheet.getResponseType());
			responseDTO.setTotalScore(worksheet.getTotalScore());
			responseDTO.setNoOfItems(worksheet.getNoOfItems());
			responseDTO.setWorksheetFilename(worksheet.getWorksheetFilename());

			// Build full URL dynamically
			responseDTO.setWorksheetFileURL(buildFullUrl(worksheet.getWorksheetFileURL()));

			responseDTO.setQuestionDesc(worksheet.getQuestionDesc());
			responseDTO.setItems(items);

			return responseDTO;
		}).collect(Collectors.toList());
	}
}
