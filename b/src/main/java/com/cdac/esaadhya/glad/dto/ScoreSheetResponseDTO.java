//package com.cdac.esaadhya.glad.dto;
//
//import lombok.Data;
//import java.util.Date;
//import java.util.List;
//
//@Data
//public class ScoreSheetResponseDTO {
//    private String childId;
//    private String name;
//    private String age; 
//    private String className;
//    private String subjectName;
//    private Date startDateTime;
//    private Date endDateTime;
//    private int totalMarks;
//    private int marksObtained;
//    private double percentage;
//    private List<WorksheetDetailDTO> worksheetDetails;
//
//    @Data
//    public static class WorksheetDetailDTO {
//        private String worksheetId;
//        private int marksObtainedInWrksheet;
//        private int totalMarksInWrksheet;
//        private List<ItemDetailDTO> items;
//    }
//
//    @Data
//    public static class ItemDetailDTO {
//        private String itemId;
//        private String itemName;
//        private String whetherAnswered;
//    }
//}

package com.cdac.esaadhya.glad.dto;

import lombok.Data;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Data
public class ScoreSheetResponseDTO {
	private String childId;
	private String name = "Ayush";
	private String age = "28";
	private String className;
	private String subjectName;
	private Date startDateTime;
	private Date endDateTime;
	private int totalMarks;
	private int marksObtained;
	private double percentage;
	private List<WorksheetDetailDTO> worksheetDetails = new ArrayList<>();

	@Data
	public static class WorksheetDetailDTO {
		private String worksheetId;
		private int marksObtainedInWrksheet;
		private int totalMarksInWrksheet;
		private String worksheetNumber;
		private List<ItemDetailDTO> items;
	}

	@Data
	public static class ItemDetailDTO {
		private String itemId;
		private String itemName;
		private String whetherAnswered;
	}
}
