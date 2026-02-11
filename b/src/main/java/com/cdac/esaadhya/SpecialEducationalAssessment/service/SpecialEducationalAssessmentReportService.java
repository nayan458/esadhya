package com.cdac.esaadhya.SpecialEducationalAssessment.service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.PDPageContentStream;
import org.apache.pdfbox.pdmodel.common.PDRectangle;
import org.apache.pdfbox.pdmodel.font.PDFont;
import org.apache.pdfbox.pdmodel.font.PDType1Font;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.SpecialEducationalAssessment.model.SpecialEducationalAssessment;
import com.cdac.esaadhya.SpecialEducationalAssessment.repository.SpecialEducationalAssessmentRepository;

@Service
public class SpecialEducationalAssessmentReportService {

	@Autowired
	private SpecialEducationalAssessmentRepository assessmentRepository;

	private static final float MARGIN = 50;
	private static final float TABLE_WIDTH = PDRectangle.A4.getWidth() - (2 * MARGIN);
	private static final float ROW_HEIGHT = 30;
	private static final float HEADER_HEIGHT = 35;
	private static final float SECTION_HEADER_HEIGHT = 28;
	private static final float CELL_PADDING = 8;
	private static final float FONT_SIZE = 10;
	private static final float HEADER_FONT_SIZE = 12;
	private static final float SECTION_FONT_SIZE = 11;

	// Helper class to manage content stream and pagination
	private static class PageManager {
		private PDDocument document;
		private PDPageContentStream contentStream;
		private float yPosition;
		private PDPage currentPage;

		public PageManager(PDDocument document) throws IOException {
			this.document = document;
			createNewPage();
		}

		public void createNewPage() throws IOException {
			if (contentStream != null) {
				contentStream.close();
			}
			currentPage = new PDPage(PDRectangle.A4);
			document.addPage(currentPage);
			contentStream = new PDPageContentStream(document, currentPage);
			yPosition = currentPage.getMediaBox().getHeight() - MARGIN;
		}

		public void checkSpace(float requiredSpace) throws IOException {
			if (yPosition - requiredSpace < MARGIN + 50) { // Ensure minimum bottom margin
				createNewPage();
			}
		}

		public PDPageContentStream getContentStream() {
			return contentStream;
		}

		public float getYPosition() {
			return yPosition;
		}

		public void setYPosition(float yPosition) {
			this.yPosition = yPosition;
		}

		public void close() throws IOException {
			if (contentStream != null) {
				contentStream.close();
			}
		}
	}

	public byte[] generateSpecialEducationAssessmentReport(String childId, String childName) throws Exception {
		PDDocument document = null;
		PageManager pageManager = null;

		try {
			System.out.println("Starting report generation for childId: " + childId);

			Optional<SpecialEducationalAssessment> assessmentOptional = assessmentRepository.findByChildId(childId);

			if (!assessmentOptional.isPresent()) {
				throw new RuntimeException("Assessment not found for child ID: " + childId);
			}

			SpecialEducationalAssessment assessment = assessmentOptional.get();
			System.out.println("Assessment found, creating PDF document");

			document = new PDDocument();
			pageManager = new PageManager(document);

			System.out.println("Drawing title");
			float currentY = drawTitle(pageManager.getContentStream(), pageManager.getYPosition());
			pageManager.setYPosition(currentY);

			System.out.println("Drawing child information");
			currentY = drawChildInformation(pageManager, pageManager.getYPosition(), childName, assessment);
			pageManager.setYPosition(currentY);

			System.out.println("Drawing assessment sections");
			currentY = drawAssessmentSections(pageManager, pageManager.getYPosition(), assessment);
			pageManager.setYPosition(currentY);

			System.out.println("Drawing recommendations");
			currentY = drawRecommendationsSection(pageManager, pageManager.getYPosition(), assessment);
			pageManager.setYPosition(currentY);

			System.out.println("Drawing footer");
			drawFooter(pageManager.getContentStream(), pageManager.getYPosition());

			pageManager.close();

			ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
			document.save(byteArrayOutputStream);
			document.close();

			System.out.println("PDF generation completed successfully");
			return byteArrayOutputStream.toByteArray();

		} catch (Exception e) {
			System.err.println("Error generating PDF report: " + e.getMessage());
			e.printStackTrace();

			// Clean up resources in case of error
			try {
				if (pageManager != null) {
					pageManager.close();
				}
				if (document != null) {
					document.close();
				}
			} catch (IOException ioException) {
				System.err.println("Error closing resources: " + ioException.getMessage());
			}

			throw e;
		}
	}

	public byte[] generateSpecialEducationAssessmentReport(String childId, // MongoDB _id (to fetch assessment data)
			String childName, // Child name
			String registrationNo // ✅ Registration number (for display)
	) throws Exception {

		PDDocument document = null;
		PageManager pageManager = null;

		try {
			System.out.println("Starting report generation for childId: " + childId);

			Optional<SpecialEducationalAssessment> assessmentOptional = assessmentRepository.findByChildId(childId);

			if (!assessmentOptional.isPresent()) {
				throw new RuntimeException("Assessment not found for child ID: " + childId);
			}

			SpecialEducationalAssessment assessment = assessmentOptional.get();
			System.out.println("Assessment found, creating PDF document");

			document = new PDDocument();
			pageManager = new PageManager(document);

			System.out.println("Drawing title");
			float currentY = drawTitle(pageManager.getContentStream(), pageManager.getYPosition());
			pageManager.setYPosition(currentY);

			System.out.println("Drawing child information");
			// ✅ Pass registrationNo instead of childId for display
			currentY = drawChildInformation(pageManager, pageManager.getYPosition(), childName, registrationNo, // ✅
																												// Display
																												// registration
																												// number
					assessment);
			pageManager.setYPosition(currentY);

			System.out.println("Drawing assessment sections");
			currentY = drawAssessmentSections(pageManager, pageManager.getYPosition(), assessment);
			pageManager.setYPosition(currentY);

			System.out.println("Drawing recommendations");
			currentY = drawRecommendationsSection(pageManager, pageManager.getYPosition(), assessment);
			pageManager.setYPosition(currentY);

			System.out.println("Drawing footer");
			drawFooter(pageManager.getContentStream(), pageManager.getYPosition());

			pageManager.close();

			ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
			document.save(byteArrayOutputStream);
			document.close();

			System.out.println("PDF generation completed successfully");
			return byteArrayOutputStream.toByteArray();

		} catch (Exception e) {
			System.err.println("Error generating PDF report: " + e.getMessage());
			e.printStackTrace();

			// Clean up resources
			try {
				if (pageManager != null)
					pageManager.close();
				if (document != null)
					document.close();
			} catch (IOException ioException) {
				System.err.println("Error closing resources: " + ioException.getMessage());
			}

			throw e;
		}
	}

	private float drawChildInformation(PageManager pageManager, float yPosition, String childName,
			String registrationNo, // ✅ Add registration number parameter
			SpecialEducationalAssessment assessment) throws IOException {

		// Child information table
		float[] columnWidths = { TABLE_WIDTH / 2, TABLE_WIDTH / 2 };

		// Check space for section header
		pageManager.checkSpace(SECTION_HEADER_HEIGHT + 20);
		yPosition = pageManager.getYPosition();

		// Header
		drawSectionHeader(pageManager.getContentStream(), MARGIN, yPosition, TABLE_WIDTH, "Child Information");
		yPosition -= SECTION_HEADER_HEIGHT;
		pageManager.setYPosition(yPosition);

		// ✅ Child details with registration number
		String[][] childDetails = { { "Child Name", childName != null ? childName : "N/A" },
				{ "Registration Number", registrationNo != null ? registrationNo : "N/A" }, // ✅ Display reg number
				{ "Assessment Date", LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd-MM-yyyy")) },
				{ "Report Generated",
						LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss")) } };

		for (String[] detail : childDetails) {
			float cellHeight = calculateRequiredHeight(detail[1], columnWidths[1] - (2 * CELL_PADDING));
			float finalRowHeight = Math.max(ROW_HEIGHT, cellHeight);

			pageManager.checkSpace(finalRowHeight);
			yPosition = pageManager.getYPosition();

			// Draw label cell
			drawTableCell(pageManager.getContentStream(), MARGIN, yPosition, columnWidths[0], finalRowHeight, detail[0],
					false, false, true);

			// Draw value cell
			drawTableCell(pageManager.getContentStream(), MARGIN + columnWidths[0], yPosition, columnWidths[1],
					finalRowHeight, detail[1], false, false, false);

			yPosition -= finalRowHeight;
			pageManager.setYPosition(yPosition);
		}

		return yPosition - 20;
	}

	private float drawTitle(PDPageContentStream contentStream, float yPosition) throws IOException {
		// Reset colors before starting
		contentStream.setNonStrokingColor(0f, 0f, 0f);

		contentStream.beginText();
		contentStream.setFont(PDType1Font.HELVETICA_BOLD, 18);
		contentStream.newLineAtOffset(MARGIN, yPosition);
		contentStream.showText("Special Educational Assessment Report");
		contentStream.endText();

		// Draw underline
		contentStream.setStrokingColor(0f, 0.4f, 0.6f);
		contentStream.setLineWidth(2);
		contentStream.moveTo(MARGIN, yPosition - 5);
		contentStream.lineTo(MARGIN + 350, yPosition - 5);
		contentStream.stroke();

		// Reset stroke color
		contentStream.setStrokingColor(0f, 0f, 0f);

		return yPosition - 40;
	}

	private float drawChildInformation(PageManager pageManager, float yPosition, String childName,
			SpecialEducationalAssessment assessment) throws IOException {
		// Child information table
		float[] columnWidths = { TABLE_WIDTH / 2, TABLE_WIDTH / 2 };

		// Check space for section header
		pageManager.checkSpace(SECTION_HEADER_HEIGHT + 20);
		yPosition = pageManager.getYPosition();

		// Header
		drawSectionHeader(pageManager.getContentStream(), MARGIN, yPosition, TABLE_WIDTH, "Child Information");
		yPosition -= SECTION_HEADER_HEIGHT;
		pageManager.setYPosition(yPosition);
		// Child details
		String[][] childDetails = { { "Child Name", childName != null ? childName : "N/A" },
				{ "Child ID", assessment.getChildId() != null ? assessment.getChildId() : "N/A" },
				{ "Assessment Date", LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd-MM-yyyy")) },
				{ "Report Generated",
						LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss")) } };

		for (String[] detail : childDetails) {
			float cellHeight = calculateRequiredHeight(detail[1], columnWidths[1] - (2 * CELL_PADDING));
			float finalRowHeight = Math.max(ROW_HEIGHT, cellHeight);

			pageManager.checkSpace(finalRowHeight);
			yPosition = pageManager.getYPosition();

			// Draw label cell
			drawTableCell(pageManager.getContentStream(), MARGIN, yPosition, columnWidths[0], finalRowHeight, detail[0],
					false, false, true);

			// Draw value cell
			drawTableCell(pageManager.getContentStream(), MARGIN + columnWidths[0], yPosition, columnWidths[1],
					finalRowHeight, detail[1], false, false, false);

			yPosition -= finalRowHeight;
			pageManager.setYPosition(yPosition);
		}

		return yPosition - 20;
	}

	private float drawAssessmentSections(PageManager pageManager, float yPosition,
			SpecialEducationalAssessment assessment) throws IOException {

		// Define assessment sections with their fields
		Map<String, Map<String, String>> sections = createAssessmentSections(assessment);

		float[] columnWidths = { TABLE_WIDTH * 0.4f, TABLE_WIDTH * 0.6f };

		for (Map.Entry<String, Map<String, String>> section : sections.entrySet()) {
			// Check space for section header
			pageManager.checkSpace(SECTION_HEADER_HEIGHT + 50);
			yPosition = pageManager.getYPosition();

			// Draw section header
			drawSectionHeader(pageManager.getContentStream(), MARGIN, yPosition, TABLE_WIDTH, section.getKey());
			yPosition -= SECTION_HEADER_HEIGHT;
			pageManager.setYPosition(yPosition); // <- This line ensures proper y-position tracking

			// Draw section items
			for (Map.Entry<String, String> item : section.getValue().entrySet()) {
				float cellHeight = calculateRequiredHeight(item.getValue(), columnWidths[1] - (2 * CELL_PADDING));
				float finalRowHeight = Math.max(ROW_HEIGHT, cellHeight);

				pageManager.checkSpace(finalRowHeight);
				yPosition = pageManager.getYPosition();

				// Draw field name
				drawTableCell(pageManager.getContentStream(), MARGIN, yPosition, columnWidths[0], finalRowHeight,
						item.getKey(), false, false, true);

				// Draw field value
				drawTableCell(pageManager.getContentStream(), MARGIN + columnWidths[0], yPosition, columnWidths[1],
						finalRowHeight, item.getValue(), false, false, false);

				yPosition -= finalRowHeight;
				pageManager.setYPosition(yPosition);
			}

			yPosition -= 15; // Space between sections
			pageManager.setYPosition(yPosition);
		}

		return yPosition;
	}

	private float drawRecommendationsSection(PageManager pageManager, float yPosition,
			SpecialEducationalAssessment assessment) throws IOException {
		pageManager.checkSpace(200);
		yPosition = pageManager.getYPosition();

		// Recommendations section
		drawSectionHeader(pageManager.getContentStream(), MARGIN, yPosition, TABLE_WIDTH, "Additional Information");
		yPosition -= SECTION_HEADER_HEIGHT;

		String[][] additionalInfo = {
				{ "Recommendations",
						assessment.getRecommendations() != null ? assessment.getRecommendations()
								: "No recommendations provided" },
				{ "Special Educator Signature",
						assessment.getsignatureSE() != null ? assessment.getsignatureSE() : "N/A" },
				{ "Other Notes", assessment.getOther() != null ? assessment.getOther() : "No additional notes" } };

		for (String[] info : additionalInfo) {
			float cellHeight = calculateRequiredHeight(info[1], TABLE_WIDTH - (2 * CELL_PADDING));
			float finalRowHeight = Math.max(ROW_HEIGHT * 1.5f, cellHeight);

			pageManager.checkSpace(finalRowHeight);
			yPosition = pageManager.getYPosition();

			drawTableCell(pageManager.getContentStream(), MARGIN, yPosition, TABLE_WIDTH, finalRowHeight,
					info[0] + ": " + info[1], false, false, false);

			yPosition -= finalRowHeight;
			pageManager.setYPosition(yPosition);
		}

		return yPosition;
	}

	private void drawFooter(PDPageContentStream contentStream, float yPosition) throws IOException {
		// Reset colors before drawing footer
		contentStream.setNonStrokingColor(0f, 0f, 0f);

		contentStream.beginText();
		contentStream.setFont(PDType1Font.HELVETICA, 8);
		contentStream.newLineAtOffset(MARGIN, 30);
		contentStream.showText("This report is computer generated and contains confidential information.");
		contentStream.endText();
	}

	private Map<String, Map<String, String>> createAssessmentSections(SpecialEducationalAssessment assessment) {
		Map<String, Map<String, String>> sections = new LinkedHashMap<>();

		try {
			// Daily Living Skills
			Map<String, String> dailyLiving = new LinkedHashMap<>();
			dailyLiving.put("Eating", assessment.getEating() != null ? assessment.getEating() : "N/A");
			dailyLiving.put("Drinking", assessment.getDrinking() != null ? assessment.getDrinking() : "N/A");
			dailyLiving.put("Toilet Habits",
					assessment.getToiletHabits() != null ? assessment.getToiletHabits() : "N/A");
			dailyLiving.put("Brushing", assessment.getBrushing() != null ? assessment.getBrushing() : "N/A");
			dailyLiving.put("Bathing", assessment.getBathing() != null ? assessment.getBathing() : "N/A");
			dailyLiving.put("Removing Clothes",
					assessment.getRemovingClothes() != null ? assessment.getRemovingClothes() : "N/A");
			dailyLiving.put("Buttoning/Unbuttoning",
					assessment.getUnbuttoningButtoning() != null ? assessment.getUnbuttoningButtoning() : "N/A");
			dailyLiving.put("Wearing Shoes",
					assessment.getWearingShoes() != null ? assessment.getWearingShoes() : "N/A");
			dailyLiving.put("Grooming", assessment.getGrooming() != null ? assessment.getGrooming() : "N/A");
			sections.put("Daily Living Skills", dailyLiving);

			// Motor & Sensory Skills
			Map<String, String> motorSensory = new LinkedHashMap<>();
			motorSensory.put("Gross Motor", assessment.getGrossMotor() != null ? assessment.getGrossMotor() : "N/A");
			motorSensory.put("Fine Motor", assessment.getFineMotor() != null ? assessment.getFineMotor() : "N/A");
			motorSensory.put("Sensory", assessment.getSensory() != null ? assessment.getSensory() : "N/A");
			sections.put("Motor & Sensory Skills", motorSensory);

			// Communication & Social Skills
			Map<String, String> communication = new LinkedHashMap<>();
			communication.put("Language Communication",
					assessment.getLanguageCommunication() != null ? assessment.getLanguageCommunication() : "N/A");
			communication.put("Social Behavior",
					assessment.getSocialBehavior() != null ? assessment.getSocialBehavior() : "N/A");
			communication.put("Mobility in Neighborhood",
					assessment.getMobilityNeighborhood() != null ? assessment.getMobilityNeighborhood() : "N/A");
			sections.put("Communication & Social Skills", communication);

			// Cognitive Skills
			Map<String, String> cognitive = new LinkedHashMap<>();
			cognitive.put("Attention", assessment.getAttention() != null ? assessment.getAttention() : "N/A");
			cognitive.put("Identification of Familiar Objects",
					assessment.getIdentificationFamiliar() != null ? assessment.getIdentificationFamiliar() : "N/A");
			cognitive.put("Use of Familiar Objects",
					assessment.getUseFamiliarObjects() != null ? assessment.getUseFamiliarObjects() : "N/A");
			cognitive.put("Following Instructions",
					assessment.getFollowingInstructions() != null ? assessment.getFollowingInstructions() : "N/A");
			cognitive.put("Awareness of Hazards",
					assessment.getAwarenessHazards() != null ? assessment.getAwarenessHazards() : "N/A");
			sections.put("Cognitive Skills", cognitive);

			// Concept Understanding
			Map<String, String> concepts = new LinkedHashMap<>();
			concepts.put("Color Concept", assessment.getConceptColor() != null ? assessment.getConceptColor() : "N/A");
			concepts.put("Size Concept", assessment.getConceptSize() != null ? assessment.getConceptSize() : "N/A");
			concepts.put("Gender Concept", assessment.getConceptSex() != null ? assessment.getConceptSex() : "N/A");
			concepts.put("Shape Concept", assessment.getConceptShape() != null ? assessment.getConceptShape() : "N/A");
			concepts.put("Number Concept",
					assessment.getConceptNumber() != null ? assessment.getConceptNumber() : "N/A");
			concepts.put("Time Concept", assessment.getConceptTime() != null ? assessment.getConceptTime() : "N/A");
			concepts.put("Money Concept", assessment.getConceptMoney() != null ? assessment.getConceptMoney() : "N/A");
			sections.put("Concept Understanding", concepts);

			// Academic Skills
			Map<String, String> academic = new LinkedHashMap<>();
			academic.put("Reading", assessment.getReading() != null ? assessment.getReading() : "N/A");
			academic.put("Writing", assessment.getWriting() != null ? assessment.getWriting() : "N/A");
			academic.put("Arithmetic", assessment.getArithmetic() != null ? assessment.getArithmetic() : "N/A");
			academic.put("Prevocational Ability",
					assessment.getPrevocationalAbility() != null ? assessment.getPrevocationalAbility() : "N/A");
			sections.put("Academic Skills", academic);

			// Behavioral Assessment
			Map<String, String> behavioral = new LinkedHashMap<>();
			behavioral.put("Items of Interest",
					assessment.getItemInterest() != null ? assessment.getItemInterest() : "N/A");
			behavioral.put("Items of Dislike",
					assessment.getItemDislike() != null ? assessment.getItemDislike() : "N/A");
			behavioral.put("Behavior Problems",
					assessment.getBehaviorProblems() != null ? assessment.getBehaviorProblems() : "N/A");
			sections.put("Behavioral Assessment", behavioral);

		} catch (Exception e) {
			System.err.println("Error creating assessment sections: " + e.getMessage());
			e.printStackTrace();
		}

		return sections;
	}

	private void drawSectionHeader(PDPageContentStream contentStream, float x, float y, float width, String text)
			throws IOException {
		// Save current graphics state
		contentStream.saveGraphicsState();

		// Calculate header rectangle position
		float headerTop = y;
		float headerBottom = y - SECTION_HEADER_HEIGHT;

		// Draw header background
		contentStream.setNonStrokingColor(0.2f, 0.4f, 0.6f);
		contentStream.addRect(x, headerBottom, width, SECTION_HEADER_HEIGHT);
		contentStream.fill();

		// Draw border
		contentStream.setStrokingColor(0f, 0f, 0f);
		contentStream.setLineWidth(1);
		contentStream.addRect(x, headerBottom, width, SECTION_HEADER_HEIGHT);
		contentStream.stroke();

		// Draw text - center vertically in the header
		contentStream.beginText();
		contentStream.setNonStrokingColor(1f, 1f, 1f);
		contentStream.setFont(PDType1Font.HELVETICA_BOLD, SECTION_FONT_SIZE);
		float textWidth = (PDType1Font.HELVETICA_BOLD.getStringWidth(text) / 1000) * SECTION_FONT_SIZE;
		float textX = x + (width - textWidth) / 2;
		float textY = headerBottom + (SECTION_HEADER_HEIGHT - SECTION_FONT_SIZE) / 2 + 2;
		contentStream.newLineAtOffset(textX, textY);
		contentStream.showText(text);
		contentStream.endText();

		// Restore graphics state
		contentStream.restoreGraphicsState();
	}

	private void drawTableCell(PDPageContentStream contentStream, float x, float y, float width, float height,
			String text, boolean isHeader, boolean centerText, boolean isBold) throws IOException {

		// Save graphics state
		contentStream.saveGraphicsState();

		// Calculate cell rectangle position
		float cellTop = y;
		float cellBottom = y - height;

		// Fill cell background if bold
		if (isBold) {
			contentStream.setNonStrokingColor(0.95f, 0.95f, 0.95f);
			contentStream.addRect(x, cellBottom, width, height);
			contentStream.fill();
		}

		// Draw cell border
		contentStream.setStrokingColor(0.5f, 0.5f, 0.5f);
		contentStream.setLineWidth(0.5f);
		contentStream.addRect(x, cellBottom, width, height);
		contentStream.stroke();

		// Reset color for text
		contentStream.setNonStrokingColor(0f, 0f, 0f);

		if (text == null || text.trim().isEmpty()) {
			text = "N/A";
		}

		// Calculate available width for text
		float availableWidth = width - (2 * CELL_PADDING);
		List<String> lines = wrapText(text, availableWidth);

		// Start text from top of cell with padding
		float textY = cellTop - CELL_PADDING - FONT_SIZE;
		PDFont font = (isHeader || isBold) ? PDType1Font.HELVETICA_BOLD : PDType1Font.HELVETICA;

		for (String line : lines) {
			if (textY < cellBottom + CELL_PADDING)
				break; // Prevent text overflow

			contentStream.beginText();
			contentStream.setFont(font, FONT_SIZE);

			float textWidth = (font.getStringWidth(line) / 1000) * FONT_SIZE;
			float textX = centerText ? x + ((width - textWidth) / 2) : x + CELL_PADDING;

			contentStream.newLineAtOffset(textX, textY);
			contentStream.showText(line);
			contentStream.endText();

			textY -= (FONT_SIZE + 2);
		}

		// Restore graphics state
		contentStream.restoreGraphicsState();
	}

	private List<String> wrapText(String text, float maxWidth) throws IOException {
		List<String> lines = new ArrayList<>();
		if (text == null || text.trim().isEmpty()) {
			lines.add("N/A");
			return lines;
		}

		PDFont font = PDType1Font.HELVETICA;
		String[] words = text.split("\\s+");
		StringBuilder currentLine = new StringBuilder();
		float currentWidth = 0;

		for (String word : words) {
			float wordWidth = (font.getStringWidth(word) / 1000) * FONT_SIZE;
			float spaceWidth = (font.getStringWidth(" ") / 1000) * FONT_SIZE;

			if (currentWidth + wordWidth + (currentLine.length() > 0 ? spaceWidth : 0) <= maxWidth) {
				if (currentLine.length() > 0) {
					currentLine.append(" ");
					currentWidth += spaceWidth;
				}
				currentLine.append(word);
				currentWidth += wordWidth;
			} else {
				if (currentLine.length() > 0) {
					lines.add(currentLine.toString());
				}

				// Handle case where single word is longer than maxWidth
				if (wordWidth > maxWidth) {
					String remainingWord = word;
					while (remainingWord.length() > 0) {
						int splitIndex = findSplitIndex(remainingWord, maxWidth, font);
						if (splitIndex == 0)
							splitIndex = 1;

						String splitWord = remainingWord.substring(0, splitIndex);
						lines.add(splitWord);
						remainingWord = remainingWord.substring(splitIndex);
					}
					currentLine = new StringBuilder();
					currentWidth = 0;
				} else {
					currentLine = new StringBuilder(word);
					currentWidth = wordWidth;
				}
			}
		}

		if (currentLine.length() > 0) {
			lines.add(currentLine.toString());
		}

		return lines;
	}

	private int findSplitIndex(String word, float maxWidth, PDFont font) throws IOException {
		int left = 0;
		int right = word.length();

		while (left < right) {
			int mid = (left + right + 1) / 2;
			float width = (font.getStringWidth(word.substring(0, mid)) / 1000) * FONT_SIZE;

			if (width <= maxWidth) {
				left = mid;
			} else {
				right = mid - 1;
			}
		}

		return left;
	}

	private float calculateRequiredHeight(String text, float maxWidth) throws IOException {
		if (text == null || text.trim().isEmpty()) {
			return ROW_HEIGHT;
		}

		List<String> lines = wrapText(text, maxWidth);
		return Math.max(ROW_HEIGHT, (lines.size() * (FONT_SIZE + 2)) + (2 * CELL_PADDING));
	}
}