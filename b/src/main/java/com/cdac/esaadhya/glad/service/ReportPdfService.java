package com.cdac.esaadhya.glad.service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.PDPageContentStream;
import org.apache.pdfbox.pdmodel.common.PDRectangle;
import org.apache.pdfbox.pdmodel.font.PDType1Font;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.glad.dto.ReportResponseDTO;

@Service
public class ReportPdfService {

    public byte[] generatePdf(ReportResponseDTO report) throws IOException {
        try (PDDocument document = new PDDocument()) {
            PDPage page = new PDPage(PDRectangle.A4);
            document.addPage(page);

            try (PDPageContentStream contentStream = new PDPageContentStream(document, page)) {
                // Title
                contentStream.setFont(PDType1Font.HELVETICA_BOLD, 18);
                contentStream.beginText();
                contentStream.newLineAtOffset(200, 750);
                contentStream.showText("Child Performance Report");
                contentStream.endText();

                // Child Details
                contentStream.setFont(PDType1Font.HELVETICA, 12);
                int yPos = 720;
                drawText(contentStream, "Name: " + report.getName(), 50, yPos);
                drawText(contentStream, "Age: " + report.getAge(), 50, yPos - 20);
                drawText(contentStream, "Gender: " + report.getGender(), 50, yPos - 40);
                drawText(contentStream, "Report Date: " + 
                    report.getDateOfReportGeneration().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")),
                    50, yPos - 60);
                
                yPos -= 90;

                // Table Headers
                contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
                drawTableHeaders(contentStream, yPos);
                yPos -= 20;

                // Worksheet Data
                contentStream.setFont(PDType1Font.HELVETICA, 10);
                for (Map.Entry<String, List<ReportResponseDTO.WorksheetDetailDTO>> entry : report.getWorksheetData().entrySet()) {
                    // Subject row
                    drawText(contentStream, "Subject: " + entry.getKey(), 50, yPos);
                    yPos -= 20;

                    for (ReportResponseDTO.WorksheetDetailDTO worksheet : entry.getValue()) {
                        drawTableRow(contentStream, worksheet, yPos);
                        yPos -= 20;
                    }
                    yPos -= 10;
                }

                // Recommendations
                contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
                drawText(contentStream, "Recommendations:", 50, yPos);
                contentStream.setFont(PDType1Font.HELVETICA, 10);
                yPos -= 20;

                for (Map.Entry<String, String> entry : report.getRecommendations().entrySet()) {
                    drawText(contentStream, entry.getKey() + ": " + entry.getValue(), 60, yPos);
                    yPos -= 20;
                }
            }

            // Convert to byte array
            ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
            document.save(byteArrayOutputStream);
            return byteArrayOutputStream.toByteArray();
        }
    }

    private void drawText(PDPageContentStream contentStream, String text, float x, float y) throws IOException {
        contentStream.beginText();
        contentStream.newLineAtOffset(x, y);
        contentStream.showText(text);
        contentStream.endText();
    }

    private void drawTableHeaders(PDPageContentStream contentStream, float y) throws IOException {
        contentStream.beginText();
        contentStream.newLineAtOffset(50, y);
        contentStream.showText("Worksheet No");
        contentStream.newLineAtOffset(100, 0);
        contentStream.showText("Marks Obtained");
        contentStream.newLineAtOffset(100, 0);
        contentStream.showText("Total Marks");
        contentStream.newLineAtOffset(100, 0);
        contentStream.showText("Strengths");
        contentStream.newLineAtOffset(100, 0);
        contentStream.showText("Weaknesses");
        contentStream.endText();
    }

    private void drawTableRow(PDPageContentStream contentStream, ReportResponseDTO.WorksheetDetailDTO worksheet, float y) throws IOException {
        contentStream.beginText();
        contentStream.newLineAtOffset(50, y);
        contentStream.showText(String.valueOf(worksheet.getWorksheetNumber()));
        contentStream.newLineAtOffset(100, 0);
        contentStream.showText(String.valueOf(worksheet.getMarksObtained()));
        contentStream.newLineAtOffset(100, 0);
        contentStream.showText(String.valueOf(worksheet.getTotalMarks()));
        contentStream.newLineAtOffset(100, 0);
        contentStream.showText(worksheet.getReadingStrengths());
        contentStream.newLineAtOffset(100, 0);
        contentStream.showText(worksheet.getReadingWeaknesses());
        contentStream.endText();
    }
}
