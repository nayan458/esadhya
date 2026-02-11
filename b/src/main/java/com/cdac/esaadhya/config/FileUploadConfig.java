package com.cdac.esaadhya.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

@Configuration
@ConfigurationProperties(prefix = "file.upload")
public class FileUploadConfig {

	private String uploadDir = "uploads/school-logos/";
	private long maxFileSize = 15 * 1024 * 1024; // 15MB in bytes
	private String[] allowedExtensions = { "jpg", "jpeg", "png", "gif" };
	private String[] allowedMimeTypes = { "image/jpeg", "image/png", "image/gif" };

	// Getters and Setters
	public String getUploadDir() {
		return uploadDir;
	}

	public void setUploadDir(String uploadDir) {
		this.uploadDir = uploadDir;
	}

	public long getMaxFileSize() {
		return maxFileSize;
	}

	public void setMaxFileSize(long maxFileSize) {
		this.maxFileSize = maxFileSize;
	}

	public String[] getAllowedExtensions() {
		return allowedExtensions;
	}

	public void setAllowedExtensions(String[] allowedExtensions) {
		this.allowedExtensions = allowedExtensions;
	}

	public String[] getAllowedMimeTypes() {
		return allowedMimeTypes;
	}

	public void setAllowedMimeTypes(String[] allowedMimeTypes) {
		this.allowedMimeTypes = allowedMimeTypes;
	}
}
