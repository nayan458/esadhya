package com.cdac.esaadhya.school_registration.service;

import java.io.IOException;
import java.util.Arrays;
import java.util.Base64;

import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

@Service
public class FileProcessingService {

	// Maximum file size: 15MB
	private static final long MAX_FILE_SIZE = 15 * 1024 * 1024; // 15MB in bytes
	private static final String[] ALLOWED_EXTENSIONS = { "jpg", "jpeg", "png", "gif" };
	private static final String[] ALLOWED_MIME_TYPES = { "image/jpeg", "image/png", "image/gif" };

	public String convertToBase64(MultipartFile file) throws IOException {
		// Validate file first
		validateFile(file);

		// Convert file to base64
		byte[] fileBytes = file.getBytes();
		return Base64.getEncoder().encodeToString(fileBytes);
	}

	public byte[] convertFromBase64(String base64String) {
		if (base64String == null || base64String.isEmpty()) {
			return null;
		}
		return Base64.getDecoder().decode(base64String);
	}

	// Get base64 string with data URL format (for direct HTML img src usage)
	public String getDataUrl(String base64String, String contentType) {
		if (base64String == null || base64String.isEmpty()) {
			return null;
		}
		return "data:" + contentType + ";base64," + base64String;
	}

	private void validateFile(MultipartFile file) {
		if (file == null || file.isEmpty()) {
			throw new IllegalArgumentException("File is empty or null");
		}

		// Check file size (15MB limit)
		if (file.getSize() > MAX_FILE_SIZE) {
			throw new IllegalArgumentException(
					"File size exceeds maximum limit of 15MB. Current size: " + (file.getSize() / 1024 / 1024) + "MB");
		}

		// Check file extension
		String originalFileName = file.getOriginalFilename();
		if (originalFileName == null || originalFileName.trim().isEmpty()) {
			throw new IllegalArgumentException("Invalid file name");
		}

		String fileExtension = getFileExtension(originalFileName).toLowerCase();
		if (!Arrays.asList(ALLOWED_EXTENSIONS).contains(fileExtension)) {
			throw new IllegalArgumentException(
					"Invalid file type. Only JPG, JPEG, PNG, and GIF are allowed. Found: " + fileExtension);
		}

		// Check MIME type
		String contentType = file.getContentType();
		if (contentType == null || !Arrays.asList(ALLOWED_MIME_TYPES).contains(contentType)) {
			throw new IllegalArgumentException(
					"Invalid file format. Expected: image/jpeg, image/png, or image/gif. Found: " + contentType);
		}
	}

	private String getFileExtension(String fileName) {
		int dotIndex = fileName.lastIndexOf('.');
		return (dotIndex == -1) ? "" : fileName.substring(dotIndex + 1);
	}

	// Utility method to get file info
	public FileInfo getFileInfo(MultipartFile file) {
		validateFile(file);
		return new FileInfo(file.getOriginalFilename(), file.getContentType(), file.getSize(),
				getFileExtension(file.getOriginalFilename()));
	}

	// Inner class for file information
	public static class FileInfo {
		private final String originalName;
		private final String contentType;
		private final long size;
		private final String extension;

		public FileInfo(String originalName, String contentType, long size, String extension) {
			this.originalName = originalName;
			this.contentType = contentType;
			this.size = size;
			this.extension = extension;
		}

		public String getOriginalName() {
			return originalName;
		}

		public String getContentType() {
			return contentType;
		}

		public long getSize() {
			return size;
		}

		public String getExtension() {
			return extension;
		}
	}
}
