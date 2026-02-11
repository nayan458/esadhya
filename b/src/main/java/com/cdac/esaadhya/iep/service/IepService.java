package com.cdac.esaadhya.iep.service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.PDPageContentStream;
import org.apache.pdfbox.pdmodel.common.PDRectangle;
import org.apache.pdfbox.pdmodel.font.PDFont;
import org.apache.pdfbox.pdmodel.font.PDType1Font;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.iep.model.IepPartA;
import com.cdac.esaadhya.iep.model.IepPartB;
import com.cdac.esaadhya.iep.model.IepSubtasks;
import com.cdac.esaadhya.iep.model.Iep_taskanalysisRecord;
import com.cdac.esaadhya.iep.repository.IepPartARepository;
import com.cdac.esaadhya.iep.repository.IepPartBRepository;
import com.cdac.esaadhya.iep.repository.IepSubtasksRepository;
import com.cdac.esaadhya.iep.repository.Iep_taskAnalysisrecordRepository;

@Service
public class IepService {

	@Autowired
	private IepPartARepository iepPartARepository;

	@Autowired
	private IepPartBRepository iepPartBRepository;

	@Autowired
	IepSubtasksRepository iepsubtaskrepository;

	@Autowired
	private Iep_taskAnalysisrecordRepository sessionRepository;

	// PDF Generation Constants
	private static final float MARGIN = 50;
	private static final float TABLE_WIDTH = PDRectangle.A4.getWidth() - (2 * MARGIN);
	private static final float ROW_HEIGHT = 20;
	private static final float HEADER_HEIGHT = 25;
	private static final float CELL_PADDING = 5;
	private static final float FONT_SIZE = 10;

	public byte[] generateIepPartAReport(String childId) throws Exception {
		System.out.println("📄 Generating IEP Part A report for childId: " + childId);

		// ✅ Changed from registrationNo to childId
		IepPartA iepPartA = iepPartARepository.findByChildId(childId);

		if (iepPartA == null) {
			throw new RuntimeException("IEP Part A record not found for childId: " + childId);
		}

		List<IepPartB> iepPartBList = iepPartBRepository.findByChildId(childId);
		List<IepSubtasks> iepsubtasks = iepsubtaskrepository.findByChildId(childId);

		PDDocument document = new PDDocument();
		PDPage page = new PDPage(PDRectangle.A4);
		document.addPage(page);

		PDPageContentStream contentStream = new PDPageContentStream(document, page);

		// Draw title
		float yPosition = page.getMediaBox().getHeight() - MARGIN;

		contentStream.beginText();
		contentStream.setFont(PDType1Font.HELVETICA_BOLD, 16);
		contentStream.newLineAtOffset(MARGIN, yPosition);
		contentStream.showText("IEP Part A Report");
		contentStream.endText();

		yPosition -= 30;

		// Add IEP Part A details
		String[][] iepDetails = { { "Child ID", ": " + iepPartA.getChildId() }, // Changed label
				{ "Date of ITP", ": " + formatDate(iepPartA.getDateofitp()) },
				{ "Mother Tongue", ": " + iepPartA.getMothertounge() },
				{ "Significant Information", ": " + iepPartA.getSignificantinformation() },
				{ "Associated Condition", ": " + iepPartA.getAssociatedcondition() },
				{ "Referral to Services", ": " + iepPartA.getRefferaltoservices() },
				{ "Date of Filing ITP", ": " + iepPartA.getDateoffilingitp() } };

		float labelWidth = 200; // Increased width for longer labels
		float valueWidth = PDRectangle.A4.getWidth() - (2 * MARGIN) - labelWidth - 10;

		for (String[] detail : iepDetails) {
			// Draw label
			contentStream.beginText();
			contentStream.setFont(PDType1Font.HELVETICA_BOLD, 11);
			contentStream.newLineAtOffset(MARGIN, yPosition);
			contentStream.showText(detail[0]);
			contentStream.endText();

			// Draw value
			contentStream.beginText();
			contentStream.setFont(PDType1Font.HELVETICA, 11);
			contentStream.newLineAtOffset(MARGIN + labelWidth, yPosition);
			contentStream.showText(detail[1]);
			contentStream.endText();

			yPosition -= 20;
		}

		yPosition -= 20;

		// Draw Annual Goals Section Header
		contentStream.beginText();
		contentStream.setFont(PDType1Font.HELVETICA_BOLD, 14);
		contentStream.newLineAtOffset(MARGIN, yPosition);
		contentStream.showText("Annual Goals");
		contentStream.endText();

		yPosition -= 25;

		// Table column widths
		float[] columnWidths = { 100f, 150f, 250f };
		String[] headers = { "Domain", "Annual Goal", "Short-term Goals" };

		// Draw table headers
		yPosition = drawTableHeaders(contentStream, yPosition, columnWidths, headers);

		// Draw table rows for annual goals
		for (IepPartA.AnnualGoal goal : iepPartA.getAnnualGoals()) {
			// Prepare short-term goals as a single string
			String shortTermGoalsText = goal.getShorttermgoal().entrySet().stream()
					.filter(entry -> entry.getKey() != null).map(entry -> entry.getKey())
					.collect(Collectors.joining("\n"));

			// Draw table row
			yPosition = drawTableRow(contentStream, yPosition, columnWidths,
					new String[] { goal.getDomain(), goal.getAnnualGoal(), shortTermGoalsText });
		}

		yPosition -= 30;
		// subtasks
		float[] columnWidthsS = { 100f, 130f, 200f, 90f };
		String[] headersS = { "Domain", "Annual Goal", "Short-term Goal", "Subgoals" };

		yPosition = drawTableHeaders(contentStream, yPosition, columnWidthsS, headersS);

		for (IepSubtasks iepsub : iepsubtasks) {
			String subgoals = iepsub.getSubtasks().stream().collect(Collectors.joining("\n"));

			yPosition = drawTableRow(contentStream, yPosition, columnWidthsS,
					new String[] { iepsub.getDomain(), iepsub.getAnnualgoal(), iepsub.getShorttermgoal(), subgoals });
		}

		yPosition -= 30;

		// Iep part B

		yPosition -= 30;
		contentStream.beginText();
		contentStream.setFont(PDType1Font.HELVETICA_BOLD, 14);
		contentStream.newLineAtOffset(MARGIN, yPosition);
		contentStream.showText("IEP Part B Details");
		contentStream.endText();

		yPosition -= 25;

		// Iterate through IEP Part B records
		for (int index = 0; index < iepPartBList.size(); index++) {
			IepPartB iepPartB = iepPartBList.get(index);

			// Check if we need a new page
			if (yPosition < 250) {
				contentStream.close();
				page = new PDPage(PDRectangle.A4);
				document.addPage(page);
				contentStream = new PDPageContentStream(document, page);
				yPosition = page.getMediaBox().getHeight() - MARGIN;
			}

			// If multiple records, add a record number
			if (iepPartBList.size() > 1) {
				contentStream.beginText();
				contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
				contentStream.newLineAtOffset(MARGIN, yPosition);
				contentStream.showText("Record " + (index + 1));
				contentStream.endText();
				yPosition -= 20;
			}

			// Prepare IEP Part B details
			String[][] iepPartBDetails = {
					{ "ITP No", ": " + (iepPartB.getItpno() != null ? iepPartB.getItpno() : "N/A") },
					{ "Date of Programming", ": " + formatDate(iepPartB.getDateofprogramming()) },
					{ "Date of Evaluation", ": " + formatDate(iepPartB.getDateofevaluation()) },
					{ "Person Responsible", ": "
							+ (iepPartB.getPersonresponsible() != null ? iepPartB.getPersonresponsible() : "N/A") },
					{ "Domain", ": " + (iepPartB.getDomain() != null ? iepPartB.getDomain() : "N/A") },
					{ "Short-term Goal",
							": " + (iepPartB.getShorttermgoal() != null ? iepPartB.getShorttermgoal() : "N/A") },
					{ "Annual Goal", ": " + (iepPartB.getAnnualgoal() != null ? iepPartB.getAnnualgoal() : "N/A") },
					{ "Present Functioning Level",
							": " + (iepPartB.getPresentfunctioninglevel() != null
									? iepPartB.getPresentfunctioninglevel()
									: "N/A") },
					{ "Specific Objectives", ": "
							+ (iepPartB.getSpecificobjectives() != null ? iepPartB.getSpecificobjectives() : "N/A") },
					{ "Material Needed",
							": " + (iepPartB.getMaterialneeded() != null ? iepPartB.getMaterialneeded() : "N/A") },
					{ "Procedure", ": " + (iepPartB.getProcedure() != null ? iepPartB.getProcedure() : "N/A") },
					{ "Reinforcement",
							": " + (iepPartB.getReinforcement() != null ? iepPartB.getReinforcement() : "N/A") },
					{ "Evaluation", ": " + (iepPartB.getEvaluation() != null ? iepPartB.getEvaluation() : "N/A") },
					{ "Subtask Set", ": " + (iepPartB.getSubtasksetted() ? "Yes" : "No") } };

			labelWidth = 200; // Increased width for longer labels
			valueWidth = PDRectangle.A4.getWidth() - (2 * MARGIN) - labelWidth - 10;

			for (String[] detail : iepPartBDetails) {
				// Draw label
				contentStream.beginText();
				contentStream.setFont(PDType1Font.HELVETICA_BOLD, 11);
				contentStream.newLineAtOffset(MARGIN, yPosition);
				contentStream.showText(detail[0]);
				contentStream.endText();

				// Draw value with text wrapping
				List<String> wrappedText = wrapText(detail[1], valueWidth, PDType1Font.HELVETICA, 11);

				float currentY = yPosition;
				for (String line : wrappedText) {
					contentStream.beginText();
					contentStream.setFont(PDType1Font.HELVETICA, 11);
					contentStream.newLineAtOffset(MARGIN + labelWidth, currentY);
					contentStream.showText(line);
					contentStream.endText();

					currentY -= 15;
				}

				yPosition -= Math.max(20, (wrappedText.size() * 15));
			}

			// Add some spacing between records
			yPosition -= 20;
		}

		page = new PDPage(PDRectangle.A4);

		// Add report generation timestamp
		contentStream.beginText();
		contentStream.setFont(PDType1Font.HELVETICA, 9);
		contentStream.newLineAtOffset(MARGIN, yPosition - 14);
		contentStream.showText("Report generated on: "
				+ LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm:ss")));
		contentStream.endText();

		contentStream.close();

		ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
		document.save(byteArrayOutputStream);
		document.close();

		return byteArrayOutputStream.toByteArray();
	}

	// Method to draw table headers
	private float drawTableHeaders(PDPageContentStream contentStream, float yPosition, float[] columnWidths,
			String[] headers) throws IOException {
		float xPosition = MARGIN;

		for (int i = 0; i < headers.length; i++) {
			// Draw cell border
			contentStream.setStrokingColor(0f, 0f, 0f);
			contentStream.addRect(xPosition, yPosition, columnWidths[i], -HEADER_HEIGHT);
			contentStream.stroke();

			// Fill header with color
			contentStream.setNonStrokingColor(0f, 0.5f, 0.5f);
			contentStream.addRect(xPosition, yPosition, columnWidths[i], -HEADER_HEIGHT);
			contentStream.fill();

			// Add header text
			contentStream.beginText();
			contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
			contentStream.setNonStrokingColor(0f, 0f, 0f);

			// Calculate text width to center
			float textWidth = (PDType1Font.HELVETICA_BOLD.getStringWidth(headers[i]) / 1000) * 12;
			float centerX = xPosition + (columnWidths[i] - textWidth) / 2;

			contentStream.newLineAtOffset(centerX, yPosition - HEADER_HEIGHT + 7);
			contentStream.showText(headers[i]);
			contentStream.endText();

			xPosition += columnWidths[i];
		}

		return yPosition - HEADER_HEIGHT;
	}

	// Method to draw table rows
	private float drawTableRow(PDPageContentStream contentStream, float yPosition, float[] columnWidths,
			String[] rowData) throws IOException {
		float xPosition = MARGIN;

		// Calculate row height based on content
		float rowHeight = calculateRowHeight(rowData, columnWidths);

		for (int i = 0; i < rowData.length; i++) {
			// Draw cell border
			contentStream.setStrokingColor(0f, 0f, 0f);
			contentStream.addRect(xPosition, yPosition, columnWidths[i], -rowHeight);
			contentStream.stroke();

			// Add cell text with word wrapping
			List<String> wrappedText = wrapText(rowData[i], columnWidths[i] - (2 * CELL_PADDING), PDType1Font.HELVETICA,
					FONT_SIZE);

			float textY = yPosition - CELL_PADDING - FONT_SIZE;
			for (String line : wrappedText) {
				contentStream.beginText();
				contentStream.setFont(PDType1Font.HELVETICA, FONT_SIZE);
				contentStream.newLineAtOffset(xPosition + CELL_PADDING, textY);
				contentStream.showText(line);
				contentStream.endText();

				textY -= (FONT_SIZE + 2);
			}

			xPosition += columnWidths[i];
		}

		return yPosition - rowHeight;
	}

	// Method to calculate row height based on content
	private float calculateRowHeight(String[] rowData, float[] columnWidths) throws IOException {
		float maxHeight = ROW_HEIGHT;

		for (int i = 0; i < rowData.length; i++) {
			List<String> wrappedText = wrapText(rowData[i], columnWidths[i] - (2 * CELL_PADDING), PDType1Font.HELVETICA,
					FONT_SIZE);

			float textHeight = wrappedText.size() * (FONT_SIZE + 2) + (2 * CELL_PADDING);
			maxHeight = Math.max(maxHeight, textHeight);
		}

		return maxHeight;
	}

	// Method to wrap text
	private List<String> wrapText(String text, float maxWidth, PDFont font, float fontSize) throws IOException {
		List<String> lines = new ArrayList<>();
		if (text == null || text.trim().isEmpty()) {
			return lines;
		}

		// Split by newline first to preserve existing line breaks
		String[] initialLines = text.split("\n");

		for (String line : initialLines) {
			// Further process each line for width-based wrapping
			lines.addAll(wrapSingleLine(line, maxWidth, font, fontSize));
		}

		return lines;
	}

	private List<String> wrapSingleLine(String line, float maxWidth, PDFont font, float fontSize) throws IOException {
		List<String> lines = new ArrayList<>();
		if (line == null || line.trim().isEmpty()) {
			return lines;
		}

		String[] words = line.split("\\s+");
		StringBuilder currentLine = new StringBuilder();
		float currentWidth = 0;

		for (String word : words) {
			float wordWidth = (font.getStringWidth(word) / 1000) * fontSize;
			float spaceWidth = (font.getStringWidth(" ") / 1000) * fontSize;

			if (currentWidth + wordWidth + spaceWidth <= maxWidth) {
				currentLine.append(word).append(" ");
				currentWidth += wordWidth + spaceWidth;
			} else {
				if (currentLine.length() > 0) {
					lines.add(currentLine.toString().trim());
				}

				// Handle case where single word is longer than maxWidth
				if (wordWidth > maxWidth) {
					String remainingWord = word;
					while (remainingWord.length() > 0) {
						int splitIndex = findSplitIndex(remainingWord, maxWidth, font, fontSize);
						if (splitIndex == 0)
							splitIndex = 1; // Ensure at least one character

						String splitWord = remainingWord.substring(0, splitIndex);
						lines.add(splitWord);
						remainingWord = remainingWord.substring(splitIndex);
					}
					currentLine = new StringBuilder();
					currentWidth = 0;
				} else {
					currentLine = new StringBuilder(word + " ");
					currentWidth = wordWidth + spaceWidth;
				}
			}
		}

		if (currentLine.length() > 0) {
			lines.add(currentLine.toString().trim());
		}

		return lines;
	}

	// Helper method to find split index for long words
	private int findSplitIndex(String word, float maxWidth, PDFont font, float fontSize) throws IOException {
		int left = 0;
		int right = word.length();

		while (left < right) {
			int mid = (left + right + 1) / 2;
			float width = (font.getStringWidth(word.substring(0, mid)) / 1000) * fontSize;

			if (width <= maxWidth) {
				left = mid;
			} else {
				right = mid - 1;
			}
		}

		return left;
	}

	// Helper method to format dates consistently
	private String formatDate(String dateString) {
		if (dateString == null || dateString.isEmpty()) {
			return "N/A";
		}
		try {
			return LocalDateTime.parse(dateString).format(DateTimeFormatter.ofPattern("dd-MM-yyyy"));
		} catch (Exception e) {
			return dateString;
		}
	}

	// iep task analysis record service
//	public List<Iep_taskanalysisRecord> getSessionsByRegistrationAndGoal(String registrationNo, String shorttermgoal) {
//		return sessionRepository.findByRegistrationNoAndShorttermgoalOrderBySessionDateAsc(registrationNo,
//				shorttermgoal);
//	}
	public List<Iep_taskanalysisRecord> getSessionsByChildIdAndGoal(String childId, String shorttermgoal) {
		return sessionRepository.findByChildIdAndShorttermgoalOrderBySessionDateAsc(childId, shorttermgoal);
	}

	public Iep_taskanalysisRecord submitSession(Iep_taskanalysisRecord session) {
		// Set current time if not provided
		if (session.getSessionDate() == null) {
			session.setSessionDate(LocalDateTime.now());
		}

		// Save to MongoDB
		return sessionRepository.save(session);
	}

}