package com.cdac.esaadhya.niti.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Period;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import org.bson.types.ObjectId;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.child_registration.model.ChildRegistration;
import com.cdac.esaadhya.child_registration.repository.ChildRegistrationRepository;
import com.cdac.esaadhya.niti.dto.NitiReportResponseDTO;
import com.cdac.esaadhya.niti.model.NitiAssessment;
import com.cdac.esaadhya.niti.model.NitiDimension;
import com.cdac.esaadhya.niti.repository.NitiAssessmentRepository;
import com.cdac.esaadhya.niti.repository.NitiDimensionRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class NitiReportService {
	private final NitiAssessmentRepository assessmentRepo;
	private final NitiDimensionRepository dimensionRepo;
	private final ChildRegistrationRepository childRepo;
	private final MongoTemplate mongoTemplate;

	/**
	 * Validates that all 114 test items have been answered before generating the
	 * report
	 */
	private void validateAssessmentCompletion(NitiAssessment assessment, String childId) {
		final int TOTAL_REQUIRED_ITEMS = 114;

		System.out.println("\n🔍 VALIDATING ASSESSMENT COMPLETION:");
		System.out.println("   Required total items: " + TOTAL_REQUIRED_ITEMS);

		// Count total answered items across all dimensions
		int totalAnsweredItems = 0;
		Map<String, Integer> dimensionItemCounts = new HashMap<>();

		for (NitiAssessment.DimensionAssessment dimAssessment : assessment.getAssessments()) {
			int itemsInDimension = dimAssessment.getItems().size();
			totalAnsweredItems += itemsInDimension;

			// Get dimension name for detailed reporting
			Optional<NitiDimension> dimensionOpt = dimensionRepo.findById(dimAssessment.getDimensionId().toHexString());

			String dimensionName = dimensionOpt.isPresent() ? dimensionOpt.get().getName()
					: dimAssessment.getDimensionId().toHexString();

			dimensionItemCounts.put(dimensionName, itemsInDimension);

			System.out.println("   - " + dimensionName + ": " + itemsInDimension + " items answered");
		}

		System.out.println("\n   Total items answered: " + totalAnsweredItems + " / " + TOTAL_REQUIRED_ITEMS);

		// Check if assessment is complete
		if (totalAnsweredItems < TOTAL_REQUIRED_ITEMS) {
			int remaining = TOTAL_REQUIRED_ITEMS - totalAnsweredItems;

			System.err.println("\n❌ ASSESSMENT INCOMPLETE!");
			System.err.println("   Missing " + remaining + " items");

			// Get all dimensions from database to show which are missing
			List<NitiDimension> allDimensions = dimensionRepo.findAll();
			List<String> incompleteDimensions = new ArrayList<>();

			for (NitiDimension dim : allDimensions) {
				Integer answeredCount = dimensionItemCounts.get(dim.getName());
				int expectedCount = dim.getTotal_questions();

				if (answeredCount == null || answeredCount < expectedCount) {
					int answered = (answeredCount != null) ? answeredCount : 0;
					incompleteDimensions.add(dim.getName() + " (" + answered + "/" + expectedCount + ")");
				}
			}

			if (!incompleteDimensions.isEmpty()) {
				System.err.println("   Incomplete dimensions:");
				incompleteDimensions.forEach(dim -> System.err.println("      • " + dim));
			}

			throw new RuntimeException("Assessment is not yet complete. " + remaining + " questions remaining. "
					+ "Please complete all assessments before generating the report.");
		}

		System.out.println("   Assessment is complete! All questions answered.");
		System.out.println("=".repeat(100));
	}

	public NitiReportResponseDTO generateReport(String childId) {
		ObjectId childObjectId = new ObjectId(childId);

		printHeader();
		System.out.println("Child ID: " + childId);
		System.out.println("Report Generation Time: "
				+ LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));
		System.out.println("=".repeat(100));

		// Fetch assessment data
		Optional<NitiAssessment> assessmentOpt = assessmentRepo.findByChildId(childObjectId);

		if (assessmentOpt.isEmpty()) {
			System.err.println("❌ ERROR: No assessment found for child: " + childId);
//            throw new RuntimeException("No assessment found for child: " + childId);
			throw new RuntimeException("No assessment found for selected child");
		}

		NitiAssessment assessment = assessmentOpt.get();

		// VALIDATE COMPLETION BEFORE GENERATING REPORT
		validateAssessmentCompletion(assessment, childId);

		System.out.println("\n📊 ASSESSMENT OVERVIEW:");
		System.out.println("   - Assessment Document ID: " + assessment.getId());
		System.out.println("   - Total Dimensions Assessed: " + assessment.getAssessments().size());
		System.out.println("   - Child Object ID: " + assessment.getChildId());

		NitiReportResponseDTO report = new NitiReportResponseDTO();

		// 1. CHILD INFORMATION - NOW FETCHING FROM DATABASE
		printSectionHeader("1️⃣  CHILD INFORMATION");
		NitiReportResponseDTO.ChildInfo childInfo = createChildInfo(childId);
		report.setChildInfo(childInfo);

		// 2. CALCULATE RAW SCORES FOR EACH DIMENSION
		printSectionHeader("2️⃣  CALCULATING RAW SCORES FROM ASSESSMENT DATA");
		List<DimensionRawScore> dimensionRawScores = calculateDimensionRawScores(assessment);

		// 3. CONVERT RAW SCORES TO SCALED SCORES USING AGE-BASED MAPPING
		printSectionHeader("3️⃣  CONVERTING RAW SCORES TO SCALED SCORES (Age: " + childInfo.getAgeYears() + "Y "
				+ childInfo.getAgeMonths() + "M)");
		List<NitiReportResponseDTO.SubtestScore> subtestScores = convertRawToScaledScores(dimensionRawScores,
				childInfo.getAgeYears(), childInfo.getAgeMonths());
		report.setSubtestScores(subtestScores);

		// 4. GROUP BY FACTORS (KNOWLEDGE, FLUID REASONING, ETC.)
		printSectionHeader("4️⃣  FACTOR SCORES (GROUPED BY COGNITIVE DOMAIN)");
		List<NitiReportResponseDTO.FactorScore> factorScores = calculateFactorScores(subtestScores);
		report.setFactorScores(factorScores);

		// 5. CALCULATE SUM OF SCALED SCORES
		printSectionHeader("5️⃣  CALCULATING SUM OF SCALED SCORES");
		int sumOfScaledScores = subtestScores.stream().mapToInt(NitiReportResponseDTO.SubtestScore::getScaledScore)
				.sum();
		report.setSumOfScaledScores(sumOfScaledScores);

		System.out.println("   Total Subtests: " + subtestScores.size());
		System.out.println("   Sum of Scaled Scores: " + sumOfScaledScores);

		// 6. LOOKUP FULL SCALE IQ AND PERCENTILE FROM DATABASE
		printSectionHeader("6️⃣  LOOKING UP FULL SCALE IQ & PERCENTILE FROM DATABASE");
		Map<String, Object> fsiqData = lookupFSIQ(sumOfScaledScores);

		int fullScaleIQ = ((Number) fsiqData.get("fsiq")).intValue();

		// FIX: Handle both "percentile" and "percentile_rank" fields
		double percentile = 50.0;
		if (fsiqData.get("percentile_rank") != null) {
			percentile = ((Number) fsiqData.get("percentile_rank")).doubleValue();
		} else if (fsiqData.get("percentile") != null) {
			percentile = ((Number) fsiqData.get("percentile")).doubleValue();
		}

		report.setFullScaleIQ(fullScaleIQ);
		report.setPercentile((int) Math.round(percentile));

		System.out.println("   Sum of Scaled Scores: " + sumOfScaledScores);
		System.out.println("   Full Scale IQ (FSIQ): " + fullScaleIQ);
		System.out.println("   Percentile Rank: " + percentile);

		// 7. CONFIDENCE INTERVALS
		printSectionHeader("7️⃣  CONFIDENCE INTERVALS");
		NitiReportResponseDTO.ConfidenceInterval ci = extractConfidenceIntervals(fsiqData);
		report.setConfidenceInterval(ci);

		// 8. PROFILE POINTS FOR GRAPH
		printSectionHeader("8️⃣  DIMENSION SCALED SCORE PROFILE (FOR GRAPH)");
		List<NitiReportResponseDTO.ProfilePoint> profilePoints = generateProfilePoints(subtestScores);
		report.setProfilePoints(profilePoints);

		// FINAL SUMMARY
		printFinalSummary(report, childInfo, sumOfScaledScores, fullScaleIQ, percentile, ci);

		return report;
	}

	/**
	 * ✅ UPDATED: Fetch real child information from database
	 */
	private NitiReportResponseDTO.ChildInfo createChildInfo(String childId) {
		// Fetch child from database
		Optional<ChildRegistration> childOpt = childRepo.findById(childId);

		if (childOpt.isEmpty()) {
			System.err.println("   WARNING: Child not found in database: " + childId);
			throw new RuntimeException("Child not found with ID: " + childId);
		}

		ChildRegistration child = childOpt.get();

		NitiReportResponseDTO.ChildInfo info = new NitiReportResponseDTO.ChildInfo();

		// Set basic info from database
		info.setName(child.getFullname() != null ? child.getFullname() : "Unknown");
		info.setRegistrationNo(child.getRegistrationNo() != null ? child.getRegistrationNo() : "N/A");
		info.setSex(child.getGender() != null ? child.getGender() : "Not Specified");

		// Calculate age from DOB
		if (child.getDateOfBirth() != null && !child.getDateOfBirth().isEmpty()) {
			try {
				LocalDate dob = LocalDate.parse(child.getDateOfBirth());
				LocalDate testDate = LocalDate.now(); // Use current date as test date
				Period age = Period.between(dob, testDate);

				info.setDateOfBirth(child.getDateOfBirth());
				info.setDateOfTesting(testDate.format(DateTimeFormatter.ISO_LOCAL_DATE));
				info.setAgeYears(age.getYears());
				info.setAgeMonths(age.getMonths());
				info.setAgeDays(age.getDays());
			} catch (Exception e) {
				System.err.println("Error parsing date of birth: " + e.getMessage());
				// Set default values
				info.setDateOfBirth("Not Available");
				info.setDateOfTesting(LocalDate.now().format(DateTimeFormatter.ISO_LOCAL_DATE));
				info.setAgeYears(10);
				info.setAgeMonths(0);
				info.setAgeDays(0);
			}
		} else {
			System.err.println("WARNING: Date of birth not available for child");
			info.setDateOfBirth("Not Available");
			info.setDateOfTesting(LocalDate.now().format(DateTimeFormatter.ISO_LOCAL_DATE));
			info.setAgeYears(10);
			info.setAgeMonths(0);
			info.setAgeDays(0);
		}

		// Set examiner (you might want to fetch this from user/teacher table later)
		info.setExaminer("School Examiner");

		// Print child info
		System.out.println("   Child Information Retrieved:");
		System.out.println("   Name: " + info.getName());
		System.out.println("   Registration No: " + info.getRegistrationNo());
		System.out.println("   Sex: " + info.getSex());
		System.out.println("   Date of Birth: " + info.getDateOfBirth());
		System.out.println("   Date of Testing: " + info.getDateOfTesting());
		System.out.println("   Age: " + info.getAgeYears() + " years, " + info.getAgeMonths() + " months, "
				+ info.getAgeDays() + " days");
		System.out.println("   Class: " + (child.getClass_s() != null ? child.getClass_s() : "N/A"));
		System.out.println("   Academic Year: " + (child.getAcademicYear() != null ? child.getAcademicYear() : "N/A"));
		System.out.println("   Examiner: " + info.getExaminer());

		return info;
	}

	/**
	 * Calculate raw scores for each dimension from assessment data
	 */
	private List<DimensionRawScore> calculateDimensionRawScores(NitiAssessment assessment) {
		List<DimensionRawScore> rawScores = new ArrayList<>();

		System.out.println(
				String.format("\n%-30s | %-12s | %-15s | %-20s", "Dimension", "Items Done", "Raw Score", "Factor"));
		System.out.println("-".repeat(100));

		for (NitiAssessment.DimensionAssessment dimAssessment : assessment.getAssessments()) {
			Optional<NitiDimension> dimensionOpt = dimensionRepo.findById(dimAssessment.getDimensionId().toHexString());

			if (dimensionOpt.isEmpty()) {
				System.err.println("   ⚠️  WARNING: Dimension not found: " + dimAssessment.getDimensionId());
				continue;
			}

			NitiDimension dimension = dimensionOpt.get();

			// Calculate raw score by summing all child_score values
			int rawScore = 0;
			int itemsCompleted = dimAssessment.getItems().size();

			System.out.println("\n   📌 " + dimension.getName());
			System.out.println("   " + "-".repeat(85));

			for (int i = 0; i < dimAssessment.getItems().size(); i++) {
				NitiAssessment.ItemAssessment item = dimAssessment.getItems().get(i);
				Object scoreObj = item.getContent().get("child_score");
				int itemScore = (scoreObj instanceof Number) ? ((Number) scoreObj).intValue() : 0;
				rawScore += itemScore;

				String itemName = (String) item.getContent().get("item");
				if (itemName == null)
					itemName = "Item " + item.getItemNo();

				System.out.println(String.format("      Item %2d: %-40s | Score: %d/%d", (i + 1),
						itemName.length() > 40 ? itemName.substring(0, 37) + "..." : itemName, itemScore,
						item.getMax_points_per_question()));
			}

			String factorName = getFactorNameByFactorId(dimension.getFactor_id());

			System.out.println("   " + "-".repeat(85));
			System.out.println(String.format("   TOTAL RAW SCORE: %d/%d (%.1f%%)", rawScore, dimension.getMax_score(),
					(rawScore * 100.0 / dimension.getMax_score())));

			System.out.printf("\n%-30s | %2d / %-7d | %2d / %-10d | %-20s%n", dimension.getName(), itemsCompleted,
					dimension.getTotal_questions(), rawScore, dimension.getMax_score(), factorName);

			DimensionRawScore drs = new DimensionRawScore();
			drs.dimensionId = dimension.getId();
			drs.dimensionName = dimension.getName();
			drs.rawScore = rawScore;
			drs.maxScore = dimension.getMax_score();
			drs.factorId = dimension.getFactor_id();
			drs.factorName = factorName;

			rawScores.add(drs);
		}

		return rawScores;
	}

	/**
	 * Convert raw scores to scaled scores using age-based mapping from
	 * m_niti_scaled_scores
	 */
	@SuppressWarnings("unchecked")
	private List<NitiReportResponseDTO.SubtestScore> convertRawToScaledScores(List<DimensionRawScore> rawScores,
			int ageYears, int ageMonths) {

		// Find the appropriate age group from m_niti_scaled_scores collection
		Query query = new Query();
		List<Map<String, Object>> allAgeGroups = (List<Map<String, Object>>) (List<?>) mongoTemplate.find(query,
				Map.class, "m_niti_scaled_scores");

		System.out.println("   Available age groups in database:");
		allAgeGroups.forEach(doc -> {
			Map<String, Object> ageGroup = (Map<String, Object>) doc.get("age_group");
			System.out.println("      - " + ageGroup.get("display_name"));
		});

		// Build query to find matching age group
		Query ageQuery = new Query();
		ageQuery.addCriteria(Criteria.where("age_group.years").is(ageYears));

		Map<String, Object> scaledScoreDoc = mongoTemplate.findOne(ageQuery, Map.class, "m_niti_scaled_scores");

		if (scaledScoreDoc == null) {
			System.err.println("   ⚠️  WARNING: No scaled score mapping found for age " + ageYears + " years");
			System.out.println("   Using fallback calculation method...");
			return convertRawToScaledScoresFallback(rawScores);
		}

		Map<String, Object> ageGroupInfo = (Map<String, Object>) scaledScoreDoc.get("age_group");
		System.out.println("   ✅ Found age group: " + ageGroupInfo.get("display_name"));

		List<Map<String, Object>> dimensions = (List<Map<String, Object>>) scaledScoreDoc.get("dimensions");

		System.out.println(
				String.format("\n%-30s | %-15s | %-15s | %-20s", "Dimension", "Raw Score", "Scaled Score", "Factor"));
		System.out.println("-".repeat(100));

		List<NitiReportResponseDTO.SubtestScore> subtestScores = new ArrayList<>();

		for (DimensionRawScore rawScore : rawScores) {
			// FIX: Normalize dimension names for matching
			String normalizedDimName = normalizeDimensionName(rawScore.dimensionName);

			// Find matching dimension in scaled score mappings
			Optional<Map<String, Object>> dimMappingOpt = dimensions.stream().filter(d -> {
				String dbDimName = normalizeDimensionName((String) d.get("dimension_name"));
				return dbDimName.equals(normalizedDimName);
			}).findFirst();

			if (dimMappingOpt.isEmpty()) {
				System.err.println("   ⚠️  No mapping found for: " + rawScore.dimensionName + " (normalized: "
						+ normalizedDimName + ")");
				continue;
			}

			Map<String, Object> dimMapping = dimMappingOpt.get();
			List<Map<String, Object>> rawToScaledMappings = (List<Map<String, Object>>) dimMapping
					.get("raw_to_scaled_mappings");

			// Find the scaled score for this raw score
			int scaledScore = findScaledScore(rawScore.rawScore, rawToScaledMappings);

			NitiReportResponseDTO.SubtestScore score = new NitiReportResponseDTO.SubtestScore();
			score.setSubtestName(rawScore.dimensionName);
			score.setRawScore(rawScore.rawScore);
			score.setScaledScore(scaledScore);
			score.setFactor(rawScore.factorName);

			System.out.printf("%-30s | %2d / %-10d | %-15d | %-20s%n", rawScore.dimensionName, rawScore.rawScore,
					rawScore.maxScore, scaledScore, rawScore.factorName);

			subtestScores.add(score);
		}

		System.out.println("\n   ✅ Total Subtests Processed: " + subtestScores.size());
		return subtestScores;
	}

	/**
	 * Normalize dimension name for matching (handle variations like "Spatial
	 * Concepts" vs "Spatial Conception")
	 */
	private String normalizeDimensionName(String name) {
		if (name == null)
			return "";

		// Create a normalized version for matching
		String normalized = name.toLowerCase().trim();

		// Handle specific cases
		if (normalized.contains("spatial")) {
			return "spatial"; // Matches both "Spatial Concepts" and "Spatial Conception"
		}
		if (normalized.contains("digit") && normalized.contains("forward")) {
			return "digit_forward";
		}
		if (normalized.contains("digit") && normalized.contains("backward")) {
			return "digit_backward";
		}
		if (normalized.contains("number") && normalized.contains("name")) {
			return "number_name";
		}

		return normalized;
	}

	/**
	 * Find scaled score from raw score using the mapping table
	 */
	@SuppressWarnings("unchecked")
	private int findScaledScore(int rawScore, List<Map<String, Object>> mappings) {
		for (Map<String, Object> mapping : mappings) {
			Map<String, Object> rawScoreRange = (Map<String, Object>) mapping.get("raw_score_range");

			if (rawScoreRange == null) {
				continue; // Skip null ranges
			}

			int min = ((Number) rawScoreRange.get("min")).intValue();
			int max = ((Number) rawScoreRange.get("max")).intValue();

			if (rawScore >= min && rawScore <= max) {
				return ((Number) mapping.get("scaled_score")).intValue();
			}
		}

		// If no match found, return 1 (lowest scaled score)
		return 1;
	}

	/**
	 * Fallback method if age-specific mapping not found
	 */
	private List<NitiReportResponseDTO.SubtestScore> convertRawToScaledScoresFallback(
			List<DimensionRawScore> rawScores) {

		List<NitiReportResponseDTO.SubtestScore> subtestScores = new ArrayList<>();

		for (DimensionRawScore rawScore : rawScores) {
			double percentage = (double) rawScore.rawScore / rawScore.maxScore;
			int scaledScore = (int) Math.round(percentage * 18) + 1;
			scaledScore = Math.min(19, Math.max(1, scaledScore));

			NitiReportResponseDTO.SubtestScore score = new NitiReportResponseDTO.SubtestScore();
			score.setSubtestName(rawScore.dimensionName);
			score.setRawScore(rawScore.rawScore);
			score.setScaledScore(scaledScore);
			score.setFactor(rawScore.factorName);

			subtestScores.add(score);
		}

		return subtestScores;
	}

	/**
	 * Lookup Full Scale IQ from m_niti_fsiq_lookup collection
	 */
	private Map<String, Object> lookupFSIQ(int sumOfScaledScores) {
		Query query = new Query(Criteria.where("sum_of_scaled_scores").is(sumOfScaledScores));
		Map<String, Object> fsiqDoc = mongoTemplate.findOne(query, Map.class, "m_niti_fsiq_lookup");

		if (fsiqDoc != null) {
			System.out.println("   ✅ Found FSIQ lookup for sum " + sumOfScaledScores);
			System.out.println("      - FSIQ: " + fsiqDoc.get("fsiq"));

			// Check both possible field names
			if (fsiqDoc.get("percentile_rank") != null) {
				System.out.println("      - Percentile Rank: " + fsiqDoc.get("percentile_rank"));
			} else if (fsiqDoc.get("percentile") != null) {
				System.out.println("      - Percentile: " + fsiqDoc.get("percentile"));
			}

			return fsiqDoc;
		}

		// Fallback calculation
		System.out.println("   ⚠️  No FSIQ lookup found, using calculation...");
		Map<String, Object> result = new HashMap<>();
		result.put("fsiq", calculateFullScaleIQFallback(sumOfScaledScores));
		result.put("percentile_rank", 50.0);
		result.put("confidence_interval_90", Map.of("lower", 95, "upper", 105));
		result.put("confidence_interval_95", Map.of("lower", 93, "upper", 107));
		return result;
	}

	/**
	 * Extract confidence intervals from FSIQ lookup data
	 */
	@SuppressWarnings("unchecked")
	private NitiReportResponseDTO.ConfidenceInterval extractConfidenceIntervals(Map<String, Object> fsiqData) {
		NitiReportResponseDTO.ConfidenceInterval ci = new NitiReportResponseDTO.ConfidenceInterval();

		Map<String, Object> ci90 = (Map<String, Object>) fsiqData.get("confidence_interval_90");
		Map<String, Object> ci95 = (Map<String, Object>) fsiqData.get("confidence_interval_95");

		if (ci90 != null) {
			ci.setConfidence90Lower(((Number) ci90.get("lower")).intValue());
			ci.setConfidence90Upper(((Number) ci90.get("upper")).intValue());
		}

		if (ci95 != null) {
			ci.setConfidence95Lower(((Number) ci95.get("lower")).intValue());
			ci.setConfidence95Upper(((Number) ci95.get("upper")).intValue());
		}

		System.out.println(
				"   90% Confidence Interval: [" + ci.getConfidence90Lower() + " - " + ci.getConfidence90Upper() + "]");
		System.out.println(
				"   95% Confidence Interval: [" + ci.getConfidence95Lower() + " - " + ci.getConfidence95Upper() + "]");

		return ci;
	}

	private int calculateFullScaleIQFallback(int sumOfScaledScores) {
		// Assuming max possible is around 11 dimensions * 19 = 209
		int maxPossible = 209;
		double percentage = (double) sumOfScaledScores / maxPossible;
		double zScore = (percentage - 0.5) / 0.167;
		int iq = (int) Math.round(100 + (zScore * 15));
		return Math.min(145, Math.max(55, iq));
	}

	@SuppressWarnings("unchecked")
	private String getFactorNameByFactorId(String factorId) {
		if (factorId == null || factorId.isEmpty()) {
			return "Unknown Factor";
		}

		try {
			Query query = new Query(Criteria.where("_id").is(new ObjectId(factorId)));
			Map<String, Object> factor = mongoTemplate.findOne(query, Map.class, "m_niti_factors");

			if (factor != null && factor.containsKey("factor_name")) {
				return factor.get("factor_name").toString();
			}
		} catch (Exception e) {
			System.err.println("Error fetching factor: " + e.getMessage());
		}

		return "Unknown Factor";
	}

	private List<NitiReportResponseDTO.FactorScore> calculateFactorScores(
			List<NitiReportResponseDTO.SubtestScore> subtestScores) {

		Map<String, List<NitiReportResponseDTO.SubtestScore>> groupedByFactor = subtestScores.stream()
				.collect(Collectors.groupingBy(NitiReportResponseDTO.SubtestScore::getFactor));

		System.out.println(String.format("\n%-30s | %-15s | %-20s", "Factor", "Sum Scaled", "Subtests"));
		System.out.println("-".repeat(85));

		List<NitiReportResponseDTO.FactorScore> factorScores = groupedByFactor.entrySet().stream().map(entry -> {
			NitiReportResponseDTO.FactorScore factorScore = new NitiReportResponseDTO.FactorScore();
			factorScore.setFactorName(entry.getKey());

			List<String> subtestNames = entry.getValue().stream()
					.map(NitiReportResponseDTO.SubtestScore::getSubtestName).collect(Collectors.toList());
			factorScore.setSubtests(subtestNames);

			int sumScaled = entry.getValue().stream().mapToInt(NitiReportResponseDTO.SubtestScore::getScaledScore)
					.sum();
			factorScore.setSumOfScaledScores(sumScaled);

			System.out.printf("%-30s | %-15d | %s%n", entry.getKey(), sumScaled, String.join(", ", subtestNames));

			return factorScore;
		}).collect(Collectors.toList());

		return factorScores;
	}

	private List<NitiReportResponseDTO.ProfilePoint> generateProfilePoints(
			List<NitiReportResponseDTO.SubtestScore> subtestScores) {

		System.out.println(String.format("\n%-30s | %-15s", "Dimension", "Scaled Score"));
		System.out.println("-".repeat(50));

		List<NitiReportResponseDTO.ProfilePoint> points = subtestScores.stream().map(score -> {
			NitiReportResponseDTO.ProfilePoint point = new NitiReportResponseDTO.ProfilePoint();
			point.setDimension(score.getSubtestName());
			point.setScaledScore(score.getScaledScore());
			point.setAgeLevel(score.getScaledScore());

			System.out.printf("%-30s | %-15d%n", score.getSubtestName(), score.getScaledScore());

			return point;
		}).collect(Collectors.toList());

		return points;
	}

	// Helper methods for console formatting
	private void printHeader() {
		System.out.println("\n" + "=".repeat(100));
		System.out.println("=".repeat(35) + " GENERATING NITI REPORT " + "=".repeat(42));
		System.out.println("=".repeat(100));
	}

	private void printSectionHeader(String title) {
		System.out.println("\n" + "=".repeat(100));
		System.out.println(title);
		System.out.println("=".repeat(100));
	}

	private void printFinalSummary(NitiReportResponseDTO report, NitiReportResponseDTO.ChildInfo childInfo,
			int sumOfScaledScores, int fullScaleIQ, double percentile, NitiReportResponseDTO.ConfidenceInterval ci) {
		System.out.println("\n" + "=".repeat(100));
		System.out.println("FINAL REPORT SUMMARY");
		System.out.println("=".repeat(100));
		System.out.println("   Child: " + childInfo.getName());
		System.out.println("   Age: " + childInfo.getAgeYears() + " years " + childInfo.getAgeMonths() + " months");
		System.out.println("   Total Subtests Completed: " + report.getSubtestScores().size());
		System.out.println("   Sum of Scaled Scores: " + sumOfScaledScores);
		System.out.println("   Full Scale IQ: " + fullScaleIQ);
		System.out.println("   Percentile Rank: " + percentile);
		System.out.println(
				"   90% Confidence Interval: [" + ci.getConfidence90Lower() + " - " + ci.getConfidence90Upper() + "]");
		System.out.println(
				"   95% Confidence Interval: [" + ci.getConfidence95Lower() + " - " + ci.getConfidence95Upper() + "]");
		System.out.println("=".repeat(100));
		System.out.println("REPORT GENERATION COMPLETED SUCCESSFULLY");
		System.out.println("=".repeat(100) + "\n");
	}

	// Helper class to store dimension raw scores
	private static class DimensionRawScore {
		String dimensionId;
		String dimensionName;
		int rawScore;
		int maxScore;
		String factorId;
		String factorName;
	}
}
