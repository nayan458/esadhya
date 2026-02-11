// import React, { useState, useEffect, useCallback } from "react";
// import axios from "axios";
// import {
//     Box,
//     Card,
//     CardContent,
//     TextField,
//     Typography,
//     Button,
//     Grid,
//     Snackbar,
//     Alert,
//     CircularProgress,
//     Paper,
//     Chip,
//     Dialog,
//     DialogActions,
//     DialogContent,
//     DialogTitle,
//     IconButton,
//     InputAdornment,
//     Divider,
//     Avatar,
//     Collapse,
// } from "@mui/material";
// import { format } from "date-fns";

// // Icons
// import EmailIcon from "@mui/icons-material/Email";
// import SendIcon from "@mui/icons-material/Send";
// import SchoolIcon from "@mui/icons-material/School";
// import BusinessIcon from "@mui/icons-material/Business";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";
// import ContentCopyIcon from "@mui/icons-material/ContentCopy";
// import RefreshIcon from "@mui/icons-material/Refresh";
// import VpnKeyIcon from "@mui/icons-material/VpnKey";
// import InfoIcon from "@mui/icons-material/Info";
// import AccessTimeIcon from "@mui/icons-material/AccessTime";
// import WarningIcon from "@mui/icons-material/Warning";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
// import BlockIcon from "@mui/icons-material/Block";
// import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
// import { styled } from "@mui/system";
// import axiosInstance from "../services/axiosInterceptor";
// import { useAuth } from "../contexts/AuthContext";

// // Your app's color theme
// const AppColors = {
//     primary: "#f06d24",
//     secondary: "#d43a82",
//     gradient: "linear-gradient(135deg, #f06d24, #d43a82)",
//     primaryLight: "#fff7f3",
//     secondaryLight: "#fdf2f8",
//     grayLight: "#f8fafc",
//     grayMedium: "#f1f5f9",
//     textPrimary: "#1e293b",
//     textSecondary: "#64748b",
//     success: "#10b981",
//     successLight: "#ecfdf5",
//     warning: "#f59e0b",
//     warningLight: "#fef3c7",
//     info: "#3b82f6",
//     infoLight: "#eff6ff",
//     error: "#ef4444",
//     errorLight: "#fef2f2",
// };

// // Styled components
// const GradientButton = styled(Button)(() => ({
//     background: AppColors.gradient,
//     color: "#fff",
//     fontWeight: 600,
//     textTransform: "none",
//     padding: "10px 24px",
//     fontSize: "14px",
//     borderRadius: 8,
//     boxShadow: "none",
//     "&:not(.Mui-disabled):hover": {
//         background: AppColors.gradient,
//         boxShadow: "0 2px 8px rgba(240, 109, 36, 0.25)",
//         transform: "translateY(-1px)",
//     },
//     "&.Mui-disabled": {
//         background: "#e2e8f0",
//         color: "#94a3b8",
//     },
// }));

// const SoftCard = styled(Card)(() => ({
//     borderRadius: 16,
//     boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
//     border: "1px solid #f1f5f9",
//     overflow: "hidden",
//     backgroundColor: "#fff",
//     position: "relative",
//     // "&::before": {
//     //     content: '""',
//     //     position: "absolute",
//     //     top: 0,
//     //     left: 0,
//     //     right: 0,
//     //     height: 4,
//     //     background: AppColors.gradient,
//     // },
// }));

// const InfoCard = styled(Paper)(({ theme, variant = "primary" }) => ({
//     padding: theme.spacing(2.5),
//     borderRadius: 12,
//     textAlign: "center",
//     border: "1px solid",
//     transition: "all 0.2s ease",
//     height: "100%",
//     ...(variant === "primary" && {
//         backgroundColor: AppColors.primaryLight,
//         borderColor: "#fed7aa",
//     }),
//     ...(variant === "secondary" && {
//         backgroundColor: AppColors.secondaryLight,
//         borderColor: "#f9a8d4",
//     }),
//     ...(variant === "gray" && {
//         backgroundColor: AppColors.grayLight,
//         borderColor: AppColors.grayMedium,
//     }),
//     ...(variant === "info" && {
//         backgroundColor: AppColors.infoLight,
//         borderColor: "#bfdbfe",
//     }),
//     ...(variant === "warning" && {
//         backgroundColor: AppColors.warningLight,
//         borderColor: "#fde68a",
//     }),
//     ...(variant === "success" && {
//         backgroundColor: AppColors.successLight,
//         borderColor: "#86efac",
//     }),
//     ...(variant === "error" && {
//         backgroundColor: AppColors.errorLight,
//         borderColor: "#fca5a5",
//     }),
// }));

// const SchoolPasscodeGenerator = () => {

//     // State management
//     // const [formData, setFormData] = useState({
//     //     email: "",
//     //     schoolId: "SCH001",
//     //     schoolRegNumber: "REG12345",
//     // });

//     const { user, profileData, getRoleDisplayName } = useAuth();

//     const isSchoolAdmin =
//         profileData?.roles?.includes("SCHOOL_ADMIN") ||
//         profileData?.adminName !== undefined;

//     // State
//     const [formData, setFormData] = useState({
//         email: "",
//         // schoolId: "",
//         schoolRegNumber: "",
//     });

//     // Set schoolId & schoolRegNumber when profileData loads
//     useEffect(() => {
//         if (isSchoolAdmin && profileData) {
//             setFormData(prev => ({
//                 ...prev,
//                 // schoolId: profileData.schoolId || "",
//                 schoolRegNumber: profileData.schoolRegNumber || "",
//             }));
//         }
//     }, [profileData, isSchoolAdmin]);

//     const [loading, setLoading] = useState(false);
//     const [checkingEmail, setCheckingEmail] = useState(false);
//     const [existingPasscode, setExistingPasscode] = useState(null);
//     const [usedPasscode, setUsedPasscode] = useState(null);
//     const [showExistingPasscode, setShowExistingPasscode] = useState(false);
//     const [generatedPasscode, setGeneratedPasscode] = useState(null);
//     const [successDialogOpen, setSuccessDialogOpen] = useState(false);

//     // Snackbar state
//     const [snackbar, setSnackbar] = useState({
//         open: false,
//         message: "",
//         severity: "success",
//     });

//     // Validate email
//     const isValidEmail = (email) => {
//         return /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email);
//     };

//     //  UPDATED: Enhanced email check function with used passcode detection
//     const checkExistingPasscode = useCallback(async (email) => {
//         if (!email.trim() || !isValidEmail(email)) {
//             setExistingPasscode(null);
//             setUsedPasscode(null);
//             return;
//         }

//         setCheckingEmail(true);
//         try {
//             const response = await axiosInstance.get(
//                 `/api/schooladmin/passcode/search?email=${encodeURIComponent(email.trim())}`
//             );

//             if (response.data.success && response.data.data.length > 0) {
//                 // Find the most recent active passcode (not used, not expired)
//                 const activePasscode = response.data.data.find(p =>
//                     p.isActive && !p.isUsed && new Date(p.expiryDate) > new Date()
//                 );

//                 // Find used passcodes
//                 const usedPasscodes = response.data.data.filter(p => p.isUsed);
//                 const mostRecentUsed = usedPasscodes.length > 0 ? usedPasscodes[0] : null;

//                 if (activePasscode) {
//                     setExistingPasscode(activePasscode);
//                     setUsedPasscode(null);
//                 } else if (mostRecentUsed) {
//                     setExistingPasscode(null);
//                     setUsedPasscode(mostRecentUsed);
//                 } else {
//                     // Check for expired passcodes
//                     const expiredPasscodes = response.data.data.filter(p =>
//                         new Date(p.expiryDate) <= new Date()
//                     );
//                     if (expiredPasscodes.length > 0) {
//                         setExistingPasscode(null);
//                         setUsedPasscode(null);
//                     } else {
//                         setExistingPasscode(null);
//                         setUsedPasscode(null);
//                     }
//                 }
//             } else {
//                 setExistingPasscode(null);
//                 setUsedPasscode(null);
//             }
//         } catch (error) {
//             console.error("Error checking existing passcode:", error);
//             setExistingPasscode(null);
//             setUsedPasscode(null);
//         } finally {
//             setCheckingEmail(false);
//         }
//     }, []);

//     // Debounce effect for email input
//     useEffect(() => {
//         // Clear existing passcode when email is empty or invalid
//         if (!formData.email.trim() || !isValidEmail(formData.email)) {
//             setExistingPasscode(null);
//             setUsedPasscode(null);
//             setCheckingEmail(false);
//             return;
//         }

//         // Set loading state immediately for better UX
//         setCheckingEmail(true);

//         // Debounce timer - wait 800ms after user stops typing
//         const debounceTimer = setTimeout(() => {
//             checkExistingPasscode(formData.email);
//         }, 800);

//         // Cleanup function - cancel the timer if email changes
//         return () => {
//             clearTimeout(debounceTimer);
//         };
//     }, [formData.email, checkExistingPasscode]);

//     // Handle input changes
//     const handleInputChange = (event) => {
//         const { name, value } = event.target;
//         setFormData(prev => ({
//             ...prev,
//             [name]: value
//         }));
//     };

//     // Generate passcode
//     const handleGeneratePasscode = async () => {
//         if (!formData.email.trim()) {
//             setSnackbar({
//                 open: true,
//                 message: "Please enter an email address",
//                 severity: "error",
//             });
//             return;
//         }

//         if (!isValidEmail(formData.email)) {
//             setSnackbar({
//                 open: true,
//                 message: "Please enter a valid email address",
//                 severity: "error",
//             });
//             return;
//         }

//         setLoading(true);

//         try {
//             const response = await axiosInstance.post("/api/schooladmin/passcode/generate", {
//                 email: formData.email,
//                 // schoolId: formData.schoolId,
//                 schoolRegNumber: formData.schoolRegNumber,
//             });

//             if (response.data.success) {
//                 const passcodeData = response.data.data;
//                 setGeneratedPasscode(passcodeData);
//                 setSuccessDialogOpen(true);
//                 setExistingPasscode(null);
//                 setUsedPasscode(null);

//                 setSnackbar({
//                     open: true,
//                     message: "New passcode generated and sent successfully!",
//                     severity: "success",
//                 });
//             }
//         } catch (error) {
//             console.error("Error generating passcode:", error);
//             setSnackbar({
//                 open: true,
//                 message: error.response?.data?.message || "Failed to generate passcode",
//                 severity: "error",
//             });
//         } finally {
//             setLoading(false);
//         }
//     };

//     // Copy to clipboard
//     const handleCopyPasscode = async (passcode) => {
//         try {
//             await navigator.clipboard.writeText(passcode);
//             setSnackbar({
//                 open: true,
//                 message: "Passcode copied to clipboard!",
//                 severity: "success",
//             });
//         } catch (err) {
//             setSnackbar({
//                 open: true,
//                 message: "Failed to copy passcode",
//                 severity: "error",
//             });
//         }
//     };

//     // Handle snackbar close
//     const handleCloseSnackbar = () => {
//         setSnackbar(prev => ({ ...prev, open: false }));
//     };

//     // Reset form
//     const handleReset = () => {
//         setFormData(prev => ({
//             ...prev,
//             email: ""
//         }));
//         setGeneratedPasscode(null);
//         setExistingPasscode(null);
//         setUsedPasscode(null);
//     };

//     // Get time remaining for existing passcode
//     const getTimeRemaining = (expiryDate) => {
//         const now = new Date();
//         const expiry = new Date(expiryDate);
//         const diffTime = expiry - now;
//         const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

//         if (diffDays > 1) {
//             return `${diffDays} days`;
//         } else if (diffDays === 1) {
//             return "1 day";
//         } else {
//             const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
//             return diffHours > 0 ? `${diffHours} hours` : "Expires soon";
//         }
//     };

//     return (
//         <>
//             <SoftCard sx={{ maxWidth: 1000, mx: "auto", mt: 2 }}>
//                 {/* Header */}
//                 <Box sx={{ p: 3, textAlign: "center" }}>
//                     <Avatar
//                         sx={{
//                             background: AppColors.gradient,
//                             width: 64,
//                             height: 64,
//                             mx: "auto",
//                             mb: 2,
//                         }}
//                     >
//                         <VpnKeyIcon sx={{ fontSize: 32 }} />
//                     </Avatar>

//                     <Typography
//                         variant="h5"
//                         fontWeight={700}
//                         color={AppColors.textPrimary}
//                         sx={{ mb: 1 }}
//                     >
//                         School Passcode Generator
//                     </Typography>

//                     <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mb: 2, flexWrap: "wrap" }}>
//                         {/* <Chip
//                             label={`School: ${formData.schoolId}`}
//                             size="small"
//                             sx={{
//                                 bgcolor: AppColors.primaryLight,
//                                 color: AppColors.primary,
//                                 fontWeight: 500,
//                                 fontSize: "0.75rem",
//                             }}
//                         /> */}
//                         <Chip
//                             label={`Reg: ${formData.schoolRegNumber}`}
//                             size="small"
//                             sx={{
//                                 bgcolor: AppColors.secondaryLight,
//                                 color: AppColors.secondary,
//                                 fontWeight: 500,
//                                 fontSize: "0.75rem",
//                             }}
//                         />
//                     </Box>

//                     <Typography
//                         variant="body2"
//                         color={AppColors.textSecondary}
//                         sx={{ maxWidth: 500, mx: "auto" }}
//                     >
//                         Generate secure passcodes for user registration. The passcode will be sent to the recipient's email address.
//                     </Typography>
//                 </Box>

//                 <Divider />

//                 <CardContent>
//                     <Grid container spacing={3}>
//                         {/* Email Input Section */}
//                         <Grid size={{ xs: 12 }}>
//                             <Typography
//                                 variant="subtitle1"
//                                 fontWeight={600}
//                                 color={AppColors.textPrimary}
//                                 sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}
//                             >
//                                 <EmailIcon fontSize="small" color="action" />
//                                 Recipient Information
//                             </Typography>

//                             <TextField
//                                 fullWidth
//                                 label="Email Address"
//                                 variant="outlined"
//                                 name="email"
//                                 type="email"
//                                 value={formData.email}
//                                 onChange={handleInputChange}
//                                 placeholder="Enter recipient's email address"
//                                 required
//                                 sx={{
//                                     '& .MuiOutlinedInput-root': {
//                                         borderRadius: 2,
//                                         backgroundColor: AppColors.grayLight,
//                                         transition: "all 0.2s ease",
//                                         '& fieldset': {
//                                             borderColor: AppColors.grayMedium,
//                                         },
//                                         '&:hover fieldset': {
//                                             borderColor: AppColors.primary,
//                                         },
//                                         '&.Mui-focused fieldset': {
//                                             borderColor: AppColors.primary,
//                                             borderWidth: 2,
//                                         },
//                                         '&.Mui-focused': {
//                                             backgroundColor: "#fff",
//                                         },
//                                     },
//                                     '& .MuiInputLabel-root': {
//                                         color: AppColors.textSecondary,
//                                         '&.Mui-focused': {
//                                             color: AppColors.primary,
//                                         },
//                                     },
//                                 }}
//                                 InputProps={{
//                                     startAdornment: (
//                                         <InputAdornment position="start">
//                                             <EmailIcon sx={{ color: AppColors.textSecondary, fontSize: 20 }} />
//                                         </InputAdornment>
//                                     ),
//                                     endAdornment: checkingEmail && (
//                                         <InputAdornment position="end">
//                                             <CircularProgress size={20} />
//                                         </InputAdornment>
//                                     ),
//                                 }}
//                             />

//                             {/* Real-time validation feedback */}
//                             {formData.email && !isValidEmail(formData.email) && (
//                                 <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block' }}>
//                                     Please enter a valid email address
//                                 </Typography>
//                             )}
//                         </Grid>

//                         {/* ✅ NEW: Used Passcode Information Card */}
//                         <Grid size={{ xs: 12 }}>
//                             <Collapse in={!!usedPasscode}>
//                                 {usedPasscode && (
//                                     <InfoCard variant="success" sx={{ mb: 2 }}>
//                                         <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, mb: 2 }}>
//                                             <CheckCircleOutlineIcon sx={{ color: AppColors.success }} />
//                                             <Typography variant="subtitle2" fontWeight={600} color={AppColors.success}>
//                                                 Passcode Already Used - Registration Complete
//                                             </Typography>
//                                         </Box>

//                                         <Box sx={{ textAlign: "center", mb: 2 }}>
//                                             <Typography variant="body2" color={AppColors.textSecondary} sx={{ mb: 1 }}>
//                                                 This email has already completed registration using a passcode.
//                                             </Typography>

//                                             <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 2 }}>
//                                                 <Box>
//                                                     <Typography variant="caption" color={AppColors.textSecondary}>
//                                                         Used On
//                                                     </Typography>
//                                                     <Typography variant="body2" fontWeight={600}>
//                                                         {usedPasscode.usedAt
//                                                             ? format(new Date(usedPasscode.usedAt), "MMM dd, yyyy 'at' HH:mm")
//                                                             : "Registration completed"}
//                                                     </Typography>
//                                                 </Box>
//                                                 {usedPasscode.userId && (
//                                                     <Box>
//                                                         <Typography variant="caption" color={AppColors.textSecondary}>
//                                                             User ID
//                                                         </Typography>
//                                                         <Typography variant="body2" fontWeight={600} fontFamily="monospace">
//                                                             {usedPasscode.userId}
//                                                         </Typography>
//                                                     </Box>
//                                                 )}
//                                             </Box>
//                                         </Box>

//                                         <Divider sx={{ my: 2 }} />

//                                         <Typography variant="caption" color={AppColors.textSecondary} sx={{ fontStyle: "italic" }}>
//                                             If you need to generate a new passcode for this user, click the button below.
//                                             The new passcode will be sent to their email.
//                                         </Typography>
//                                     </InfoCard>
//                                 )}
//                             </Collapse>
//                         </Grid>

//                         {/* Existing Valid Passcode Information */}
//                         <Grid size={{ xs: 12 }}>
//                             <Collapse in={!!existingPasscode}>
//                                 {existingPasscode && (
//                                     <InfoCard variant="info" sx={{ mb: 2 }}>
//                                         <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
//                                             <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                                 <InfoIcon sx={{ color: AppColors.info }} />
//                                                 <Typography variant="subtitle2" fontWeight={600} color={AppColors.info}>
//                                                     Existing Valid Passcode Found
//                                                 </Typography>
//                                             </Box>
//                                             <IconButton
//                                                 size="small"
//                                                 onClick={() => setShowExistingPasscode(!showExistingPasscode)}
//                                             >
//                                                 {showExistingPasscode ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
//                                             </IconButton>
//                                         </Box>

//                                         <Grid container spacing={2}>
//                                             <Grid size={{ xs: 12, sm: 6 }}>
//                                                 <Box sx={{ textAlign: "left" }}>
//                                                     <Typography variant="caption" color={AppColors.textSecondary}>
//                                                         Current Passcode
//                                                     </Typography>
//                                                     <Typography
//                                                         variant="body1"
//                                                         fontWeight={600}
//                                                         fontFamily="monospace"
//                                                         sx={{ mt: 0.5 }}
//                                                     >
//                                                         {showExistingPasscode ? existingPasscode.passcode : "••••••••"}
//                                                     </Typography>
//                                                 </Box>
//                                             </Grid>
//                                             <Grid size={{ xs: 12, sm: 6 }}>
//                                                 <Box sx={{ textAlign: "left" }}>
//                                                     <Typography variant="caption" color={AppColors.textSecondary}>
//                                                         Valid Until
//                                                     </Typography>
//                                                     <Typography variant="body1" fontWeight={600} sx={{ mt: 0.5 }}>
//                                                         {format(new Date(existingPasscode.expiryDate), "MMM dd, yyyy 'at' HH:mm")}
//                                                     </Typography>
//                                                     <Typography variant="caption" color={AppColors.warning} sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.5 }}>
//                                                         <AccessTimeIcon fontSize="small" />
//                                                         {getTimeRemaining(existingPasscode.expiryDate)} remaining
//                                                     </Typography>
//                                                 </Box>
//                                             </Grid>
//                                         </Grid>

//                                         <Box sx={{ mt: 2, display: "flex", gap: 1, justifyContent: "center" }}>
//                                             <Button
//                                                 size="small"
//                                                 startIcon={<ContentCopyIcon />}
//                                                 onClick={() => handleCopyPasscode(existingPasscode.passcode)}
//                                                 sx={{ textTransform: "none" }}
//                                             >
//                                                 Copy Current Passcode
//                                             </Button>
//                                         </Box>

//                                         <Typography variant="caption" color={AppColors.textSecondary} sx={{ mt: 2, display: "block", fontStyle: "italic" }}>
//                                             A valid passcode already exists for this email. You can copy it or generate a new one (this will deactivate the current one).
//                                         </Typography>
//                                     </InfoCard>
//                                 )}
//                             </Collapse>
//                         </Grid>

//                         <Grid size={{ xs: 12 }}>
//                             <Divider sx={{ my: 1 }} />
//                         </Grid>

//                         {/* School Information Display */}
//                         <Grid size={{ xs: 12 }}>
//                             <Typography
//                                 variant="subtitle1"
//                                 fontWeight={600}
//                                 color={AppColors.textPrimary}
//                                 sx={{ mb: 2 }}
//                             >
//                                 School Information
//                             </Typography>

//                             <Grid container spacing={2}>

//                                 {/* <Grid size={{ xs: 12, sm: 6 }}>
//                                     <InfoCard variant="primary">
//                                         <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1.5, mb: 1 }}>
//                                             <SchoolIcon sx={{ color: AppColors.primary, fontSize: 20 }} />
//                                             <Typography variant="body2" color={AppColors.textSecondary} fontWeight={500}>
//                                                 School ID
//                                             </Typography>
//                                         </Box>
//                                         <Typography
//                                             variant="h6"
//                                             fontWeight={600}
//                                             color={AppColors.primary}
//                                         >
//                                             {formData.schoolId}
//                                         </Typography>
//                                     </InfoCard>
//                                 </Grid> */}

//                                 <Grid size={{ xs: 12, sm: 6 }}>
//                                     <InfoCard variant="secondary">
//                                         <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1.5, mb: 1 }}>
//                                             <BusinessIcon sx={{ color: AppColors.secondary, fontSize: 20 }} />
//                                             <Typography variant="body2" color={AppColors.textSecondary} fontWeight={500}>
//                                                 Registration Number
//                                             </Typography>
//                                         </Box>
//                                         <Typography
//                                             variant="h6"
//                                             fontWeight={600}
//                                             color={AppColors.secondary}
//                                         >
//                                             {formData.schoolRegNumber}
//                                         </Typography>
//                                     </InfoCard>
//                                 </Grid>

//                             </Grid>
//                         </Grid>

//                         {/* Generate Button */}
//                         <Grid size={{ xs: 12 }}>
//                             <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
//                                 <GradientButton
//                                     onClick={handleGeneratePasscode}
//                                     disabled={loading || !formData.email.trim() || !isValidEmail(formData.email)}
//                                     startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
//                                     size="large"
//                                 >
//                                     {loading
//                                         ? 'Generating Passcode...'
//                                         : existingPasscode
//                                             ? 'Generate New Passcode'
//                                             : usedPasscode
//                                                 ? 'Generate New Passcode for Registered User'
//                                                 : 'Generate & Send Passcode'
//                                     }
//                                 </GradientButton>
//                             </Box>
//                         </Grid>
//                     </Grid>
//                 </CardContent>
//             </SoftCard>

//             {/* Success Dialog - Keep existing code */}
//             <Dialog
//                 open={successDialogOpen}
//                 onClose={() => setSuccessDialogOpen(false)}
//                 maxWidth="sm"
//                 fullWidth
//                 PaperProps={{
//                     sx: {
//                         borderRadius: 3,
//                         p: 1,
//                     },
//                 }}
//             >
//                 <DialogTitle sx={{ textAlign: "center", pb: 1 }}>
//                     <Box
//                         sx={{
//                             width: 56,
//                             height: 56,
//                             borderRadius: 2,
//                             background: `linear-gradient(135deg, ${AppColors.success}, #059669)`,
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "center",
//                             mx: "auto",
//                             mb: 2,
//                         }}
//                     >
//                         <CheckCircleIcon sx={{ color: "#fff", fontSize: 28 }} />
//                     </Box>
//                     <Typography variant="h6" fontWeight={600} color={AppColors.textPrimary}>
//                         Passcode Generated Successfully!
//                     </Typography>
//                 </DialogTitle>

//                 <DialogContent sx={{ pt: 0 }}>
//                     {generatedPasscode && (
//                         <Box sx={{ textAlign: "center" }}>
//                             <InfoCard variant="gray" sx={{ mb: 3 }}>
//                                 <Typography variant="body2" color={AppColors.textSecondary} gutterBottom>
//                                     Generated Passcode
//                                 </Typography>
//                                 <Typography
//                                     variant="h4"
//                                     fontWeight={700}
//                                     color={AppColors.textPrimary}
//                                     sx={{
//                                         fontFamily: 'monospace',
//                                         letterSpacing: 3,
//                                         mb: 2,
//                                     }}
//                                 >
//                                     {generatedPasscode.passcode}
//                                 </Typography>
//                                 <IconButton
//                                     onClick={() => handleCopyPasscode(generatedPasscode.passcode)}
//                                     sx={{
//                                         color: AppColors.primary,
//                                         backgroundColor: AppColors.primaryLight,
//                                         '&:hover': {
//                                             backgroundColor: AppColors.primary,
//                                             color: "#fff",
//                                         }
//                                     }}
//                                     size="small"
//                                 >
//                                     <ContentCopyIcon fontSize="small" />
//                                 </IconButton>
//                             </InfoCard>

//                             <Box sx={{ textAlign: "left", p: 2, backgroundColor: AppColors.grayLight, borderRadius: 2 }}>
//                                 <Typography variant="body2" color={AppColors.textSecondary} gutterBottom>
//                                     <strong>Sent to:</strong> {generatedPasscode.email}
//                                 </Typography>
//                                 <Typography variant="body2" color={AppColors.textSecondary} gutterBottom>
//                                     <strong>Valid until:</strong> {format(new Date(generatedPasscode.expiryDate), "MMM dd, yyyy 'at' HH:mm")}
//                                 </Typography>
//                                 <Typography variant="caption" color={AppColors.textSecondary} sx={{ mt: 1, display: 'block', fontStyle: 'italic' }}>
//                                     The passcode has been sent via email and is valid for 7 days
//                                 </Typography>
//                             </Box>
//                         </Box>
//                     )}
//                 </DialogContent>

//                 <DialogActions sx={{ justifyContent: "center", gap: 2, p: 3 }}>
//                     <Button
//                         variant="outlined"
//                         onClick={() => setSuccessDialogOpen(false)}
//                         sx={{
//                             borderRadius: 2,
//                             textTransform: "none",
//                             fontWeight: 500,
//                             borderColor: AppColors.grayMedium,
//                             color: AppColors.textSecondary,
//                             '&:hover': {
//                                 borderColor: AppColors.primary,
//                                 color: AppColors.primary,
//                             }
//                         }}
//                     >
//                         Close
//                     </Button>
//                     <GradientButton
//                         onClick={() => {
//                             setSuccessDialogOpen(false);
//                             handleReset();
//                         }}
//                         startIcon={<RefreshIcon />}
//                     >
//                         Generate Another
//                     </GradientButton>
//                 </DialogActions>
//             </Dialog>

//             {/* Snackbar */}
//             <Snackbar
//                 open={snackbar.open}
//                 autoHideDuration={6000}
//                 onClose={handleCloseSnackbar}
//                 anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
//             >
//                 <Alert
//                     onClose={handleCloseSnackbar}
//                     severity={snackbar.severity}
//                     sx={{ width: "100%" }}
//                     variant="filled"
//                 >
//                     {snackbar.message}
//                 </Alert>
//             </Snackbar>
//         </>
//     );
// };

// export default SchoolPasscodeGenerator;





import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import {
    Box,
    Card,
    CardContent,
    TextField,
    Typography,
    Button,
    Grid,
    Snackbar,
    Alert,
    CircularProgress,
    Paper,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    InputAdornment,
    Divider,
    Avatar,
    Collapse,
} from "@mui/material";
import { format } from "date-fns";

// Icons
import EmailIcon from "@mui/icons-material/Email";
import SendIcon from "@mui/icons-material/Send";
import SchoolIcon from "@mui/icons-material/School";
import BusinessIcon from "@mui/icons-material/Business";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import RefreshIcon from "@mui/icons-material/Refresh";
import VpnKeyIcon from "@mui/icons-material/VpnKey";
import InfoIcon from "@mui/icons-material/Info";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import WarningIcon from "@mui/icons-material/Warning";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import BlockIcon from "@mui/icons-material/Block";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { styled } from "@mui/system";
import axiosInstance from "../services/axiosInterceptor";
import { useAuth } from "../contexts/AuthContext";

// Your app's color theme
const AppColors = {
    primary: "#f06d24",
    secondary: "#d43a82",
    gradient: "linear-gradient(135deg, #f06d24, #d43a82)",
    primaryLight: "#fff7f3",
    secondaryLight: "#fdf2f8",
    grayLight: "#f8fafc",
    grayMedium: "#f1f5f9",
    textPrimary: "#1e293b",
    textSecondary: "#64748b",
    success: "#10b981",
    successLight: "#ecfdf5",
    warning: "#f59e0b",
    warningLight: "#fef3c7",
    info: "#3b82f6",
    infoLight: "#eff6ff",
    error: "#ef4444",
    errorLight: "#fef2f2",
};

// Styled components
const GradientButton = styled(Button)(() => ({
    background: AppColors.gradient,
    color: "#fff",
    fontWeight: 600,
    textTransform: "none",
    padding: "10px 24px",
    fontSize: "14px",
    borderRadius: 8,
    boxShadow: "none",
    "&:not(.Mui-disabled):hover": {
        background: AppColors.gradient,
        boxShadow: "0 2px 8px rgba(240, 109, 36, 0.25)",
        transform: "translateY(-1px)",
    },
    "&.Mui-disabled": {
        background: "#e2e8f0",
        color: "#94a3b8",
    },
}));

const SoftCard = styled(Card)(() => ({
    borderRadius: 16,
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
    border: "1px solid #f1f5f9",
    overflow: "hidden",
    backgroundColor: "#fff",
    position: "relative",
}));

const InfoCard = styled(Paper)(({ theme, variant = "primary" }) => ({
    padding: theme.spacing(2.5),
    borderRadius: 12,
    textAlign: "center",
    border: "1px solid",
    transition: "all 0.2s ease",
    height: "100%",
    ...(variant === "primary" && {
        backgroundColor: AppColors.primaryLight,
        borderColor: "#fed7aa",
    }),
    ...(variant === "secondary" && {
        backgroundColor: AppColors.secondaryLight,
        borderColor: "#f9a8d4",
    }),
    ...(variant === "gray" && {
        backgroundColor: AppColors.grayLight,
        borderColor: AppColors.grayMedium,
    }),
    ...(variant === "info" && {
        backgroundColor: AppColors.infoLight,
        borderColor: "#bfdbfe",
    }),
    ...(variant === "warning" && {
        backgroundColor: AppColors.warningLight,
        borderColor: "#fde68a",
    }),
    ...(variant === "success" && {
        backgroundColor: AppColors.successLight,
        borderColor: "#86efac",
    }),
    ...(variant === "error" && {
        backgroundColor: AppColors.errorLight,
        borderColor: "#fca5a5",
    }),
}));

const SchoolPasscodeGenerator = () => {
    const { user, profileData, getRoleDisplayName } = useAuth();

    const isSchoolAdmin =
        profileData?.roles?.includes("SCHOOL_ADMIN") ||
        profileData?.adminName !== undefined;

    // ✅ UPDATED: State with schoolId instead of schoolRegNumber
    const [formData, setFormData] = useState({
        email: "",
        schoolId: "", // ✅ Changed from schoolRegNumber
    });

    // ✅ UPDATED: Set schoolId from profileData.id when profileData loads
    useEffect(() => {
        if (isSchoolAdmin && profileData) {
            setFormData(prev => ({
                ...prev,
                schoolId: profileData.id || "", // ✅ Use profileData.id
            }));
        }
    }, [profileData, isSchoolAdmin]);

    const [loading, setLoading] = useState(false);
    const [checkingEmail, setCheckingEmail] = useState(false);
    const [existingPasscode, setExistingPasscode] = useState(null);
    const [usedPasscode, setUsedPasscode] = useState(null);
    const [showExistingPasscode, setShowExistingPasscode] = useState(false);
    const [generatedPasscode, setGeneratedPasscode] = useState(null);
    const [successDialogOpen, setSuccessDialogOpen] = useState(false);

    // Snackbar state
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    // Validate email
    const isValidEmail = (email) => {
        return /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email);
    };

    // Enhanced email check function with used passcode detection
    const checkExistingPasscode = useCallback(async (email) => {
        if (!email.trim() || !isValidEmail(email)) {
            setExistingPasscode(null);
            setUsedPasscode(null);
            return;
        }

        setCheckingEmail(true);
        try {
            const response = await axiosInstance.get(
                `/api/schooladmin/passcode/search?email=${encodeURIComponent(email.trim())}`
            );

            if (response.data.success && response.data.data.length > 0) {
                // Find the most recent active passcode (not used, not expired)
                const activePasscode = response.data.data.find(p =>
                    p.isActive && !p.isUsed && new Date(p.expiryDate) > new Date()
                );

                // Find used passcodes
                const usedPasscodes = response.data.data.filter(p => p.isUsed);
                const mostRecentUsed = usedPasscodes.length > 0 ? usedPasscodes[0] : null;

                if (activePasscode) {
                    setExistingPasscode(activePasscode);
                    setUsedPasscode(null);
                } else if (mostRecentUsed) {
                    setExistingPasscode(null);
                    setUsedPasscode(mostRecentUsed);
                } else {
                    // Check for expired passcodes
                    const expiredPasscodes = response.data.data.filter(p =>
                        new Date(p.expiryDate) <= new Date()
                    );
                    if (expiredPasscodes.length > 0) {
                        setExistingPasscode(null);
                        setUsedPasscode(null);
                    } else {
                        setExistingPasscode(null);
                        setUsedPasscode(null);
                    }
                }
            } else {
                setExistingPasscode(null);
                setUsedPasscode(null);
            }
        } catch (error) {
            console.error("Error checking existing passcode:", error);
            setExistingPasscode(null);
            setUsedPasscode(null);
        } finally {
            setCheckingEmail(false);
        }
    }, []);

    // Debounce effect for email input
    useEffect(() => {
        if (!formData.email.trim() || !isValidEmail(formData.email)) {
            setExistingPasscode(null);
            setUsedPasscode(null);
            setCheckingEmail(false);
            return;
        }

        setCheckingEmail(true);

        const debounceTimer = setTimeout(() => {
            checkExistingPasscode(formData.email);
        }, 800);

        return () => {
            clearTimeout(debounceTimer);
        };
    }, [formData.email, checkExistingPasscode]);

    // Handle input changes
    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // ✅ UPDATED: Generate passcode with schoolId
    const handleGeneratePasscode = async () => {
        if (!formData.email.trim()) {
            setSnackbar({
                open: true,
                message: "Please enter an email address",
                severity: "error",
            });
            return;
        }

        if (!isValidEmail(formData.email)) {
            setSnackbar({
                open: true,
                message: "Please enter a valid email address",
                severity: "error",
            });
            return;
        }

        setLoading(true);

        try {
            const response = await axiosInstance.post("/api/schooladmin/passcode/generate", {
                email: formData.email,
                schoolId: formData.schoolId,
                schoolName: profileData?.schoolName || profileData?.name || "School",
            });

            if (response.data.success) {
                const passcodeData = response.data.data;
                setGeneratedPasscode(passcodeData);
                setSuccessDialogOpen(true);
                setExistingPasscode(null);
                setUsedPasscode(null);

                setSnackbar({
                    open: true,
                    message: "New passcode generated and sent successfully!",
                    severity: "success",
                });
            }
        } catch (error) {
            console.error("Error generating passcode:", error);

            // ✅ Show specific error message
            const errorMessage = error.response?.data?.message || "Failed to generate passcode";

            setSnackbar({
                open: true,
                message: errorMessage,
                severity: error.response?.data?.message?.includes("already registered") ? "warning" : "error",
            });
        } finally {
            setLoading(false);
        }
    };


    // Copy to clipboard
    const handleCopyPasscode = async (passcode) => {
        try {
            await navigator.clipboard.writeText(passcode);
            setSnackbar({
                open: true,
                message: "Passcode copied to clipboard!",
                severity: "success",
            });
        } catch (err) {
            setSnackbar({
                open: true,
                message: "Failed to copy passcode",
                severity: "error",
            });
        }
    };

    // Handle snackbar close
    const handleCloseSnackbar = () => {
        setSnackbar(prev => ({ ...prev, open: false }));
    };

    // Reset form
    const handleReset = () => {
        setFormData(prev => ({
            ...prev,
            email: ""
        }));
        setGeneratedPasscode(null);
        setExistingPasscode(null);
        setUsedPasscode(null);
    };

    // Get time remaining for existing passcode
    const getTimeRemaining = (expiryDate) => {
        const now = new Date();
        const expiry = new Date(expiryDate);
        const diffTime = expiry - now;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays > 1) {
            return `${diffDays} days`;
        } else if (diffDays === 1) {
            return "1 day";
        } else {
            const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
            return diffHours > 0 ? `${diffHours} hours` : "Expires soon";
        }
    };

    return (
        <>
            <SoftCard sx={{ maxWidth: 1000, mx: "auto", mt: 2 }}>
                {/* Header */}
                <Box sx={{ p: 3, textAlign: "center" }}>
                    <Avatar
                        sx={{
                            background: AppColors.gradient,
                            width: 64,
                            height: 64,
                            mx: "auto",
                            mb: 2,
                        }}
                    >
                        <VpnKeyIcon sx={{ fontSize: 32 }} />
                    </Avatar>

                    <Typography
                        variant="h5"
                        fontWeight={700}
                        color={AppColors.textPrimary}
                        sx={{ mb: 1 }}
                    >
                        School Passcode Generator
                    </Typography>

                    {/* ✅ UPDATED: Display schoolId */}
                    {/* <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mb: 2, flexWrap: "wrap" }}>
                        <Chip
                            label={`School ID: ${formData.schoolId}`}
                            size="small"
                            sx={{
                                bgcolor: AppColors.primaryLight,
                                color: AppColors.primary,
                                fontWeight: 500,
                                fontSize: "0.75rem",
                            }}
                        />
                    </Box> */}

                    <Typography
                        variant="body2"
                        color={AppColors.textSecondary}
                        sx={{ maxWidth: 500, mx: "auto" }}
                    >
                        Generate secure passcodes for user registration. The passcode will be sent to the recipient's email address.
                    </Typography>
                </Box>

                <Divider />

                <CardContent>
                    <Grid container spacing={3}>
                        {/* Email Input Section */}
                        <Grid size={{ xs: 12 }}>
                            <Typography
                                variant="subtitle1"
                                fontWeight={600}
                                color={AppColors.textPrimary}
                                sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}
                            >
                                <EmailIcon fontSize="small" color="action" />
                                Recipient Information
                            </Typography>

                            <TextField
                                fullWidth
                                label="Email Address"
                                variant="outlined"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="Enter recipient's email address"
                                required
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: 2,
                                        backgroundColor: AppColors.grayLight,
                                        transition: "all 0.2s ease",
                                        '& fieldset': {
                                            borderColor: AppColors.grayMedium,
                                        },
                                        '&:hover fieldset': {
                                            borderColor: AppColors.primary,
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: AppColors.primary,
                                            borderWidth: 2,
                                        },
                                        '&.Mui-focused': {
                                            backgroundColor: "#fff",
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: AppColors.textSecondary,
                                        '&.Mui-focused': {
                                            color: AppColors.primary,
                                        },
                                    },
                                }}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <EmailIcon sx={{ color: AppColors.textSecondary, fontSize: 20 }} />
                                        </InputAdornment>
                                    ),
                                    endAdornment: checkingEmail && (
                                        <InputAdornment position="end">
                                            <CircularProgress size={20} />
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            {formData.email && !isValidEmail(formData.email) && (
                                <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block' }}>
                                    Please enter a valid email address
                                </Typography>
                            )}
                        </Grid>

                        {/* Used Passcode Information Card */}
                        <Grid size={{ xs: 12 }}>
                            <Collapse in={!!usedPasscode}>
                                {usedPasscode && (
                                    <InfoCard variant="success" sx={{ mb: 2 }}>
                                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, mb: 2 }}>
                                            <CheckCircleOutlineIcon sx={{ color: AppColors.success }} />
                                            <Typography variant="subtitle2" fontWeight={600} color={AppColors.success}>
                                                Passcode Already Used - Registration Complete
                                            </Typography>
                                        </Box>

                                        <Box sx={{ textAlign: "center", mb: 2 }}>
                                            <Typography variant="body2" color={AppColors.textSecondary} sx={{ mb: 1 }}>
                                                This email has already completed registration using a passcode.
                                            </Typography>

                                            <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 2 }}>
                                                <Box>
                                                    <Typography variant="caption" color={AppColors.textSecondary}>
                                                        Used On
                                                    </Typography>
                                                    <Typography variant="body2" fontWeight={600}>
                                                        {usedPasscode.usedAt
                                                            ? format(new Date(usedPasscode.usedAt), "MMM dd, yyyy 'at' HH:mm")
                                                            : "Registration completed"}
                                                    </Typography>
                                                </Box>
                                                {usedPasscode.userId && (
                                                    <Box>
                                                        <Typography variant="caption" color={AppColors.textSecondary}>
                                                            User ID
                                                        </Typography>
                                                        <Typography variant="body2" fontWeight={600} fontFamily="monospace">
                                                            {usedPasscode.userId}
                                                        </Typography>
                                                    </Box>
                                                )}
                                            </Box>
                                        </Box>

                                        <Divider sx={{ my: 2 }} />

                                        <Typography variant="caption" color={AppColors.textSecondary} sx={{ fontStyle: "italic" }}>
                                            If you need to generate a new passcode for this user, click the button below.
                                            The new passcode will be sent to their email.
                                        </Typography>
                                    </InfoCard>
                                )}
                            </Collapse>
                        </Grid>

                        {/* Existing Valid Passcode Information */}
                        <Grid size={{ xs: 12 }}>
                            <Collapse in={!!existingPasscode}>
                                {existingPasscode && (
                                    <InfoCard variant="info" sx={{ mb: 2 }}>
                                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
                                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                <InfoIcon sx={{ color: AppColors.info }} />
                                                <Typography variant="subtitle2" fontWeight={600} color={AppColors.info}>
                                                    Existing Valid Passcode Found
                                                </Typography>
                                            </Box>
                                            <IconButton
                                                size="small"
                                                onClick={() => setShowExistingPasscode(!showExistingPasscode)}
                                            >
                                                {showExistingPasscode ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                                            </IconButton>
                                        </Box>

                                        <Grid container spacing={2}>
                                            <Grid size={{ xs: 12, sm: 6 }}>
                                                <Box sx={{ textAlign: "left" }}>
                                                    <Typography variant="caption" color={AppColors.textSecondary}>
                                                        Current Passcode
                                                    </Typography>
                                                    <Typography
                                                        variant="body1"
                                                        fontWeight={600}
                                                        fontFamily="monospace"
                                                        sx={{ mt: 0.5 }}
                                                    >
                                                        {showExistingPasscode ? existingPasscode.passcode : "••••••••"}
                                                    </Typography>
                                                </Box>
                                            </Grid>
                                            <Grid size={{ xs: 12, sm: 6 }}>
                                                <Box sx={{ textAlign: "left" }}>
                                                    <Typography variant="caption" color={AppColors.textSecondary}>
                                                        Valid Until
                                                    </Typography>
                                                    <Typography variant="body1" fontWeight={600} sx={{ mt: 0.5 }}>
                                                        {format(new Date(existingPasscode.expiryDate), "MMM dd, yyyy 'at' HH:mm")}
                                                    </Typography>
                                                    <Typography variant="caption" color={AppColors.warning} sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.5 }}>
                                                        <AccessTimeIcon fontSize="small" />
                                                        {getTimeRemaining(existingPasscode.expiryDate)} remaining
                                                    </Typography>
                                                </Box>
                                            </Grid>
                                        </Grid>

                                        <Box sx={{ mt: 2, display: "flex", gap: 1, justifyContent: "center" }}>
                                            <Button
                                                size="small"
                                                startIcon={<ContentCopyIcon />}
                                                onClick={() => handleCopyPasscode(existingPasscode.passcode)}
                                                sx={{ textTransform: "none" }}
                                            >
                                                Copy Current Passcode
                                            </Button>
                                        </Box>

                                        <Typography variant="caption" color={AppColors.textSecondary} sx={{ mt: 2, display: "block", fontStyle: "italic" }}>
                                            A valid passcode already exists for this email. You can copy it or generate a new one (this will deactivate the current one).
                                        </Typography>
                                    </InfoCard>
                                )}
                            </Collapse>
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <Divider sx={{ my: 1 }} />
                        </Grid>

                        {/* ✅ UPDATED: School Information Display with schoolId */}
                        {/* <Grid size={{ xs: 12 }}>
                            <Typography
                                variant="subtitle1"
                                fontWeight={600}
                                color={AppColors.textPrimary}
                                sx={{ mb: 2 }}
                            >
                                School Information
                            </Typography>

                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, sm: 12 }}>
                                    <InfoCard variant="primary">
                                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1.5, mb: 1 }}>
                                            <SchoolIcon sx={{ color: AppColors.primary, fontSize: 20 }} />
                                            <Typography variant="body2" color={AppColors.textSecondary} fontWeight={500}>
                                                School ID
                                            </Typography>
                                        </Box>
                                        <Typography
                                            variant="h6"
                                            fontWeight={600}
                                            color={AppColors.primary}
                                        >
                                            {formData.schoolId || "Not Available"}
                                        </Typography>
                                    </InfoCard>
                                </Grid>
                            </Grid>
                        </Grid> */}

                        {/* Generate Button */}
                        {/* <Grid size={{ xs: 12 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                                <GradientButton
                                    onClick={handleGeneratePasscode}
                                    disabled={loading || !formData.email.trim() || !isValidEmail(formData.email)}
                                    startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
                                    size="large"
                                >
                                    {loading
                                        ? 'Generating Passcode...'
                                        : existingPasscode
                                            ? 'Generate New Passcode'
                                            : usedPasscode
                                                ? 'Generate New Passcode for Registered User'
                                                : 'Generate & Send Passcode'
                                    }
                                </GradientButton>
                            </Box>
                        </Grid> */}

                        {/* Generate Button - ✅ UPDATED */}
                        <Grid size={{ xs: 12 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                                <GradientButton
                                    onClick={handleGeneratePasscode}
                                    disabled={
                                        loading ||
                                        !formData.email.trim() ||
                                        !isValidEmail(formData.email) ||
                                        usedPasscode !== null  // ✅ Disable if user already registered
                                    }
                                    startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
                                    size="large"
                                >
                                    {loading
                                        ? 'Generating Passcode...'
                                        : existingPasscode
                                            ? 'Generate New Passcode'
                                            : usedPasscode
                                                ? 'User Already Registered' // ✅ Changed text
                                                : 'Generate & Send Passcode'
                                    }
                                </GradientButton>
                            </Box>

                            {/* ✅ ADD: Show clear message below button when user is registered */}
                            {usedPasscode && (
                                <Typography
                                    variant="caption"
                                    color="error"
                                    sx={{
                                        display: 'block',
                                        textAlign: 'center',
                                        mt: 1,
                                        fontWeight: 500
                                    }}
                                >
                                    Cannot generate passcode for already registered users
                                </Typography>
                            )}
                        </Grid>

                    </Grid>
                </CardContent>
            </SoftCard>

            {/* Success Dialog */}
            <Dialog
                open={successDialogOpen}
                onClose={() => setSuccessDialogOpen(false)}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: 3,
                        p: 1,
                    },
                }}
            >
                <DialogTitle sx={{ textAlign: "center", pb: 1 }}>
                    <Box
                        sx={{
                            width: 56,
                            height: 56,
                            borderRadius: 2,
                            background: `linear-gradient(135deg, ${AppColors.success}, #059669)`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            mx: "auto",
                            mb: 2,
                        }}
                    >
                        <CheckCircleIcon sx={{ color: "#fff", fontSize: 28 }} />
                    </Box>
                    <Typography variant="h6" fontWeight={600} color={AppColors.textPrimary}>
                        Passcode Generated Successfully!
                    </Typography>
                </DialogTitle>

                <DialogContent sx={{ pt: 0 }}>
                    {generatedPasscode && (
                        <Box sx={{ textAlign: "center" }}>
                            <InfoCard variant="gray" sx={{ mb: 3 }}>
                                <Typography variant="body2" color={AppColors.textSecondary} gutterBottom>
                                    Generated Passcode
                                </Typography>
                                <Typography
                                    variant="h4"
                                    fontWeight={700}
                                    color={AppColors.textPrimary}
                                    sx={{
                                        fontFamily: 'monospace',
                                        letterSpacing: 3,
                                        mb: 2,
                                    }}
                                >
                                    {generatedPasscode.passcode}
                                </Typography>
                                <IconButton
                                    onClick={() => handleCopyPasscode(generatedPasscode.passcode)}
                                    sx={{
                                        color: AppColors.primary,
                                        backgroundColor: AppColors.primaryLight,
                                        '&:hover': {
                                            backgroundColor: AppColors.primary,
                                            color: "#fff",
                                        }
                                    }}
                                    size="small"
                                >
                                    <ContentCopyIcon fontSize="small" />
                                </IconButton>
                            </InfoCard>

                            <Box sx={{ textAlign: "left", p: 2, backgroundColor: AppColors.grayLight, borderRadius: 2 }}>
                                <Typography variant="body2" color={AppColors.textSecondary} gutterBottom>
                                    <strong>Sent to:</strong> {generatedPasscode.email}
                                </Typography>
                                <Typography variant="body2" color={AppColors.textSecondary} gutterBottom>
                                    <strong>Valid until:</strong> {format(new Date(generatedPasscode.expiryDate), "MMM dd, yyyy 'at' HH:mm")}
                                </Typography>
                                <Typography variant="caption" color={AppColors.textSecondary} sx={{ mt: 1, display: 'block', fontStyle: 'italic' }}>
                                    The passcode has been sent via email and is valid for 7 days
                                </Typography>
                            </Box>
                        </Box>
                    )}
                </DialogContent>

                <DialogActions sx={{ justifyContent: "center", gap: 2, p: 3 }}>
                    <Button
                        variant="outlined"
                        onClick={() => setSuccessDialogOpen(false)}
                        sx={{
                            borderRadius: 2,
                            textTransform: "none",
                            fontWeight: 500,
                            borderColor: AppColors.grayMedium,
                            color: AppColors.textSecondary,
                            '&:hover': {
                                borderColor: AppColors.primary,
                                color: AppColors.primary,
                            }
                        }}
                    >
                        Close
                    </Button>
                    <GradientButton
                        onClick={() => {
                            setSuccessDialogOpen(false);
                            handleReset();
                        }}
                        startIcon={<RefreshIcon />}
                    >
                        Generate Another
                    </GradientButton>
                </DialogActions>
            </Dialog>

            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbar.severity}
                    sx={{ width: "100%" }}
                    variant="filled"
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </>
    );
};

export default SchoolPasscodeGenerator;

