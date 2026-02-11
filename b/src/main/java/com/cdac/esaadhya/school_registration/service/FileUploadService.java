package com.cdac.esaadhya.school_registration.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Arrays;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import com.cdac.esaadhya.config.FileUploadConfig;

@Service
public class FileUploadService {

	@Autowired
	private FileUploadConfig fileUploadConfig;

	public String uploadSchoolLogo(MultipartFile file) throws IOException {
		// Validate file
		validateFile(file);

		// Generate unique filename
		String originalFileName = StringUtils.cleanPath(file.getOriginalFilename());
		String fileExtension = getFileExtension(originalFileName);
		String uniqueFileName = UUID.randomUUID().toString() + "." + fileExtension;

		// Create upload directory if it doesn't exist
		Path uploadPath = Paths.get(fileUploadConfig.getUploadDir());
		if (!Files.exists(uploadPath)) {
			Files.createDirectories(uploadPath);
		}

		// Save file
		Path filePath = uploadPath.resolve(uniqueFileName);
		Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

		return filePath.toString();
	}

	public void deleteFile(String filePath) throws IOException {
		if (filePath != null && !filePath.isEmpty()) {
			Path path = Paths.get(filePath);
			Files.deleteIfExists(path);
		}
	}

	private void validateFile(MultipartFile file) {
		if (file.isEmpty()) {
			throw new IllegalArgumentException("File is empty");
		}

		// Check file size (15MB limit)
		if (file.getSize() > fileUploadConfig.getMaxFileSize()) {
			throw new IllegalArgumentException("File size exceeds maximum limit of 15MB");
		}

		// Check file extension
		String originalFileName = file.getOriginalFilename();
		if (originalFileName == null) {
			throw new IllegalArgumentException("Invalid file name");
		}

		String fileExtension = getFileExtension(originalFileName).toLowerCase();
		if (!Arrays.asList(fileUploadConfig.getAllowedExtensions()).contains(fileExtension)) {
			throw new IllegalArgumentException("Invalid file type. Only JPG, JPEG, PNG, and GIF are allowed");
		}

		// Check MIME type
		String contentType = file.getContentType();
		if (contentType == null || !Arrays.asList(fileUploadConfig.getAllowedMimeTypes()).contains(contentType)) {
			throw new IllegalArgumentException("Invalid file format");
		}
	}

	private String getFileExtension(String fileName) {
		int dotIndex = fileName.lastIndexOf('.');
		return (dotIndex == -1) ? "" : fileName.substring(dotIndex + 1);
	}
}
