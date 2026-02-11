// com.cdac.esaadhya.niti.controller.NitiReportController.java
package com.cdac.esaadhya.niti.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.niti.dto.NitiReportResponseDTO;
import com.cdac.esaadhya.niti.model.ApiResponseNiti;
import com.cdac.esaadhya.niti.service.NitiReportService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/niti/report")
@RequiredArgsConstructor
public class NitiReportController {

	private final NitiReportService reportService;

//	@GetMapping("/{childId}")
//	public ResponseEntity<ApiResponseNiti<NitiReportResponseDTO>> generateReport(@PathVariable String childId) {
//		try {
//			NitiReportResponseDTO report = reportService.generateReport(childId);
//			return ResponseEntity.ok(ApiResponseNiti.success(report, "Report generated successfully"));
//		} catch (Exception e) {
//			return ResponseEntity.badRequest()
//					.body(ApiResponseNiti.error(e.getMessage(), org.springframework.http.HttpStatus.BAD_REQUEST));
//		}
//	}

	@GetMapping("/{childId}")
	public ResponseEntity<ApiResponseNiti<NitiReportResponseDTO>> generateReport(@PathVariable String childId) {
		try {
			NitiReportResponseDTO report = reportService.generateReport(childId);

			// Print to console
			System.out.println("\n========== NITI REPORT ==========");
			System.out.println("Child ID: " + childId);

			if (report.getChildInfo() != null) {
				NitiReportResponseDTO.ChildInfo child = report.getChildInfo();
				System.out.println("\n--- Child Information ---");
				System.out.println("Name: " + child.getName());
				System.out.println("Registration No: " + child.getRegistrationNo());
				System.out.println("Sex: " + child.getSex());
				System.out.println("Date of Birth: " + child.getDateOfBirth());
				System.out.println("Date of Testing: " + child.getDateOfTesting());
				System.out.println("Age: " + child.getAgeYears() + " years, " + child.getAgeMonths() + " months, "
						+ child.getAgeDays() + " days");
				System.out.println("Examiner: " + child.getExaminer());
			}

			if (report.getSubtestScores() != null) {
				System.out.println("\n--- Subtest Scores ---");
				for (NitiReportResponseDTO.SubtestScore score : report.getSubtestScores()) {
					System.out.printf("%-25s | Raw: %2d | Scaled: %2d | Factor: %s%n", score.getSubtestName(),
							score.getRawScore(), score.getScaledScore(), score.getFactor());
				}
			}

			if (report.getFactorScores() != null) {
				System.out.println("\n--- Factor Scores ---");
				for (NitiReportResponseDTO.FactorScore factor : report.getFactorScores()) {
					System.out.printf("%s: %d (Subtests: %s)%n", factor.getFactorName(), factor.getSumOfScaledScores(),
							String.join(", ", factor.getSubtests()));
				}
			}

			System.out.println("\n--- Final Scores ---");
			System.out.println("Sum of Scaled Scores: " + report.getSumOfScaledScores());
			System.out.println("Full Scale IQ: " + report.getFullScaleIQ());
			System.out.println("Percentile: " + report.getPercentile());

			if (report.getConfidenceInterval() != null) {
				NitiReportResponseDTO.ConfidenceInterval ci = report.getConfidenceInterval();
				System.out.println(
						"90% Confidence Interval: " + ci.getConfidence90Lower() + " - " + ci.getConfidence90Upper());
				System.out.println(
						"95% Confidence Interval: " + ci.getConfidence95Lower() + " - " + ci.getConfidence95Upper());
			}

			System.out.println("=================================\n");

//			return ResponseEntity.ok(ApiResponseNiti.success(report, "Report generated successfully"));
//		} catch (Exception e) {
//			System.err.println("Error generating report: " + e.getMessage());
//			e.printStackTrace();
//			return ResponseEntity.badRequest()
//					.body(ApiResponseNiti.error(e.getMessage(), org.springframework.http.HttpStatus.BAD_REQUEST));
//		}

			return ResponseEntity.ok(ApiResponseNiti.success(report, "Report generated successfully"));
		} catch (RuntimeException e) {
			System.err.println("Error generating report: " + e.getMessage());
			e.printStackTrace();

			// Return appropriate HTTP status based on error type
			if (e.getMessage().contains("not yet complete") || e.getMessage().contains("incomplete")) {
				return ResponseEntity.status(HttpStatus.PRECONDITION_REQUIRED)
						.body(ApiResponseNiti.error(e.getMessage(), HttpStatus.PRECONDITION_REQUIRED));
			}

			return ResponseEntity.badRequest().body(ApiResponseNiti.error(e.getMessage(), HttpStatus.BAD_REQUEST));
		}

	}

}
