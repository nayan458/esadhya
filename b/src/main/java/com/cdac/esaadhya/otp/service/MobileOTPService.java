package com.cdac.esaadhya.otp.service;

import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.net.URL;
import java.net.URLEncoder;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.Random;

import javax.net.ssl.HttpsURLConnection;

import org.bson.Document;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.otp.model.IdentifierType;
import com.cdac.esaadhya.otp.model.OTPVerification;
import com.cdac.esaadhya.otp.repository.OTPVerificationRepository;

@Service
public class MobileOTPService {

    @Autowired
    private OTPVerificationRepository otpVerificationRepository;

    @Autowired
    private MongoTemplate mongoTemplate;

    public void generateAndSendMobileOTP(String mobileNumber) {
        // Fetch configuration
        Document config = mongoTemplate.getCollection("m_otp_config").find().first();
        if (config == null) {
            config = mongoTemplate.getCollection("m_otp").find().first();
        }
        if (config == null) {
            throw new RuntimeException("OTP configuration not found in the database");
        }

        int otpExpiryMinutes = config.getInteger("otp_expiry_time");

        // Get resend time in SECONDS
        int otpResendSeconds;
        if (config.containsKey("otp_resend_seconds")) {
            otpResendSeconds = config.getInteger("otp_resend_seconds");
        } else {
            Number resendTime = (Number) config.get("otp_resend_time");
            otpResendSeconds = (int) (resendTime.doubleValue() * 60);
        }

        // Find existing OTP verification record BY IDENTIFIER
        OTPVerification otpVerification = otpVerificationRepository.findByIdentifier(mobileNumber)
            .orElse(null);

        // Check if OTP exists and is still valid
        if (otpVerification != null && otpVerification.getOtpExpiryTime() != null 
            && LocalDateTime.now().isBefore(otpVerification.getOtpExpiryTime())) {

            // OTP exists and is still valid
            LocalDateTime resendAllowedTime = otpVerification.getOtpResendAllowedAt();

            if (LocalDateTime.now().isBefore(resendAllowedTime)) {
                // Resend NOT allowed yet
                long secondsRemaining = ChronoUnit.SECONDS.between(LocalDateTime.now(), resendAllowedTime);
                throw new RuntimeException("OTP already sent and still valid. Please wait " + secondsRemaining 
                    + " seconds before requesting a new OTP, or use the existing OTP.");
            }
        }

        // Generate new OTP
        int otpRef = new Random().nextInt(900000) + 100000;
        String otp = String.valueOf(otpRef);

        LocalDateTime now = LocalDateTime.now();
        
        // If record exists, update it; otherwise create new
        if (otpVerification != null) {
            // Update existing record (keeps the same auto-generated _id)
            otpVerification.setIdentifier(mobileNumber);
            otpVerification.setIdentifierType(IdentifierType.MOBILE.name());
            otpVerification.setEmail(null);
            otpVerification.setMobileNumber(mobileNumber);
            otpVerification.setOtpCode(otp);
            otpVerification.setOtpGeneratedAt(now);
            otpVerification.setOtpExpiryTime(now.plusMinutes(otpExpiryMinutes));
            otpVerification.setOtpResendAllowedAt(now.plusSeconds(otpResendSeconds));
            otpVerification.setAttemptCount(0);
            otpVerification.setLockedUntil(null);
            otpVerification.setIsVerified(false);
            otpVerification.setVerificationPurpose("LOGIN");
        } else {
            // Create new record (MongoDB will auto-generate _id)
            otpVerification = OTPVerification.builder()
                .identifier(mobileNumber)
                .identifierType(IdentifierType.MOBILE.name())
                .email(null)
                .mobileNumber(mobileNumber)
                .otpCode(otp)
                .otpGeneratedAt(now)
                .otpExpiryTime(now.plusMinutes(otpExpiryMinutes))
                .otpResendAllowedAt(now.plusSeconds(otpResendSeconds))
                .attemptCount(0)
                .lockedUntil(null)
                .isVerified(false)
                .verificationPurpose("LOGIN")
                .build();
        }
        
        otpVerificationRepository.save(otpVerification);

        // Send SMS
        try {
            int statusCode = sendOtp(mobileNumber, Integer.parseInt(otp), otpRef);

            if (statusCode != 200) {
                throw new RuntimeException("Failed to send SMS. Status code: " + statusCode);
            }
        } catch (IOException e) {
            System.err.println("Error sending SMS: " + e.getMessage());
            throw new RuntimeException("Failed to send SMS: " + e.getMessage());
        }
    }

    public boolean validateMobileOTP(String mobileNumber, String otp) {
        // Fetch configuration
        Document config = mongoTemplate.getCollection("m_otp_config").find().first();
        if (config == null) {
            config = mongoTemplate.getCollection("m_otp").find().first();
        }
        if (config == null) {
            throw new RuntimeException("OTP configuration not found in the database");
        }

        int maxAttempts = config.getInteger("otp_max_attempt");
        int lockDuration = config.getInteger("otp_locking_time");

        // Find OTP verification record BY IDENTIFIER
        OTPVerification otpVerification = otpVerificationRepository.findByIdentifier(mobileNumber)
            .orElseThrow(() -> new RuntimeException("Invalid mobile number or OTP not generated"));

        // Check lock status
        if (otpVerification.getLockedUntil() != null && LocalDateTime.now().isBefore(otpVerification.getLockedUntil())) {
            long minutesRemaining = ChronoUnit.MINUTES.between(LocalDateTime.now(), otpVerification.getLockedUntil());
            throw new RuntimeException("Account is locked. Please try again after " + minutesRemaining + " minutes.");
        }

        // Check if OTP expired
        if (LocalDateTime.now().isAfter(otpVerification.getOtpExpiryTime())) {
            otpVerificationRepository.delete(otpVerification); // Clean up expired OTP
            throw new RuntimeException("OTP has expired. Please request a new OTP.");
        }

        // Check OTP validity
        if (!otp.equals(otpVerification.getOtpCode())) {
            // Increment attempt counter
            otpVerification.setAttemptCount(otpVerification.getAttemptCount() + 1);

            // Lock the account if attempts exceed max allowed
            if (otpVerification.getAttemptCount() >= maxAttempts) {
                otpVerification.setLockedUntil(LocalDateTime.now().plusMinutes(lockDuration));
                otpVerificationRepository.save(otpVerification);
                throw new RuntimeException("Maximum OTP attempts exceeded. Account locked for " + lockDuration + " minutes.");
            }

            otpVerificationRepository.save(otpVerification);
            int attemptsLeft = maxAttempts - otpVerification.getAttemptCount();
            throw new RuntimeException("Invalid OTP. " + attemptsLeft + " attempts remaining.");
        }

        // OTP is valid - mark as verified and delete
        otpVerification.setIsVerified(true);
        otpVerificationRepository.save(otpVerification);
        
        // Delete the record after successful verification
        otpVerificationRepository.delete(otpVerification);
        
        return true;
    }

    @SuppressWarnings("deprecation")
    public static int sendOtp(String phoneNumber, Integer otp, Integer otpRef) throws IOException {
        String ValMobile = phoneNumber;
        String ValMessage = "Dear MANAS your OTP for login is " + otp + " OTP reference " + otpRef + ".CDAC";

        try {
            String ValMessagePlus = URLEncoder.encode(ValMessage, "UTF-8");
            String ValUserName = "manas";
            String ValSender = "CDACBL";
            String SecureKey = "ee7cc1e0-0f8a-4da2-8983-a7d5d418c2cb";
            String url = "https://msdgweb.mgov.gov.in/esms/sendsmsrequestDLT";

            // Prepare hash
            String ValHash = ValUserName + ValSender + ValMessage + SecureKey;
            MessageDigest sha512 = MessageDigest.getInstance("SHA-512");
            byte[] hash = sha512.digest(ValHash.getBytes());

            StringBuilder hexHash = new StringBuilder();
            for (byte b : hash) {
                String hex = String.format("%02x", b);
                hexHash.append(hex);
            }
            ValHash = hexHash.toString();

            // Construct final URL
            String FinalUrl = url + "?smsservicetype=singlemsg" + "&content=" + ValMessagePlus 
                + "&mobileno=" + ValMobile + "&senderid=" + ValSender + "&key=" + ValHash 
                + "&username=" + ValUserName + "&password=5d329d49c55a35635ed62d195827565d73f6b146" 
                + "&templateid=1007730312459274412";

            // Send POST request
            URL urls = new URL(FinalUrl);
            HttpsURLConnection con = (HttpsURLConnection) urls.openConnection();
            con.setRequestMethod("POST");
            con.setRequestProperty("User-Agent", "Mozilla/5.0");
            con.setRequestProperty("cache-control", "no-cache");

            return con.getResponseCode();

        } catch (UnsupportedEncodingException | NoSuchAlgorithmException e) {
            e.printStackTrace();
            throw new RuntimeException("Error preparing SMS OTP: " + e.getMessage());
        }
    }
}
