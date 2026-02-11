package com.cdac.esaadhya.FACP.service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.lang.reflect.Array;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collector;
import java.util.stream.Collectors;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.PDPageContentStream;
import org.apache.pdfbox.pdmodel.common.PDRectangle;
import org.apache.pdfbox.pdmodel.font.PDFont;
import org.apache.pdfbox.pdmodel.font.PDType1Font;
import org.apache.pdfbox.pdmodel.graphics.image.PDImageXObject;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.FACP.model.FACPAssessmentResponse;
import com.cdac.esaadhya.sensory_screening_checklist.model.SensoryScreeningAssessment;
import com.nimbusds.jose.util.ArrayUtils;

@Service
public class FACPAssessmentPDFGenerationService {

    private static final float MARGIN = 40;
    private static final float TABLE_WIDTH = PDRectangle.A4.getWidth() - (2 * MARGIN);
    private static final float ROW_HEIGHT = 25;
    private static final float HEADER_HEIGHT = 30;
    private static final float CELL_PADDING = 5;
    private static final float FONT_SIZE = 9;
    private static final float HEADER_FONT_SIZE = 11;
    private static final float SECTION_TITLE_FONT_SIZE = 14;
    private static final float LINE_HEIGHT = 14f;

    public byte[] generateCompleteFACPAssessmentReportWithMap(String childId, String childName, String groupName,
            String academicYear, List<FACPAssessmentResponse> allAssessmentResponses,
            Map<String, SensoryScreeningAssessment> sectionQuestionMap,
            Map<String, String> sectionNameMap,
            List<String> sortedSectionIds, String childRegistratioNO, String schoolLogo, String schoolName)
            throws Exception {

        if (allAssessmentResponses == null || allAssessmentResponses.isEmpty()) {
            throw new IllegalArgumentException("Assessment responses cannot be null or empty");
        }

        // Additional validation for section maps
        if (sectionQuestionMap == null) {
            throw new IllegalArgumentException("Section question map cannot be null");
        }

        if (sectionNameMap == null) {
            throw new IllegalArgumentException("Section name map cannot be null");
        }

        if (sortedSectionIds == null || sortedSectionIds.isEmpty()) {
            throw new IllegalArgumentException("Sorted section IDs cannot be null or empty");
        }

        PDDocument document = new PDDocument();
        try {
            PDPage page = new PDPage(PDRectangle.A4);
            document.addPage(page);

            PDPageContentStream contentStream = new PDPageContentStream(document, page);
            float yPosition = page.getMediaBox().getHeight() - MARGIN;

            yPosition -= 100;
            String[][] frontpage = {
                    { "Child Registration", ": " + (childRegistratioNO != null ? childRegistratioNO : "N/A") },
                    { "Child Name", ": " + (childName != null ? childName : "N/A") },
                    { "Group Name", ": " + (groupName != null ? groupName : "N/A") },
                    { "Academic Year", ": " + (academicYear != null ? academicYear : "N/A") },

            };
            PDFont font = PDType1Font.HELVETICA_BOLD;
            // Page width
            float pageWidth = page.getMediaBox().getWidth();

            // Text to center
            String schoolText = schoolName.toUpperCase();

            // Calculate text width
            float textWidth = font.getStringWidth(schoolText) / 1000 * FONT_SIZE;

            float pageHeight = page.getMediaBox().getHeight();
            // Font height (for Y center correction)
            float fontHeight = font.getFontDescriptor().getCapHeight() / 1000 * FONT_SIZE;
            // Calculate centered X position
            float centerX = (pageWidth - textWidth) / 2;

            float centerY = (pageHeight / 2) + (fontHeight / 2);

            // Create logo image
            PDImageXObject logoImage = createImageFromBase64(document, schoolLogo);

            // Logo size (adjust as needed)
            float logoWidth = 60;
            float logoHeight = 60;

            // Logo position (left aligned with headings)
            float logoX = MARGIN;
            float logoY = yPosition - logoHeight + 10;

            // Draw logo
            contentStream.drawImage(
                    logoImage,
                    logoX,
                    logoY,
                    logoWidth,
                    logoHeight);

            float labelWidth = 150;

            float textStartX = MARGIN + logoWidth + 20;

            contentStream.beginText();
            contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
            // contentStream.newLineAtOffset(MARGIN + labelWidth - 50, yPosition);
            contentStream.newLineAtOffset(centerX - 20, yPosition);
            contentStream.showText(schoolName.toUpperCase());
            contentStream.endText();
            yPosition -= 30;

            contentStream.beginText();
            contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
            contentStream.newLineAtOffset(MARGIN + labelWidth - 10, yPosition);
            // contentStream.newLineAtOffset(centerX, yPosition);
            contentStream.showText("DEPARTMENT OF SPECIAL EDUCATION");
            contentStream.endText();
            yPosition -= 30;

            contentStream.beginText();
            contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
            contentStream.newLineAtOffset(MARGIN + labelWidth + 20, yPosition);
            // contentStream.newLineAtOffset(centerX, yPosition);
            contentStream.showText("Special Education Center");
            contentStream.endText();
            yPosition -= 30;

            contentStream.beginText();
            contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
            contentStream.newLineAtOffset(MARGIN + labelWidth + 20, yPosition);
            // contentStream.newLineAtOffset(centerX, yPosition);
            contentStream.showText("PROGRESS REPORT");
            contentStream.endText();
            yPosition -= 80;

            for (String[] detail : frontpage) {
                contentStream.beginText();
                contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
                contentStream.newLineAtOffset(MARGIN, yPosition);
                contentStream.showText(detail[0]);
                contentStream.endText();
                if (detail.length > 1) {
                    contentStream.beginText();
                    contentStream.setFont(PDType1Font.HELVETICA, 12);
                    contentStream.newLineAtOffset(MARGIN + labelWidth, yPosition);
                    contentStream.showText(detail[1]);
                    contentStream.endText();
                }

                yPosition -= 30;
            }
            yPosition -= 70;
            contentStream.beginText();
            contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
            contentStream.newLineAtOffset(MARGIN + labelWidth - 50, yPosition);
            contentStream.showText("Based on: The Functional Assessment Checklist-1994");
            contentStream.endText();
            yPosition -= 30;
            contentStream.beginText();
            contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
            contentStream.newLineAtOffset(MARGIN + labelWidth, yPosition);
            contentStream.showText("Department of Special Education");
            contentStream.endText();
            yPosition -= 30;

            PageContext context = new PageContext(contentStream, page, document, yPosition);
            context = createNewPage(context);

            // Add child and report details with null safety
            String year = "Unknown";
            if (!allAssessmentResponses.isEmpty() && allAssessmentResponses.get(0).getTermId() != null) {
                year = calculateYear(allAssessmentResponses.get(0).getTermId());
            }

            String[][] reportDetails = {
                    { "Child Name", ": " + (childName != null ? childName : "N/A") },
                    { "AGE :  7", "SEX: MALE    CLASS:_______" },
                    { "Date of Admission", "_______________" },
                    { "Associated condition (if any):", "_____________________" },
                    { "Identification Mark", "________________________" },
                    { "Name of Parent:", "____________________________" },
                    { "Address:", "__________________________________________________" },
                    { "Telephone:_____________", "Residence:______________   Office:______________" },
                    { "Request Numbers:", "_________________" },
                    { "Report Generated",
                            ": " + LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm:ss")) }
            };

            context.yPosition -= 100;
            for (String[] detail : reportDetails) {
                context.contentStream.beginText();
                context.contentStream.setFont(PDType1Font.HELVETICA, 12);
                context.contentStream.newLineAtOffset(MARGIN, context.yPosition);
                context.contentStream.showText(detail[0]);
                context.contentStream.endText();

                context.contentStream.beginText();
                context.contentStream.setFont(PDType1Font.HELVETICA, 12);
                context.contentStream.newLineAtOffset(MARGIN + labelWidth, context.yPosition);
                context.contentStream.showText(detail[1]);
                context.contentStream.endText();

                context.yPosition -= 30;
            }

            context.yPosition -= 30;
            context = createNewPage(context);
            context.contentStream.beginText();
            context.contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
            context.contentStream.newLineAtOffset(MARGIN + 150, context.yPosition);
            context.contentStream.showText("A WORDS FOR PARENTS");
            context.contentStream.endText();
            context.yPosition -= 30;
            String[] wordtoparent = {
                    "1. This progress report is designed primarily to report the progress of the student both qualitatively and quantitatively in Personal, Social, Academic, Occupational, and Recreational/Leisure time areas. However, scoring in the area of recreation is done based on grading (A, B, C, D, and E), and the keys are provided for the grades.",

                    "2. The progress report will be sent to the parents for their perusal and signature at the end of the I term, II term, and III term. Please ensure that the same is returned on the reopening day after holidays.",

                    "3. Your attention is specially invited to the graphical representation given at the end, which describes the term-wise progress in different areas shown in different colors.",

                    "4. Please note that the promotion of your child to the next class depends on achieving 80% of the activities in a given level."
            };

            for (String detail : wordtoparent) {

                List<String> lines = wrapText(detail, 370, PDType1Font.HELVETICA, FONT_SIZE);
                for (String str : lines) {
                    context.contentStream.beginText();
                    context.contentStream.setFont(PDType1Font.HELVETICA, 12);
                    context.contentStream.newLineAtOffset(MARGIN, context.yPosition);
                    context.contentStream.showText(str);
                    context.contentStream.endText();
                    context.yPosition -= 30;
                }

                context.yPosition -= 30;
            }

            context.yPosition -= 30;
            context = drawCompleteScoreTable(context, allAssessmentResponses, sectionNameMap, sortedSectionIds);

            List<String> mainSections = new ArrayList<>();
            // Add safety check for subList
            int endIndex = Math.min(4, sortedSectionIds.size());
            mainSections.addAll(sortedSectionIds.subList(0, endIndex));

            context = drawGraphicalRepresentation(context, allAssessmentResponses, sectionNameMap, mainSections);

            List<String> levels = Arrays.asList("Entry level", "First Term", "Second Term", "Third Term");

            // Process each section with better error handling
            for (int sectionIndex = 0; sectionIndex < sortedSectionIds.size(); sectionIndex++) {
                String sectionId = sortedSectionIds.get(sectionIndex);

                // Skip if sectionId is null or empty
                if (sectionId == null || sectionId.trim().isEmpty()) {
                    System.out.println("Warning: Skipping null or empty section ID at index " + sectionIndex);
                    continue;
                }

                // Filter responses for current section
                List<FACPAssessmentResponse> filteredResponse = allAssessmentResponses.stream()
                        .filter(response -> response != null && sectionId.equals(response.getSectionid()))
                        .sorted(Comparator.comparingInt(r -> {
                            String termId = r.getTermId();
                            if (termId == null)
                                return 0;
                            try {
                                return Integer.parseInt(termId.replaceAll("\\D+", ""));
                            } catch (NumberFormatException e) {
                                return 0;
                            }
                        }))
                        .collect(Collectors.toList());

                // Get corresponding question response from map
                SensoryScreeningAssessment questionResponse = sectionQuestionMap.get(sectionId);
                String sectionName = sectionNameMap.get(sectionId);

                // Skip if no question response or section name found
                if (questionResponse == null) {
                    System.out.println("Warning: No question response found for section " + sectionId);
                    continue;
                }

                if (sectionName == null) {
                    sectionName = "Unknown Section " + (sectionIndex + 1);
                    System.out.println("Warning: No section name found for section " + sectionId + ", using default");
                }

                // Continue even if no filtered responses - show empty section

                // Sort responses by date and limit to 4
                List<FACPAssessmentResponse> sortedResponses = new ArrayList<>();
                if (!filteredResponse.isEmpty()) {
                    sortedResponses = filteredResponse.stream()
                            .filter(r -> r.getDateofassessment() != null)
                            .sorted(Comparator.comparing(r -> r.getDateofassessment()))
                            .limit(4)
                            .collect(Collectors.toList());
                }

                // START EACH SECTION ON A NEW PAGE
                if (sectionIndex >= 0) {
                    context = createNewPage(context);
                }

                // Draw section title
                context.contentStream.beginText();
                context.contentStream.setFont(PDType1Font.HELVETICA_BOLD, SECTION_TITLE_FONT_SIZE);
                context.contentStream.newLineAtOffset(MARGIN, context.yPosition);
                context.contentStream.showText("Section " + (sectionIndex + 1) + ": " + sectionName);
                context.contentStream.endText();

                context.yPosition -= 25;

                // Add section details
                int questionCount = 0;
                if (questionResponse.getSubsection_details() != null) {
                    questionCount = questionResponse.getSubsection_details().size();
                }

                String[][] sectionDetails = {
                        { "Number of Assessments", ": " + sortedResponses.size() },
                        { "Questions Count", ": " + questionCount }
                };

                for (String[] detail : sectionDetails) {
                    context.contentStream.beginText();
                    context.contentStream.setFont(PDType1Font.HELVETICA_BOLD, 10);
                    context.contentStream.newLineAtOffset(MARGIN, context.yPosition);
                    context.contentStream.showText(detail[0]);
                    context.contentStream.endText();

                    context.contentStream.beginText();
                    context.contentStream.setFont(PDType1Font.HELVETICA, 10);
                    context.contentStream.newLineAtOffset(MARGIN + 120, context.yPosition);
                    context.contentStream.showText(detail[1]);
                    context.contentStream.endText();

                    context.yPosition -= 15;
                }

                context.yPosition -= 8;

                // Calculate column widths
                float questionWidth = TABLE_WIDTH * 0.35f;
                float responseWidth = (TABLE_WIDTH - questionWidth) / 4;
                float[] columnWidths = { questionWidth, responseWidth, responseWidth, responseWidth, responseWidth };

                // Draw table header
                float xPosition = MARGIN;

                // Question header
                drawTableCell(context.contentStream, xPosition, context.yPosition, columnWidths[0], HEADER_HEIGHT,
                        "QUESTIONS", true, false);
                xPosition += columnWidths[0];

                // Date headers
                for (int i = 0; i < 4; i++) {
                    String headerText = levels.get(i);
                    drawTableCell(context.contentStream, xPosition, context.yPosition, columnWidths[i + 1],
                            HEADER_HEIGHT,
                            headerText, true, true);
                    xPosition += columnWidths[i + 1];
                }

                context.yPosition -= HEADER_HEIGHT;

                // Draw data rows for current section
                if (questionResponse.getSubsection_details() != null
                        && !questionResponse.getSubsection_details().isEmpty()) {
                    for (SensoryScreeningAssessment.Subsection subsection : questionResponse.getSubsection_details()) {
                        // Check if we need a new page
                        if (context.yPosition < 50) {
                            context = createNewPage(context);
                        }

                        xPosition = MARGIN;
                        String question = subsection.getSubsecname() != null ? subsection.getSubsecname()
                                : "Unknown Question";

                        // Calculate required height for the question
                        float availableQuestionWidth = columnWidths[0] - (2 * CELL_PADDING);
                        float cellHeight = calculateRequiredHeight(question, availableQuestionWidth);
                        // float finalRowHeight = Math.max(ROW_HEIGHT, cellHeight);

                        float maxRowHeight = ROW_HEIGHT;

                        // Question column
                        float questionHeight = calculateRequiredHeight(
                                question,
                                columnWidths[0] - (2 * CELL_PADDING));
                        maxRowHeight = Math.max(maxRowHeight, questionHeight);

                        // Response columns
                        for (int i = 0; i < 4; i++) {
                            String responseValue = "";

                            if (i < sortedResponses.size() && subsection.getSubsecid() != null) {

                            }

                            float responseHeight = calculateRequiredHeight(
                                    responseValue,
                                    columnWidths[i + 1] - (2 * CELL_PADDING));

                            maxRowHeight = Math.max(maxRowHeight, responseHeight);
                        }

                        float finalRowHeight = maxRowHeight;

                        // Draw question cell
                        drawTableCell(context.contentStream, xPosition, context.yPosition, columnWidths[0],
                                finalRowHeight,
                                question, false, false);
                        xPosition += columnWidths[0];

                        // System.out.println(sectionName.split("-")[0].equals("Recreational") + "check
                        // Madiiiiiiiiiii");

                        // Draw response cells
                        for (int i = 0; i < 4; i++) {
                            String responseValue = "";
                            if (i < sortedResponses.size() && subsection.getSubsecid() != null) {
                                responseValue = findResponseForSubsection(sortedResponses.get(i),
                                        subsection.getSubsecid());
                            }

                            // Printing Response
                            drawTableCell(context.contentStream, xPosition, context.yPosition, columnWidths[i + 1],
                                    finalRowHeight,
                                    responseValue, false, true);
                            xPosition += columnWidths[i + 1];
                        }

                        context.yPosition -= finalRowHeight;
                    }
                } else {
                    // Draw empty row if no questions
                    if (context.yPosition < 50) {
                        context = createNewPage(context);
                    }

                    xPosition = MARGIN;
                    drawTableCell(context.contentStream, xPosition, context.yPosition, columnWidths[0], ROW_HEIGHT,
                            "No questions available", false, false);
                    xPosition += columnWidths[0];

                    for (int i = 0; i < 4; i++) {
                        drawTableCell(context.contentStream, xPosition, context.yPosition, columnWidths[i + 1],
                                ROW_HEIGHT,
                                "", false, true);
                        xPosition += columnWidths[i + 1];
                    }

                    context.yPosition -= ROW_HEIGHT;
                }

                // Add section recommendations
                context.yPosition -= 20;
                if (context.yPosition < 120) {
                    context = createNewPage(context);
                }

                context.contentStream.beginText();
                context.contentStream.setFont(PDType1Font.HELVETICA_BOLD, 11);
                context.contentStream.newLineAtOffset(MARGIN, context.yPosition);
                context.contentStream
                        .showText("Student current level of fuctioning in each area highlighting the emerging skills");
                context.contentStream.endText();
                context.yPosition -= 18;

                // Draw recommendations table
                context = drawRecommendationsTable(context, sortedResponses, levels);

                // Add space between sections
                if (sectionIndex < sortedSectionIds.size() - 1) {
                    context.yPosition -= 40;

                    // Draw section separator line
                    if (context.yPosition > 50) {
                        context.contentStream.setStrokingColor(0.7f, 0.7f, 0.7f);
                        context.contentStream.moveTo(MARGIN, context.yPosition);
                        context.contentStream.lineTo(MARGIN + TABLE_WIDTH, context.yPosition);
                        context.contentStream.stroke();
                        context.yPosition -= 20;
                    }
                }
            }

            context.contentStream.close();
            // ✅ ADD PAGE NUMBERS HERE
            addHeaderAndPageNumbers(document, childName, childRegistratioNO, academicYear);

            ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
            document.save(byteArrayOutputStream);
            return byteArrayOutputStream.toByteArray();

        } finally {
            document.close();
        }
    }

    // Helper class to manage page context
    private static class PageContext {
        PDPageContentStream contentStream;
        PDPage page;
        PDDocument document;
        float yPosition;

        PageContext(PDPageContentStream contentStream, PDPage page, PDDocument document, float yPosition) {
            this.contentStream = contentStream;
            this.page = page;
            this.document = document;
            this.yPosition = yPosition;
        }
    }

    private PageContext createNewPage(PageContext context) throws IOException {
        context.contentStream.close();
        PDPage newPage = new PDPage(PDRectangle.A4);
        context.document.addPage(newPage);
        PDPageContentStream newContentStream = new PDPageContentStream(context.document, newPage);
        return new PageContext(newContentStream, newPage, context.document, newPage.getMediaBox().getHeight() - MARGIN);
    }

    private String calculateYear(String termId) {
        if (termId == null || termId.length() < 5) {
            return "Unknown";
        }

        try {
            int termNumber = Integer.parseInt(termId.substring(4));
            List<String> years = Arrays.asList("First", "Second", "Third");

            if (termNumber % 4 == 0) {
                int yearIndex = (termNumber / 4) - 1;
                if (yearIndex >= 0 && yearIndex < years.size()) {
                    return years.get(yearIndex);
                }
            } else {
                int yearIndex = termNumber / 4;
                if (yearIndex >= 0 && yearIndex < years.size()) {
                    return years.get(yearIndex);
                }
            }
        } catch (NumberFormatException e) {
            System.out.println("Warning: Invalid term ID format: " + termId);
        }

        return "Unknown";
    }

    private PageContext drawCompleteScoreTable(PageContext context, List<FACPAssessmentResponse> allAssessmentResponses,
            Map<String, String> sectionNameMap, List<String> sortedSectionIds) throws IOException {

        List<String> levels = Arrays.asList("Entry level", "First Term", "Second Term", "Third Term");

        context = createNewPage(context);

        // Draw title
        context.contentStream.beginText();
        context.contentStream.setFont(PDType1Font.HELVETICA_BOLD, SECTION_TITLE_FONT_SIZE);
        context.contentStream.newLineAtOffset(MARGIN, context.yPosition);
        context.contentStream.showText("Performance Scores");
        context.contentStream.endText();
        context.yPosition -= 30;

        // Filter sections with null safety
        List<String> mainSections = new ArrayList<>();
        List<String> recreationSections = new ArrayList<>();

        for (String sectionId : sortedSectionIds) {
            if (sectionId == null)
                continue;

            String sectionName = sectionNameMap.get(sectionId);
            if (sectionName != null) {
                String lowerSectionName = sectionName.toLowerCase();
                if (lowerSectionName.contains("personal") || lowerSectionName.contains("social") ||
                        lowerSectionName.contains("academic") || lowerSectionName.contains("occupation")) {
                    mainSections.add(sectionId);
                } else if (lowerSectionName.contains("recreation") || lowerSectionName.contains("indoor") ||
                        lowerSectionName.contains("outdoor")) {
                    recreationSections.add(sectionId);
                }
            }
        }

        // Draw main sections table
        context = drawMainSectionsTable(context, allAssessmentResponses, sectionNameMap, mainSections, levels);
        context.yPosition -= 30;

        // Draw recreation sections table
        context = drawRecreationSectionsTable(context, allAssessmentResponses, sectionNameMap, recreationSections,
                levels);
        context.yPosition -= 40;

        // below table
        float firstColumnWidth = TABLE_WIDTH * 0.17f; // Section name column
        float xPosition = MARGIN * 3f;
        float headerHeight = HEADER_HEIGHT * 1.15f;
        drawTableCell(context.contentStream, xPosition, context.yPosition, firstColumnWidth, headerHeight,
                "Not participated", false, true);
        xPosition += firstColumnWidth;
        drawTableCell(context.contentStream, xPosition, context.yPosition, firstColumnWidth, headerHeight,
                "participated (Date)", false, true);
        xPosition += firstColumnWidth;
        drawTableCell(context.contentStream, xPosition, context.yPosition, firstColumnWidth, headerHeight,
                "Selected in Preliminary", false, true);
        xPosition += firstColumnWidth;
        drawTableCell(context.contentStream, xPosition, context.yPosition, firstColumnWidth, headerHeight,
                "Selected in final", false, true);
        xPosition += firstColumnWidth;
        drawTableCell(context.contentStream, xPosition, context.yPosition, firstColumnWidth, headerHeight,
                "Prize Details", false, true);
        xPosition += firstColumnWidth;

        context.yPosition -= 80;
        context.contentStream.beginText();
        context.contentStream.setFont(PDType1Font.HELVETICA, SECTION_TITLE_FONT_SIZE);
        context.contentStream.newLineAtOffset(MARGIN * 0.1f, context.yPosition);
        context.contentStream.showText("Very Special Arts");
        context.contentStream.endText();
        context.yPosition -= 30;

        context.contentStream.beginText();
        context.contentStream.setFont(PDType1Font.HELVETICA, SECTION_TITLE_FONT_SIZE);
        context.contentStream.newLineAtOffset(MARGIN * 0.1f, context.yPosition);
        context.contentStream.showText("Special Olympics");
        context.contentStream.endText();
        context.yPosition -= 70;

        String[] GradeDetails = { "Grades: A= Take initiative and participates effectively.",
                "B= Particioates effectively when initiated.",
                "C= Involves self but not aware of rules/does not co-operate.",
                "D= Observe with interest.",
                "E= Not interested (indefferent).",
                "F= No opportunity/Not exposed." };
        for (String detail : GradeDetails) {

            context.contentStream.beginText();
            context.contentStream.setFont(PDType1Font.HELVETICA, 10);
            context.contentStream.newLineAtOffset(MARGIN, context.yPosition);
            context.contentStream.showText(detail);
            context.contentStream.endText();

            context.yPosition -= 20;
        }
        return context;
    }

    private PageContext drawMainSectionsTable(PageContext context, List<FACPAssessmentResponse> allAssessmentResponses,
            Map<String, String> sectionNameMap, List<String> mainSections,
            List<String> levels) throws IOException {

        if (mainSections.isEmpty())
            return context;

        // Check if we need a new page
        if (context.yPosition < 250) {
            context = createNewPage(context);
        }

        // Calculate column widths - first column wider, others equal
        float firstColumnWidth = TABLE_WIDTH * 0.15f; // Section name column
        float dataColumnWidth = (TABLE_WIDTH - firstColumnWidth) / 5; // 5 data columns

        // Draw table header
        float xPosition = MARGIN;
        float headerHeight = HEADER_HEIGHT * 1.15f;

        // Empty top-left cell
        drawTableCell(context.contentStream, xPosition, context.yPosition, firstColumnWidth, headerHeight,
                "Areas of Training", true, true);
        xPosition += firstColumnWidth;

        // Column headers
        drawTableCell(context.contentStream, xPosition, context.yPosition, dataColumnWidth, headerHeight,
                "No of Activities", true, true);
        xPosition += dataColumnWidth;

        drawTableCell(context.contentStream, xPosition, context.yPosition, dataColumnWidth, headerHeight,
                "Entry level", true, true);
        xPosition += dataColumnWidth;

        drawTableCell(context.contentStream, xPosition, context.yPosition, dataColumnWidth, headerHeight,
                "First Term", true, true);
        xPosition += dataColumnWidth;

        drawTableCell(context.contentStream, xPosition, context.yPosition, dataColumnWidth, headerHeight,
                "Second Term", true, true);
        xPosition += dataColumnWidth;

        drawTableCell(context.contentStream, xPosition, context.yPosition, dataColumnWidth, headerHeight,
                "Third Term", true, true);

        context.yPosition -= headerHeight;

        // Track totals
        int totalActivities = 0;
        int[] termTotals = new int[4];

        // Draw data rows for each section with null safety
        for (String sectionId : mainSections) {
            if (sectionId == null)
                continue;

            if (context.yPosition < 50) {
                context = createNewPage(context);
            }

            float rowHeight = 25;
            xPosition = MARGIN;

            // Get section name with null safety
            String sectionName = sectionNameMap.get(sectionId);
            if (sectionName == null) {
                sectionName = "Unknown Section";
            }

            // Get responses for this section, sorted by date
            List<FACPAssessmentResponse> sectionResponses = allAssessmentResponses.stream()
                    .filter(r -> r != null && sectionId.equals(r.getSectionid()))
                    .filter(r -> r.getDateofassessment() != null)
                    .sorted(Comparator.comparing(r -> r.getDateofassessment()))
                    .limit(4)
                    .collect(Collectors.toList());

            // Calculate total activities for this section
            int sectionActivities = 0;
            if (!sectionResponses.isEmpty()) {
                sectionActivities = sectionResponses.get(0).getNoofactivity(); // Assuming same across terms
            }
            totalActivities += sectionActivities;

            // Section name cell
            drawTableCell(context.contentStream, xPosition, context.yPosition, firstColumnWidth, rowHeight,
                    sectionName, false, false);
            xPosition += firstColumnWidth;

            // Activities count cell
            drawTableCell(context.contentStream, xPosition, context.yPosition, dataColumnWidth, rowHeight,
                    String.valueOf(sectionActivities), false, true);
            xPosition += dataColumnWidth;

            // Term score cells
            for (int termIndex = 0; termIndex < 4; termIndex++) {
                String scoreText = "";
                if (termIndex < sectionResponses.size()) {
                    FACPAssessmentResponse response = sectionResponses.get(termIndex);
                    int score = response.getScore();
                    int activities = response.getNoofactivity();
                    int percentage = (activities > 0) ? (score * 100 / activities) : 0;
                    scoreText = score + " [" + percentage + "%]";
                    termTotals[termIndex] += score;
                }

                drawTableCell(context.contentStream, xPosition, context.yPosition, dataColumnWidth, rowHeight,
                        scoreText, false, true);
                xPosition += dataColumnWidth;
            }

            context.yPosition -= rowHeight;
        }

        // Draw total row
        if (context.yPosition < 50) {
            context = createNewPage(context);
        }

        float rowHeight = 25;
        xPosition = MARGIN;

        // "total" label
        drawTableCell(context.contentStream, xPosition, context.yPosition, firstColumnWidth, rowHeight,
                "total", true, false);
        xPosition += firstColumnWidth;

        // Total activities
        drawTableCell(context.contentStream, xPosition, context.yPosition, dataColumnWidth, rowHeight,
                String.valueOf(totalActivities), true, true);
        xPosition += dataColumnWidth;

        // Term totals
        for (int termIndex = 0; termIndex < 4; termIndex++) {
            drawTableCell(context.contentStream, xPosition, context.yPosition, dataColumnWidth, rowHeight,
                    String.valueOf(termTotals[termIndex]), true, true);
            xPosition += dataColumnWidth;
        }

        context.yPosition -= rowHeight;
        return context;
    }

    private PageContext drawRecreationSectionsTable(PageContext context,
            List<FACPAssessmentResponse> allAssessmentResponses,
            Map<String, String> sectionNameMap, List<String> recreationSections,
            List<String> levels) throws IOException {

        System.out.println(recreationSections);

        if (recreationSections.isEmpty())
            return context;

        // Add some space between tables
        context.yPosition -= 30;

        // Check if we need a new page
        if (context.yPosition < 150) {
            context = createNewPage(context);
        }

        // Calculate column widths - first column wider, others equal
        float firstColumnWidth = TABLE_WIDTH * 0.15f; // Section name column
        float dataColumnWidth = (TABLE_WIDTH - firstColumnWidth) / 4; // 4 data columns

        // Draw table header
        float xPosition = MARGIN;
        float headerHeight = HEADER_HEIGHT;

        // Empty top-left cell
        drawTableCell(context.contentStream, xPosition, context.yPosition, firstColumnWidth, headerHeight,
                "", true, true);
        xPosition += firstColumnWidth;

        // Column headers
        drawTableCell(context.contentStream, xPosition, context.yPosition, dataColumnWidth, headerHeight,
                "Entry Level", true, true);
        xPosition += dataColumnWidth;

        drawTableCell(context.contentStream, xPosition, context.yPosition, dataColumnWidth, headerHeight,
                "First Term", true, true);
        xPosition += dataColumnWidth;

        drawTableCell(context.contentStream, xPosition, context.yPosition, dataColumnWidth, headerHeight,
                "Second Term", true, true);
        xPosition += dataColumnWidth;

        drawTableCell(context.contentStream, xPosition, context.yPosition, dataColumnWidth, headerHeight,
                "Third Term", true, true);

        context.yPosition -= headerHeight;

        // Draw data rows for each recreation section
        for (String sectionId : recreationSections) {
            if (context.yPosition < 50) {
                context = createNewPage(context);
            }

            float rowHeight = 25;
            xPosition = MARGIN;

            // Get section name
            String sectionNamefull = sectionNameMap.get(sectionId);
            String sectionName = sectionNamefull.substring(0, 3) + sectionNamefull.substring(12);

            // System.out.println(allAssessmentResponses.stream().filter(elem ->
            // elem.getSectionid().equals(sectionId))
            // .map(elem -> elem.getResponses().stream().map(opt ->
            // opt.getOption().split("=")[0])
            // .toList()).collect(
            // LinkedHashMap::new,
            // (m, v) -> m.put(v, m.getOrDefault(v, 0L) + 1),
            // Map::putAll
            // )
            // + "ggggg");

            // Map<String, Long> countMap = allAssessmentResponses.stream()
            // .filter(elem -> elem.getSectionid().equals(sectionId))
            // .flatMap(elem -> elem.getResponses().stream())
            // .map(opt -> opt.getOption().split("=")[0]) // extract option
            // .collect(
            // LinkedHashMap::new,
            // (m, v) -> m.put(v, m.getOrDefault(v, 0L) + 1),
            // Map::putAll);

            // long max = Collections.max(countMap.values());

            // List<String> result = countMap.entrySet().stream()
            // .filter(e -> e.getValue() == max)
            // .map(Map.Entry::getKey)
            // .toList();

            // System.out.println(countMap);
            // System.out.println(result);

            // Get responses for this section, sorted by date
            List<FACPAssessmentResponse> sectionResponses = allAssessmentResponses.stream()
                    .filter(r -> sectionId.equals(r.getSectionid()))
                    .sorted(Comparator.comparing(r -> r.getDateofassessment()))
                    .limit(4)
                    .collect(Collectors.toList());

            // Section name cell
            drawTableCell(context.contentStream, xPosition, context.yPosition, firstColumnWidth, rowHeight,
                    sectionName, false, false);
            xPosition += firstColumnWidth;

            // Term score cells
            for (int termIndex = 0; termIndex < 4; termIndex++) {
                String scoreText = "";
                if (termIndex < sectionResponses.size()) {
                    FACPAssessmentResponse response = sectionResponses.get(termIndex);

                    Map<String, Long> countMap = response.getResponses().stream()
                            .map(el -> el.getOption().split("=")[0])
                            .collect(
                                    LinkedHashMap::new,
                                    (m, v) -> m.put(v, m.getOrDefault(v, 0L) + 1),
                                    Map::putAll);
                    long max = Collections.max(countMap.values());

                    ArrayList<String> result = new ArrayList<>(countMap.entrySet().stream()
                            .filter(e -> e.getValue() == max)
                            .map(Map.Entry::getKey)
                            .toList());

                    if (result.contains("ne")) {
                        scoreText = "NE";
                    }

                    else {

                        int temp = Integer.MIN_VALUE;

                        for (String el : result) {

                            el = el.trim();

                            temp = Math.max(temp, el.charAt(0));
                        }

                        char hold = (char) temp;

                        scoreText = "" + hold;
                        scoreText = scoreText.toUpperCase();

                    }

                    // for (String elem : result) {
                    // scoreText = scoreText + elem + "/";
                    // }

                    // System.out.println(scoreText.contains("ne"));

                    // if (scoreText.contains("ne")) {
                    // scoreText = "NE";
                    // }

                    // else {

                    // int temp = -1;

                    // temp = Math.min( temp, 'a');

                    // System.out.println( new Chara val);

                    // scoreText = scoreText.substring(0, scoreText.length() - 1).toUpperCase();

                    // }

                    // scoreText = "" + scoreText.charAt(scoreText.length() - 1);

                    // scoreText = Arrays.toString(
                    // response.getResponses().stream().map(el ->
                    // el.getOption().split("=")[0]).toArray());
                    // System.out.println(scoreText);
                }

                // custom
                // if (termIndex < sectionResponses.size()) {
                // for (String elem : result) {
                // scoreText = scoreText + elem + "/";
                // }

                // scoreText = scoreText.substring(0, scoreText.length() - 1).toUpperCase();

                // }

                drawTableCell(context.contentStream, xPosition, context.yPosition, dataColumnWidth, rowHeight,
                        scoreText, false, true);
                xPosition += dataColumnWidth;
            }

            context.yPosition -= rowHeight;
        }

        return context;
    }

    private PageContext drawRecommendationsTable(PageContext context, List<FACPAssessmentResponse> sortedResponses,
            List<String> levels) throws IOException {

        if (context.yPosition < 150) {
            context = createNewPage(context);
        }

        // Calculate column widths
        float termColumnWidth = TABLE_WIDTH * 0.15f;
        float recommendationColumnWidth = TABLE_WIDTH - termColumnWidth;

        // Draw recommendation rows
        for (int i = 0; i < sortedResponses.size(); i++) {
            if (context.yPosition < 50) {
                context = createNewPage(context);
            }

            FACPAssessmentResponse response = sortedResponses.get(i);
            String recommendation = response.getRecommendations() != null ? response.getRecommendations()
                    : "No recommendations";

            // Calculate required height for recommendation text
            float availableWidth = recommendationColumnWidth - (2 * CELL_PADDING);
            float cellHeight = calculateRequiredHeight(recommendation, availableWidth);
            float finalRowHeight = Math.max(25, cellHeight);

            float xPosition = MARGIN;

            // Term cell
            drawTableCell(context.contentStream, xPosition, context.yPosition, termColumnWidth, finalRowHeight,
                    levels.get(i), false, false);
            xPosition += termColumnWidth;

            // Recommendation cell
            drawTableCell(context.contentStream, xPosition, context.yPosition, recommendationColumnWidth,
                    finalRowHeight,
                    recommendation, false, false);

            context.yPosition -= finalRowHeight;
        }

        return context;
    }

    private void drawMultiLineTableCell(PDPageContentStream contentStream, float x, float y,
            float width, float height, String text, boolean isHeader,
            boolean centerText) throws IOException {
        // Draw cell border
        contentStream.setStrokingColor(0f, 0f, 0f);
        contentStream.addRect(x, y, width, -height);
        contentStream.stroke();

        // Fill header cells with color
        if (isHeader) {
            contentStream.setNonStrokingColor(0f, 0.5f, 0.5f);
            contentStream.addRect(x, y, width, -height);
            contentStream.fill();
            contentStream.setNonStrokingColor(1f, 1f, 1f);
        } else {
            contentStream.setNonStrokingColor(0f, 0f, 0f);
        }

        if (text == null || text.trim().isEmpty()) {
            return;
        }

        String[] lines = text.split("\n");
        float lineHeight = FONT_SIZE + 2;
        float totalTextHeight = lines.length * lineHeight;
        float startY = y - ((height - totalTextHeight) / 2) - FONT_SIZE;

        PDFont font = isHeader ? PDType1Font.HELVETICA_BOLD : PDType1Font.HELVETICA;
        float currentFontSize = isHeader ? HEADER_FONT_SIZE : FONT_SIZE;

        for (int i = 0; i < lines.length; i++) {
            String line = lines[i].trim();
            if (!line.isEmpty()) {
                contentStream.beginText();
                contentStream.setFont(font, currentFontSize);

                float textWidth = (font.getStringWidth(line) / 1000) * currentFontSize;
                float textX = centerText ? x + ((width - textWidth) / 2) : x + CELL_PADDING;

                contentStream.newLineAtOffset(textX, startY - (i * lineHeight));
                contentStream.showText(line);
                contentStream.endText();
            }
        }
    }

    private String findResponseForSubsection(FACPAssessmentResponse assessmentResponse, String subsecid) {
        if (assessmentResponse.getResponses() == null) {
            return "";
        }

        return assessmentResponse.getResponses().stream()
                .filter(resp -> subsecid.equals(resp.getSubsecid()))
                .map(resp -> formatResponse(resp.getOption()))
                .findFirst()
                .orElse("");
    }

    private String formatResponse(String option) {
        if (option == null)
            return "";

        // Remove prefixes and format the response
        if (option.startsWith("+=") || option.startsWith("m=")) {
            return option.substring(2);
        } else if (option.startsWith("c=")) {
            return option.substring(2);
        } else if (option.startsWith("na=") || option.startsWith("pp=") || option.startsWith("gp=")
                || option.startsWith("ne=") || option.startsWith("vp=")) {
            return option.substring(3);
        } else if (option.startsWith("-(minus)=")) {
            return option.substring(9);
        }

        option = option.split("=")[1];

        return option;
    }

    private List<String> wrapText(String text, float maxWidth, PDFont font, float fontSize) throws IOException {
        List<String> lines = new ArrayList<>();
        if (text == null || text.trim().isEmpty()) {
            return lines;
        }

        String[] words = text.split("\\s+");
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
                            splitIndex = 1;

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

    // private float calculateRequiredHeight(String text, float maxWidth) throws
    // IOException {
    // if (text == null || text.trim().isEmpty()) {
    // return ROW_HEIGHT;
    // }

    // List<String> lines = wrapText(text, maxWidth, PDType1Font.HELVETICA,
    // FONT_SIZE);
    // return Math.max(ROW_HEIGHT + 2, (lines.size() * (FONT_SIZE + 2)) + (2 *
    // CELL_PADDING) + 2);
    // }

    private float calculateRequiredHeight(String text, float maxWidth) throws IOException {
        if (text == null || text.trim().isEmpty()) {
            return ROW_HEIGHT;
        }

        List<String> lines = wrapText(text, maxWidth, PDType1Font.HELVETICA, FONT_SIZE);

        float textHeight = lines.size() * LINE_HEIGHT;
        float totalHeight = textHeight + (2 * CELL_PADDING);

        return Math.max(ROW_HEIGHT, totalHeight);
    }

    private void drawTableCell(PDPageContentStream contentStream, float x, float y,
            float width, float height, String text, boolean isHeader,
            boolean centerText) throws IOException {

        // Draw cell border
        contentStream.setStrokingColor(0f, 0f, 0f);
        contentStream.addRect(x, y, width, -height);
        contentStream.stroke();

        // Fill header cells with color
        if (isHeader) {
            contentStream.setNonStrokingColor(0f, 0.5f, 0.5f);
            contentStream.addRect(x, y, width, -height);
            contentStream.fill();
            contentStream.setNonStrokingColor(1f, 1f, 1f);
        } else {
            contentStream.setNonStrokingColor(0f, 0f, 0f);
        }

        if (text == null || text.trim().isEmpty()) {
            return;
        }

        PDFont font = isHeader ? PDType1Font.HELVETICA_BOLD : PDType1Font.HELVETICA;
        float fontSize = isHeader ? HEADER_FONT_SIZE : FONT_SIZE;

        float availableWidth = width - (2 * CELL_PADDING);
        List<String> lines = wrapText(text, availableWidth, font, fontSize);

        float lineHeight = fontSize + 2;
        float totalTextHeight = lines.size() * lineHeight;

        // ✅ Available vertical space inside cell
        float availableHeight = height - (2 * CELL_PADDING);

        // ✅ Start Y so text stays fully inside the cell
        float textY = y - CELL_PADDING - fontSize;

        if (totalTextHeight < availableHeight) {
            // Vertically center text
            textY = y - ((height - totalTextHeight) / 2) - fontSize;
        }

        float minY = y - height + CELL_PADDING; // bottom boundary

        for (String line : lines) {
            if (textY < minY) {
                break; // ✅ prevent overlap with next row
            }

            contentStream.beginText();
            contentStream.setFont(font, fontSize);

            float textWidth = (font.getStringWidth(line) / 1000) * fontSize;
            float textX = centerText
                    ? x + ((width - textWidth) / 2)
                    : x + CELL_PADDING;

            contentStream.newLineAtOffset(textX, textY);
            contentStream.showText(line);
            contentStream.endText();

            textY -= lineHeight;
        }
    }

    // private void drawTableCell(PDPageContentStream contentStream, float x, float
    // y,
    // float width, float height, String text, boolean isHeader,
    // boolean centerText) throws IOException {
    // // Draw cell border
    // contentStream.setStrokingColor(0f, 0f, 0f);
    // contentStream.addRect(x, y, width, -height);
    // contentStream.stroke();

    // // Fill header cells with color
    // if (isHeader) {
    // contentStream.setNonStrokingColor(0f, 0.5f, 0.5f); // Teal color for headers
    // contentStream.addRect(x, y, width, -height);
    // contentStream.fill();
    // contentStream.setNonStrokingColor(1f, 1f, 1f); // White text for headers
    // } else {
    // contentStream.setNonStrokingColor(0f, 0f, 0f); // Black text for data
    // }

    // if (text == null || text.trim().isEmpty()) {
    // return;
    // }

    // // Calculate available width for text
    // float availableWidth = width - (2 * CELL_PADDING);
    // List<String> lines = wrapText(text, availableWidth, PDType1Font.HELVETICA,
    // isHeader ? HEADER_FONT_SIZE : FONT_SIZE);

    // float textY = y - CELL_PADDING - (isHeader ? HEADER_FONT_SIZE : FONT_SIZE);
    // PDFont font = isHeader ? PDType1Font.HELVETICA_BOLD : PDType1Font.HELVETICA;
    // float currentFontSize = isHeader ? HEADER_FONT_SIZE : FONT_SIZE;

    // for (String line : lines) {
    // contentStream.beginText();
    // contentStream.setFont(font, currentFontSize);

    // float textWidth = (font.getStringWidth(line) / 1000) * currentFontSize;
    // float textX = centerText ? x + ((width - textWidth) / 2) : x + CELL_PADDING;

    // contentStream.newLineAtOffset(textX, textY);
    // contentStream.showText(line);
    // contentStream.endText();

    // textY -= (currentFontSize + 2);
    // }
    // }

    private PageContext drawGraphicalRepresentation(PageContext context,
            List<FACPAssessmentResponse> allAssessmentResponses,
            Map<String, String> sectionNameMap, List<String> mainSections) throws IOException {

        System.out.println("Drawing graphical representation...");

        // Validate inputs
        if (mainSections == null || mainSections.isEmpty()) {
            System.out.println("Error: mainSections is null or empty");
            return context;
        }

        if (allAssessmentResponses == null || allAssessmentResponses.isEmpty()) {
            System.out.println("Error: allAssessmentResponses is null or empty");
            return context;
        }

        // Debug print sections
        for (String str : mainSections) {
            System.out.println("Section: " + str);
        }

        // Create new page for graph
        context = createNewPage(context);

        try {
            // Define dimensions first - before using them
            float pageWidth = 595; // A4 page width in points (or use your page width)
            float margin = 50; // Define margin if MARGIN constant not available

            float graphWidth = pageWidth - (2 * margin) - 100; // Available width minus margins
            float graphHeight = 300;
            float graphStartX = margin + 50;
            float graphStartY = context.yPosition - graphHeight - 50;

            // Draw title - using only English for now due to font limitations
            context.contentStream.beginText();
            context.contentStream.setFont(PDType1Font.HELVETICA_BOLD, 16);
            context.contentStream.newLineAtOffset(margin + 30, context.yPosition);
            context.contentStream.showText("GRAPHICAL PRESENTATION OF PERFORMANCE SCORES");
            context.contentStream.endText();

            context.yPosition -= 130;

            // Ensure we have enough space on the page
            if (graphStartY < 100) {
                context = createNewPage(context);
                context.yPosition -= 50;
                graphStartY = context.yPosition - graphHeight;
            }

            // Draw axes
            drawAxes(context, graphStartX, graphStartY, graphWidth, graphHeight);

            // Draw Y-axis labels and grid lines
            drawYAxisLabels(context, graphStartX, graphStartY, graphHeight, graphWidth);

            // Calculate section positions
            System.out.println("Number of sections: " + mainSections.size());

            if (mainSections.size() == 0) {
                System.out.println("Warning: No sections to draw");
                return context;
            }

            float sectionWidth = graphWidth / mainSections.size();
            float barWidth = Math.max(sectionWidth / 6, 10); // Minimum bar width of 10

            // Define colors for each term
            float[][] colors = {
                    { 1f, 1f, 1f }, // White for Entry level
                    { 1f, 0.2f, 0.2f }, // Red for First Term
                    { 0.2f, 0.2f, 1f }, // Blue for Second Term
                    { 0.2f, 0.8f, 0.2f } // Green for Third Term
            };

            // Draw bars for each section
            for (int sectionIndex = 0; sectionIndex < mainSections.size(); sectionIndex++) {
                String sectionId = mainSections.get(sectionIndex);
                String sectionName = sectionNameMap.get(sectionId);

                System.out.println("Processing section: " + sectionId + " -> " + sectionName);

                // Get responses for this section
                List<FACPAssessmentResponse> sectionResponses = allAssessmentResponses.stream()
                        .filter(r -> sectionId.equals(r.getSectionid()))
                        .sorted(Comparator.comparing(r -> r.getDateofassessment()))
                        .limit(4)
                        .collect(Collectors.toList());

                System.out.println("Found " + sectionResponses.size() + " responses for section " + sectionId);

                float sectionStartX = graphStartX + (sectionIndex * sectionWidth) + (sectionWidth / 8);

                // Draw bars for each term
                for (int termIndex = 0; termIndex < 4; termIndex++) {
                    float barX = sectionStartX + (termIndex * barWidth);
                    float percentage = 0;

                    if (termIndex < sectionResponses.size()) {
                        FACPAssessmentResponse response = sectionResponses.get(termIndex);
                        int activities = response.getNoofactivity();
                        int score = response.getScore();
                        percentage = (activities > 0) ? ((float) score * 100 / activities) : 0;

                        System.out.println("Term " + termIndex + ": score=" + score + ", activities=" + activities
                                + ", percentage=" + percentage);
                    }

                    drawBar(context, barX, graphStartY, barWidth, graphHeight, percentage, colors[termIndex],
                            termIndex);
                }

                // Draw section label
                drawSectionLabel(context, sectionStartX, graphStartY, sectionName);
            }

            // Draw legend
            drawLegend(context, graphStartX, graphStartY, colors);

            context.yPosition = graphStartY - 200; // Adjust position after graph

        } catch (Exception e) {
            System.err.println("Error drawing graph: " + e.getMessage());
            e.printStackTrace();
            throw new IOException("Failed to draw graphical representation", e);
        }

        return context;
    }

    private void drawAxes(PageContext context, float graphStartX, float graphStartY, float graphWidth,
            float graphHeight) throws IOException {
        // Draw Y-axis
        context.contentStream.moveTo(graphStartX, graphStartY + graphHeight);
        context.contentStream.lineTo(graphStartX, graphStartY);
        context.contentStream.stroke();

        // Draw X-axis
        context.contentStream.moveTo(graphStartX, graphStartY);
        context.contentStream.lineTo(graphStartX + graphWidth, graphStartY);
        context.contentStream.stroke();
    }

    private void drawYAxisLabels(PageContext context, float graphStartX, float graphStartY, float graphHeight,
            float graphWidth) throws IOException {
        for (int i = 0; i <= 10; i++) {
            float yPos = graphStartY + (i * graphHeight / 10);
            int percentage = i * 10;

            // Draw tick mark
            context.contentStream.moveTo(graphStartX - 5, yPos);
            context.contentStream.lineTo(graphStartX, yPos);
            context.contentStream.stroke();

            // Draw label
            context.contentStream.beginText();
            context.contentStream.setFont(PDType1Font.HELVETICA, 8);
            context.contentStream.newLineAtOffset(graphStartX - 25, yPos - 3);
            context.contentStream.showText(String.valueOf(percentage));
            context.contentStream.endText();

            // Draw horizontal grid lines
            if (i > 0) {
                context.contentStream.setStrokingColor(0.9f, 0.9f, 0.9f);
                context.contentStream.moveTo(graphStartX, yPos);
                context.contentStream.lineTo(graphStartX + graphWidth, yPos);
                context.contentStream.stroke();
                context.contentStream.setStrokingColor(0f, 0f, 0f);
            }
        }
    }

    private void drawBar(PageContext context, float barX, float graphStartY, float barWidth, float graphHeight,
            float percentage, float[] color, int termIndex) throws IOException {
        if (percentage <= 0)
            return;

        float barHeight = (percentage / 100) * graphHeight;

        // Set color for this term
        context.contentStream.setNonStrokingColor(color[0], color[1], color[2]);

        // Draw bar
        context.contentStream.addRect(barX, graphStartY, barWidth - 2, barHeight);
        context.contentStream.fill();

        // Draw bar outline
        context.contentStream.setStrokingColor(0f, 0f, 0f);
        context.contentStream.addRect(barX, graphStartY, barWidth - 2, barHeight);
        context.contentStream.stroke();

        // drawPattern(context, barX, graphStartY, barWidth - 2, barHeight, termIndex);

        // Add percentage label on top of bar
        context.contentStream.beginText();
        context.contentStream.setFont(PDType1Font.HELVETICA, 7);
        context.contentStream.setNonStrokingColor(0f, 0f, 0f);
        context.contentStream.newLineAtOffset(barX + 2, graphStartY + barHeight + 2);
        context.contentStream.showText(String.format("%.0f", percentage));
        context.contentStream.endText();
    }

    private void drawSectionLabel(PageContext context, float sectionStartX, float graphStartY, String sectionName)
            throws IOException {
        String displayName = getSectionDisplayName(sectionName);
        context.contentStream.beginText();
        context.contentStream.setFont(PDType1Font.HELVETICA_BOLD, 9);
        context.contentStream.setNonStrokingColor(0f, 0f, 0f);
        context.contentStream.newLineAtOffset(sectionStartX - 10, graphStartY - 30);
        context.contentStream.showText(displayName);
        context.contentStream.endText();
    }

    private void drawLegend(PageContext context, float graphStartX, float graphStartY, float[][] colors)
            throws IOException {
        context.yPosition = graphStartY - 80;

        context.contentStream.beginText();
        context.contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
        context.contentStream.newLineAtOffset(graphStartX, context.yPosition);
        context.contentStream.showText("KEY:");
        context.contentStream.endText();

        context.yPosition -= 30;

        String[] legendLabels = { "Entry Level", "First Term", "Second Term", "Third Term" };
        String[] legendColors = { "White", "Red", "Blue", "Green" };

        for (int i = 0; i < 4; i++) {
            float legendY = context.yPosition - (i * 25);

            // Draw color box
            context.contentStream.setNonStrokingColor(colors[i][0], colors[i][1], colors[i][2]);
            context.contentStream.addRect(graphStartX, legendY, 20, 15);
            context.contentStream.fill();

            // Draw box outline
            context.contentStream.setStrokingColor(0f, 0f, 0f);
            context.contentStream.addRect(graphStartX, legendY, 20, 15);
            context.contentStream.stroke();

            // Add patterns for visual distinction
            // drawPattern(context, graphStartX, legendY,20,15, i);

            // Draw legend text
            context.contentStream.beginText();
            context.contentStream.setFont(PDType1Font.HELVETICA, 10);
            context.contentStream.setNonStrokingColor(0f, 0f, 0f);
            context.contentStream.newLineAtOffset(graphStartX + 30, legendY + 3);
            context.contentStream.showText(legendLabels[i] + "  -   " + legendColors[i]);
            context.contentStream.endText();
        }
    }

    private void drawPattern(PageContext context, float x, float y, float width, float height, int patternIndex)
            throws IOException {
        context.contentStream.setStrokingColor(0f, 0f, 0f);
        context.contentStream.setLineWidth(0.3f);

        if (patternIndex == 1) { // Red - diagonal lines (/)
            for (float j = -height; j < width; j += 5) {
                context.contentStream.moveTo(x + j, y);
                context.contentStream.lineTo(x + j + height, y + height);
            }
        } else if (patternIndex == 2) { // Blue - diagonal lines (\)
            for (float j = -height; j < width; j += 5) {
                context.contentStream.moveTo(x + j + height, y);
                context.contentStream.lineTo(x + j, y + height);
            }
        } else if (patternIndex == 3) { // Green - crosshatch (X)
            for (float j = -height; j < width; j += 5) {
                context.contentStream.moveTo(x + j, y);
                context.contentStream.lineTo(x + j + height, y + height);
                context.contentStream.moveTo(x + j + height, y);
                context.contentStream.lineTo(x + j, y + height);
            }
        }

        context.contentStream.stroke();
    }

    private String getSectionDisplayName(String sectionName) {
        if (sectionName == null || sectionName.trim().isEmpty()) {
            return "Unknown Section";
        }

        // Convert to English format - removed Hindi due to font limitations
        String lowerName = sectionName.toLowerCase().trim();
        if (lowerName.contains("personal")) {
            return "Personal";
        } else if (lowerName.contains("social")) {
            return "Social";
        } else if (lowerName.contains("academic")) {
            return "Academic";
        } else if (lowerName.contains("occupation")) {
            return "Occupational";
        }
        return sectionName;
    }

    private void addHeaderAndPageNumbers(PDDocument document, String childName, String childRegistrationNo,
            String acadmicYear) throws IOException {
        int totalPages = document.getNumberOfPages();
        PDFont font = PDType1Font.HELVETICA;
        float fontSize = 9;

        for (int i = 0; i < totalPages; i++) {
            PDPage page = document.getPage(i);
            PDRectangle pageSize = page.getMediaBox();

            float pageWidth = pageSize.getWidth();
            float pageHeight = pageSize.getHeight();

            // Header position (TOP)
            float headerX = pageWidth / 2 - 280;
            float headerY = pageHeight - 25;

            // Footer position (BOTTOM)
            float footerX = pageWidth / 2 - 20;
            float footerY = 20;

            try (PDPageContentStream cs = new PDPageContentStream(
                    document,
                    page,
                    PDPageContentStream.AppendMode.APPEND,
                    true,
                    true)) {

                /* -------- HEADER -------- */
                cs.beginText();
                cs.setFont(font, fontSize);
                cs.newLineAtOffset(headerX, headerY);
                cs.showText("Child registratio No " + childRegistrationNo + "     Child Name " + childName
                        + "    Acadmic Year " + acadmicYear);
                cs.endText();

                /* -------- FOOTER (PAGE NO) -------- */
                cs.beginText();
                cs.setFont(font, fontSize);
                cs.newLineAtOffset(footerX, footerY);
                cs.showText("Page " + (i + 1) + " of " + totalPages);
                cs.endText();
            }
        }
    }

    private PDImageXObject createImageFromBase64(
            PDDocument document,
            String base64Image) throws IOException {

        if (base64Image.contains(",")) {
            base64Image = base64Image.substring(base64Image.indexOf(",") + 1);
        }

        byte[] imageBytes = java.util.Base64.getDecoder().decode(base64Image);
        return PDImageXObject.createFromByteArray(document, imageBytes, "logo");
    }

}