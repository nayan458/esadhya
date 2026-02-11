package com.cdac.esaadhya.iep.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.iep.model.IepPartA;
import com.cdac.esaadhya.iep.model.IepPartB;
import com.cdac.esaadhya.iep.model.IepSubtasks;
import com.cdac.esaadhya.iep.model.Iep_taskanalysisRecord;
import com.cdac.esaadhya.iep.repository.IepPartARepository;
import com.cdac.esaadhya.iep.repository.IepPartBRepository;
import com.cdac.esaadhya.iep.repository.IepSubtasksRepository;
import com.cdac.esaadhya.iep.service.IepService;

@RestController
@CrossOrigin
public class IepController {

	@Autowired
	private IepPartARepository iepRepository;

	@Autowired
	private IepPartBRepository ieppartbrepository;

	@Autowired
	private IepSubtasksRepository iepsubtaskrepository;

	@Autowired
	private IepService iepservice;

	@Autowired
	private IepService taskAnalysisService;

//	@PostMapping("/api/iepparta/save")
//	public ResponseEntity<?> submitIepPartA(@RequestBody IepPartA ieppartA) {
//		try {
//			System.out.println("📝 Saving IEP Part A for childId: " + ieppartA.getChildId());
//			
//			// ✅ Changed from registrationNo to childId
//			IepPartA existingiepA = iepRepository.findByChildId(ieppartA.getChildId());
//
//			if (existingiepA != null) {
//				System.out.println("✏️ Updating existing IEP Part A");
//				
//				List<String> oldgoals = new ArrayList<>();
//				for (IepPartA.AnnualGoal annualgoal : existingiepA.getAnnualGoals()) {
//					HashMap<String, Boolean> shortgoal = annualgoal.getShorttermgoal();
//					oldgoals.addAll(shortgoal.keySet());
//				}
//
//				existingiepA.setDateofitp(ieppartA.getDateofitp());
//				existingiepA.setMothertounge(ieppartA.getMothertounge());
//				existingiepA.setSignificantinformation(ieppartA.getSignificantinformation());
//				existingiepA.setAssociatedcondition(ieppartA.getAssociatedcondition());
//				existingiepA.setRefferaltoservices(ieppartA.getRefferaltoservices());
//				existingiepA.setAnnualGoals(ieppartA.getAnnualGoals());
//
//				IepPartA savediep = iepRepository.save(existingiepA);
//
//				List<String> newgoals = new ArrayList<>();
//
//				for (IepPartA.AnnualGoal annualgoal : savediep.getAnnualGoals()) {
//					HashMap<String, Boolean> shortgoal = annualgoal.getShorttermgoal();
//					newgoals.addAll(shortgoal.keySet());
//				}
//				oldgoals.removeAll(newgoals);
//
//				// ✅ Delete orphaned records using childId
//				for (String s : oldgoals) {
//					ieppartbrepository.deleteByChildIdAndShorttermgoal(savediep.getChildId(), s);
//					iepsubtaskrepository.deleteByChildIdAndShorttermgoal(savediep.getChildId(), s);
//				}
//
//				System.out.println("✅ Updated existing record successfully");
//				return ResponseEntity.ok("Updated existing record");
//			}
//
//			iepRepository.save(ieppartA);
//			System.out.println("✅ Saved new record successfully");
//			return ResponseEntity.ok("Saved new record");
//
//		} catch (Exception e) {
//			System.err.println("❌ Error saving IEP Part A: " + e.getMessage());
//			e.printStackTrace();
//			return ResponseEntity.badRequest().body(e.getMessage());
//		}
//	}

	@PostMapping("/api/iepparta/save")
	public ResponseEntity<?> submitIepPartA(@RequestBody IepPartA ieppartA) {
		try {
			System.out.println("📝 Saving IEP Part A for childId: " + ieppartA.getChildId());

			// ✅ Sanitize short-term goal keys BEFORE any processing
			sanitizeAnnualGoals(ieppartA.getAnnualGoals());

			// Check if record exists
			IepPartA existingiepA = iepRepository.findByChildId(ieppartA.getChildId());

			if (existingiepA != null) {
				System.out.println("✏️ Updating existing IEP Part A");

				// ✅ Sanitize existing goals too for proper comparison
				sanitizeAnnualGoals(existingiepA.getAnnualGoals());

				List<String> oldgoals = new ArrayList<>();
				for (IepPartA.AnnualGoal annualgoal : existingiepA.getAnnualGoals()) {
					HashMap<String, Boolean> shortgoal = annualgoal.getShorttermgoal();
					if (shortgoal != null) {
						oldgoals.addAll(shortgoal.keySet());
					}
				}

				existingiepA.setDateofitp(ieppartA.getDateofitp());
				existingiepA.setMothertounge(ieppartA.getMothertounge());
				existingiepA.setSignificantinformation(ieppartA.getSignificantinformation());
				existingiepA.setAssociatedcondition(ieppartA.getAssociatedcondition());
				existingiepA.setRefferaltoservices(ieppartA.getRefferaltoservices());
				existingiepA.setAnnualGoals(ieppartA.getAnnualGoals());

				IepPartA savediep = iepRepository.save(existingiepA);

				List<String> newgoals = new ArrayList<>();

				for (IepPartA.AnnualGoal annualgoal : savediep.getAnnualGoals()) {
					HashMap<String, Boolean> shortgoal = annualgoal.getShorttermgoal();
					if (shortgoal != null) {
						newgoals.addAll(shortgoal.keySet());
					}
				}

				oldgoals.removeAll(newgoals);

				// Delete orphaned records using childId
				for (String s : oldgoals) {
					System.out.println("🗑️ Deleting orphaned goal: " + s);
					ieppartbrepository.deleteByChildIdAndShorttermgoal(savediep.getChildId(), s);
					iepsubtaskrepository.deleteByChildIdAndShorttermgoal(savediep.getChildId(), s);
				}

				System.out.println("✅ Updated existing record successfully");
				return ResponseEntity.ok("Updated existing record");
			}

			iepRepository.save(ieppartA);
			System.out.println("✅ Saved new record successfully");
			return ResponseEntity.ok("Saved new record");

		} catch (Exception e) {
			System.err.println("❌ Error saving IEP Part A: " + e.getMessage());
			e.printStackTrace();
			return ResponseEntity.badRequest().body(e.getMessage());
		}
	}

	/**
	 * Sanitizes HashMap keys by replacing dots with underscores MongoDB doesn't
	 * allow dots in map keys
	 */
	private void sanitizeAnnualGoals(List<IepPartA.AnnualGoal> annualGoals) {
		if (annualGoals == null)
			return;

		for (IepPartA.AnnualGoal annualGoal : annualGoals) {
			if (annualGoal.getShorttermgoal() != null) {
				HashMap<String, Boolean> sanitizedMap = new HashMap<>();

				annualGoal.getShorttermgoal().forEach((key, value) -> {
					// Replace dots, slashes, and other problematic characters
					String cleanKey = key.replace(".", "_").replace("/", "-");
					sanitizedMap.put(cleanKey, value);
				});

				annualGoal.setShorttermgoal(sanitizedMap);
			}
		}
	}

	// ✅ Changed endpoint and parameter
	@GetMapping("api/getiepparta/{childId}")
	public ResponseEntity<?> getIepPartA(@PathVariable String childId) {
		try {
			System.out.println("📖 Fetching IEP Part A for childId: " + childId);

			IepPartA ieppartA = iepRepository.findByChildId(childId);

			if (ieppartA != null) {
				System.out.println("✅ Found IEP Part A");
				return ResponseEntity.ok(ieppartA);
			} else {
				System.out.println("⚠️ IEP Part A not found");
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Resource not found");
			}
		} catch (Exception e) {
			System.err.println("❌ Error fetching IEP Part A: " + e.getMessage());
			return ResponseEntity.badRequest().body(e.getMessage());
		}
	}

	@PostMapping("api/ieppartb/save")
	public ResponseEntity<?> submitIepPartB(@RequestBody IepPartB ieppartB) {
		try {
			System.out.println("📝 Saving IEP Part B for childId: " + ieppartB.getChildId());

			// ✅ Changed to use childId
			IepPartB existingieppartb = ieppartbrepository.findByChildIdAndShorttermgoal(ieppartB.getChildId(),
					ieppartB.getShorttermgoal());

			if (existingieppartb != null) {
				System.out.println("✏️ Updating existing IEP Part B");

				existingieppartb.setAnnualgoal(ieppartB.getAnnualgoal());
				existingieppartb.setDateofevaluation(ieppartB.getDateofevaluation());
				existingieppartb.setDateoffilinfieppartB(ieppartB.getDateoffilinfieppartB());
				existingieppartb.setDateoffilingitp(ieppartB.getDateoffilingitp());
				existingieppartb.setDateofcompletion(ieppartB.getDateofcompletion());
				existingieppartb.setDomain(ieppartB.getDomain());
				existingieppartb.setDateofprogramming(ieppartB.getDateofprogramming());
				existingieppartb.setEvaluation(ieppartB.getEvaluation());
				existingieppartb.setItpno(ieppartB.getItpno());
				existingieppartb.setMaterialneeded(ieppartB.getMaterialneeded());
				existingieppartb.setPersonresponsible(ieppartB.getPersonresponsible());
				existingieppartb.setPresentfunctioninglevel(ieppartB.getPresentfunctioninglevel());
				existingieppartb.setProcedure(ieppartB.getProcedure());
				existingieppartb.setReinforcement(ieppartB.getReinforcement());
				existingieppartb.setSpecificobjectives(ieppartB.getSpecificobjectives());
				existingieppartb.setShorttermgoal(ieppartB.getShorttermgoal());
				existingieppartb.setSignaturefile(ieppartB.getSignaturefile());

				ieppartbrepository.save(existingieppartb);
				System.out.println("✅ Updated IEP Part B successfully");
				return ResponseEntity.ok(null);
			}

			// Making true the shortterm goal in ieppart a
			Boolean flag = false;
			IepPartA partA = iepRepository.findByChildId(ieppartB.getChildId());

			for (IepPartA.AnnualGoal annualgoal : partA.getAnnualGoals()) {
				if (annualgoal.getDomain().equals(ieppartB.getDomain())) {
					HashMap<String, Boolean> shortgoal = annualgoal.getShorttermgoal();
					if (shortgoal.containsKey(ieppartB.getShorttermgoal())) {
						shortgoal.put(ieppartB.getShorttermgoal(), true);
						iepRepository.save(partA);
						System.out.println("✅ Short term goal marked as complete");
						flag = true;
					} else {
						return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Short Term goal not exist");
					}
				}
			}

			if (!flag) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Domain not Exist in the IEP Part A");
			}

			ieppartbrepository.save(ieppartB);
			System.out.println("✅ Saved new IEP Part B successfully");
			return ResponseEntity.ok(null);

		} catch (Exception e) {
			System.err.println("❌ Error saving IEP Part B: " + e.getMessage());
			e.printStackTrace();
			return ResponseEntity.badRequest().body(e.getMessage());
		}
	}

	// ✅ Changed endpoint parameters
	@GetMapping("api/getieppartb/completed/{childId}/{shorttermgoal}")
	public ResponseEntity<?> getCompleteIepB(@PathVariable String childId, @PathVariable String shorttermgoal) {
		try {
			System.out.println("📖 Fetching completed IEP Part B for childId: " + childId);

			IepPartB iepb = ieppartbrepository.findByChildIdAndShorttermgoal(childId, shorttermgoal);

			if (iepb != null) {
				System.out.println("✅ Found IEP Part B");
				return ResponseEntity.ok(iepb);
			} else {
				System.out.println("⚠️ No shortterm goal found");
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No shortterm goal found");
			}
		} catch (Exception e) {
			System.err.println("❌ Error fetching IEP Part B: " + e.getMessage());
			return ResponseEntity.badRequest().body(e.getMessage());
		}
	}

	// ✅ Changed endpoint parameter
	@GetMapping("api/getieppartb/shorttermgoals/{childId}")
	public ResponseEntity<?> getIepPartB(@PathVariable String childId) {
		try {
			System.out.println("📖 Fetching short term goals for childId: " + childId);

			List<IepPartB> ieppartblist = ieppartbrepository.findByChildId(childId);

			if (ieppartblist == null || ieppartblist.isEmpty()) {
				System.out.println("⚠️ No IEP Part B found");
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Resource Not Found");
			}

			List<Map<String, String>> responselist = new ArrayList<>();

			for (IepPartB iep : ieppartblist) {
				if (!iep.getSubtasksetted()) {
					Map<String, String> mp = new HashMap<>();
					mp.put("domain", iep.getDomain());
					mp.put("annualgoal", iep.getAnnualgoal());
					mp.put("shorttermgoal", iep.getShorttermgoal());
					responselist.add(mp);
				}
			}

			System.out.println("✅ Found " + responselist.size() + " short term goals");
			return ResponseEntity.ok(responselist);

		} catch (Exception e) {
			System.err.println("❌ Error fetching short term goals: " + e.getMessage());
			return ResponseEntity.badRequest().body(e.getMessage());
		}
	}

	// ✅ Changed endpoint parameter
	@GetMapping("api/getieppartb/shorttermgoals/completed/{childId}")
	public ResponseEntity<?> getIepPartBcompleted(@PathVariable String childId) {
		try {
			System.out.println("📖 Fetching completed short term goals for childId: " + childId);

			List<IepPartB> ieppartblist = ieppartbrepository.findByChildId(childId);

			if (ieppartblist == null || ieppartblist.isEmpty()) {
				System.out.println("⚠️ No IEP Part B found");
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Resource Not Found");
			}

			List<Map<String, String>> responselist = new ArrayList<>();

			for (IepPartB iep : ieppartblist) {
				if (iep.getSubtasksetted()) {
					Map<String, String> mp = new HashMap<>();
					mp.put("domain", iep.getDomain());
					mp.put("annualgoal", iep.getAnnualgoal());
					mp.put("shorttermgoal", iep.getShorttermgoal());
					responselist.add(mp);
				}
			}

			System.out.println("✅ Found " + responselist.size() + " completed short term goals");
			return ResponseEntity.ok(responselist);

		} catch (Exception e) {
			System.err.println("❌ Error fetching completed goals: " + e.getMessage());
			return ResponseEntity.badRequest().body(e.getMessage());
		}
	}

	@PostMapping("api/iepsubtasks/save")
	public ResponseEntity<?> saveIepSubtasks(@RequestBody IepSubtasks iepsubtasks) {
		try {
			System.out.println("📝 Saving IEP subtasks for childId: " + iepsubtasks.getChildId());

			// ✅ Changed to use childId
			IepPartB existingieppartb = ieppartbrepository.findByChildIdAndShorttermgoal(iepsubtasks.getChildId(),
					iepsubtasks.getShorttermgoal());

			if (existingieppartb == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Short Term goal is not listed");
			}

			if (existingieppartb.getSubtasksetted()) {
				return ResponseEntity.badRequest().body("Subtask for this shortterm goal already set");
			}

			iepsubtaskrepository.save(iepsubtasks);
			existingieppartb.setSubtasksetted(true);
			ieppartbrepository.save(existingieppartb);

			System.out.println("✅ Subtasks saved successfully");
			return ResponseEntity.ok("Data saved");

		} catch (Exception e) {
			System.err.println("❌ Error saving subtasks: " + e.getMessage());
			return ResponseEntity.badRequest().body(e.getMessage());
		}
	}

	// ✅ Changed endpoint parameters
	@GetMapping("api/iepsubtasks/getsubtasks/{childId}/{shorttermgoal}")
	public ResponseEntity<?> getsubtasks(@PathVariable String childId, @PathVariable String shorttermgoal) {
		try {
			System.out.println("📖 Fetching subtasks for childId: " + childId);

			IepPartB iepb = ieppartbrepository.findByChildIdAndShorttermgoal(childId, shorttermgoal);

			if (!iepb.getSubtasksetted()) {
				return ResponseEntity.badRequest().body("Subtasks are not set for this shortterm goal");
			}

			IepSubtasks iepsubtask = iepsubtaskrepository.findByChildIdAndShorttermgoal(childId, shorttermgoal);

			if (iepsubtask == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No short term goal exist");
			}

			System.out.println("✅ Found " + iepsubtask.getSubtasks().size() + " subtasks");
			return ResponseEntity.ok(iepsubtask.getSubtasks());

		} catch (Exception e) {
			System.err.println("❌ Error fetching subtasks: " + e.getMessage());
			return ResponseEntity.badRequest().body(e.getMessage());
		}
	}

	// ✅ Changed endpoint parameter
	@GetMapping("api/iepreport/get/{childId}")
	public ResponseEntity<byte[]> getReport(@PathVariable String childId) {
		try {
			System.out.println("📄 Generating IEP report for childId: " + childId);

			byte[] pdfBytes = iepservice.generateIepPartAReport(childId);

			HttpHeaders headers = new HttpHeaders();
			headers.setContentType(MediaType.APPLICATION_PDF);
			headers.setContentDispositionFormData("filename", "iep-assessment-report.pdf");

			System.out.println("✅ Report generated successfully");
			return ResponseEntity.ok().headers(headers).body(pdfBytes);

		} catch (Exception e) {
			System.err.println("❌ Error generating report: " + e.getMessage());
			e.printStackTrace();
			return ResponseEntity.internalServerError().build();
		}
	}

	// ✅ Changed endpoint parameters
	@GetMapping("api/sessions/{childId}/{shorttermgoal}")
	public ResponseEntity<List<Iep_taskanalysisRecord>> getSessions(@PathVariable String childId,
			@PathVariable String shorttermgoal) {

		System.out.println("📖 Fetching sessions for childId: " + childId);

		List<Iep_taskanalysisRecord> sessions = taskAnalysisService.getSessionsByChildIdAndGoal(childId, shorttermgoal);

		System.out.println("✅ Found " + sessions.size() + " sessions");
		return new ResponseEntity<>(sessions, HttpStatus.OK);
	}

	@PostMapping("api/submit-session")
	public ResponseEntity<Iep_taskanalysisRecord> submitSession(@RequestBody Iep_taskanalysisRecord session) {
		System.out.println("📝 Submitting session for childId: " + session.getChildId());

		Iep_taskanalysisRecord savedSession = taskAnalysisService.submitSession(session);

		System.out.println("✅ Session submitted successfully");
		return new ResponseEntity<>(savedSession, HttpStatus.CREATED);
	}

	// ✅ Changed endpoint parameters
	@GetMapping("api/get/iep/shorttermgoal/completetiondate/{childId}/{shorttermgoal}")
	public ResponseEntity<?> getcompletetiondate(@PathVariable String childId, @PathVariable String shorttermgoal) {

		try {
			System.out.println("📖 Fetching completion date for childId: " + childId);

			IepPartB existingieppartb = ieppartbrepository.findByChildIdAndShorttermgoal(childId, shorttermgoal);

			if (existingieppartb != null) {
				System.out.println("✅ Found completion date");
				return ResponseEntity.ok(existingieppartb.getDateofcompletion());
			} else {
				System.out.println("⚠️ No shortterm goal found");
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No shortterm goal found");
			}
		} catch (Exception e) {
			System.err.println("❌ Error fetching completion date: " + e.getMessage());
			return ResponseEntity.badRequest().body(e.getMessage());
		}
	}
}
