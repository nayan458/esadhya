// src/components/modules/Niti/NitiReportPage.jsx

import React, { useState, useEffect } from "react";
import {
    Container,
    Box,
    Typography,
    Button,
    CircularProgress,
    Paper,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Alert,
} from "@mui/material";
import {
    Download as DownloadIcon,
    Visibility as VisibilityIcon,
    Close as CloseIcon,
    Assessment as AssessmentIcon,
} from "@mui/icons-material";
import { styled, alpha } from "@mui/material/styles";
import { generateNitiReport } from "./services/reportService";
import { generateNitiReportHTML } from "./report/generateNitiReport";
import { useUser } from "../../../contexts/UserContext";
import { useAuth } from "../../../contexts/AuthContext";

const StyledPaper = styled(Paper)(({ theme }) => ({
    background: `linear-gradient(135deg, ${alpha(
        theme.palette.primary.light,
        0.02
    )} 0%, ${alpha(theme.palette.secondary.light, 0.02)} 100%)`,
    backdropFilter: "blur(10px)",
    borderRadius: 24,
    padding: theme.spacing(3),
    boxShadow: `0 20px 40px ${alpha(theme.palette.common.black, 0.1)}`,
    border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
    position: "relative",
    overflow: "hidden",
    "&::before": {
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "4px",
        background: "linear-gradient(90deg, #f06d24, #d43a82, #667eea)",
    },
}));

const GradientButton = styled(Button)(({ theme }) => ({
    background: "linear-gradient(135deg, #f06d24, #d43a82)",
    color: "#fff",
    fontWeight: "bold",
    textTransform: "none",
    padding: "12px 24px",
    fontSize: "14px",
    borderRadius: 25,
    boxShadow: `0 8px 20px ${alpha("#f06d24", 0.3)}`,
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    "&:not(.Mui-disabled):hover": {
        background: "linear-gradient(135deg, #e55b1d, #c13576)",
        transform: "translateY(-2px)",
        boxShadow: `0 12px 25px ${alpha("#f06d24", 0.4)}`,
    },
    "&.Mui-disabled": {
        background: alpha(theme.palette.action.disabled, 0.12),
        color: theme.palette.action.disabled,
    },
}));

const NitiReportPage = () => {
    const { selectedUser } = useUser();
    const { profileData } = useAuth();
    const childId = selectedUser?.id;

    const [loading, setLoading] = useState(false);
    const [reportData, setReportData] = useState(null);
    const [reportHTML, setReportHTML] = useState("");
    const [openModal, setOpenModal] = useState(false);
    const [error, setError] = useState(null);

    const [schoolData, setSchoolData] = useState({
        schoolName: "",
        schoolRegNumber: "",
        schoolType: "",
        schoolLandline: "",
        schoolContactNumber: "",
        schoolBuildingNumber: "",
        schoolStreet: "",
        schoolPincode: "",
        schoolCountry: "",
        schoolState: "",
        schoolDistrict: "",
        schoolCityOrMandal: "",
        schoolLogoBase64: null,
        schoolLogoContentType: null,
    });

    // Fetch school data
    useEffect(() => {
        const fetchSchoolData = async () => {
            try {
                if (profileData) {
                    setSchoolData({
                        schoolName: profileData?.schoolName || "",
                        schoolRegNumber: profileData?.schoolRegNumber || "",
                        schoolType: profileData?.schoolType || "",
                        schoolLandline: profileData?.schoolLandline || "",
                        schoolContactNumber: profileData?.schoolContactNumber || "",
                        schoolBuildingNumber: profileData?.schoolBuildingNumber || "",
                        schoolStreet: profileData?.schoolStreet || "",
                        schoolPincode: profileData?.schoolPincode || "",
                        schoolCountry: profileData?.schoolCountry || "",
                        schoolState: profileData?.schoolState || "",
                        schoolDistrict: profileData?.schoolDistrict || "",
                        schoolCityOrMandal: profileData?.schoolCityOrMandal || "",
                        schoolLogoBase64: profileData?.schoolLogoBase64 || null,
                        schoolLogoContentType: profileData?.schoolLogoContentType || "image/png",
                    });
                }
            } catch (error) {
                console.error("Error fetching school data:", error);
            }
        };

        fetchSchoolData();
    }, [profileData]);

    const handleGenerateReport = async () => {
        if (!childId) {
            setError("No child selected");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // Fetch report data from backend
            const response = await generateNitiReport(childId);

            if (response.status === "OK" && response.data) {
                setReportData(response.data);

                // Prepare school logo
                let schoolLogoDataUrl = null;
                let schoolLogoBase64 = null;
                let schoolLogoContentType = null;

                let logoSource =
                    profileData?.schoolLogoBase64 || profileData?.adminProfilePicBase64;
                let contentTypeSource = profileData?.schoolLogoBase64
                    ? profileData?.schoolLogoContentType
                    : profileData?.adminProfilePicContentType;

                if (logoSource) {
                    const logoStr = String(logoSource).trim();
                    if (logoStr.startsWith("data:")) {
                        schoolLogoDataUrl = logoStr;
                        const match = logoStr.match(/data:(.+?);base64,(.+)/);
                        if (match) {
                            schoolLogoContentType = match[1];
                            schoolLogoBase64 = match[2];
                        }
                    } else {
                        schoolLogoBase64 = logoStr.replace(/\s/g, "");
                        schoolLogoContentType = contentTypeSource || "image/png";
                        schoolLogoDataUrl = `data:${schoolLogoContentType};base64,${schoolLogoBase64}`;
                    }
                }

                // Generate HTML
                const htmlContent = generateNitiReportHTML(
                    {
                        reportData: response.data,
                        selectedUser: {
                            registrationNo: selectedUser?.registrationNo || "N/A",
                            fullname: selectedUser?.fullname || "N/A",
                            id: selectedUser?.id,
                        },
                        schoolLogoDataUrl,
                        schoolLogoBase64,
                        schoolLogoContentType,
                        ...schoolData,
                    },
                    true // modalMode
                );

                setReportHTML(htmlContent);
                setOpenModal(true);
            } else {
                throw new Error("Invalid response from server");
            }
        } catch (error) {
            console.error("Error generating report:", error);
            setError(
                error.response?.data?.message ||
                "Failed to generate report. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleDownloadPDF = () => {
        const iframe = document.querySelector('iframe[title="NITI Report Preview"]');
        if (!iframe || !iframe.contentWindow) {
            console.error("Iframe not found");
            return;
        }

        try {
            iframe.contentWindow.downloadPDF();
        } catch (error) {
            console.error("Error downloading PDF:", error);
        }
    };

    const handleCloseModal = () => {
        setOpenModal(false);
        setReportHTML("");
    };

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <StyledPaper>
                <Box sx={{ textAlign: "center" }}>
                    {/* Header */}
                    <Box
                        sx={{
                            mb: 4,
                            background: "linear-gradient(135deg, #f37a3f, #c14f8a)",
                            borderRadius: "24px",
                            p: 4,
                            color: "white",
                            position: "relative",
                            overflow: "hidden",
                            boxShadow: "0 20px 60px rgba(193, 79, 138, 0.25)",
                        }}
                    >
                        {/* Icon */}
                        <Box
                            sx={{
                                width: 64,
                                height: 64,
                                mx: "auto",
                                mb: 2,
                                borderRadius: "16px",
                                background: "rgba(255, 255, 255, 0.2)",
                                backdropFilter: "blur(20px)",
                                border: "1px solid rgba(255, 255, 255, 0.3)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <AssessmentIcon sx={{ fontSize: 32, color: "white" }} />
                        </Box>

                        <Typography
                            variant="h3"
                            sx={{
                                fontWeight: 800,
                                mb: 1,
                                letterSpacing: "-1px",
                                fontSize: { xs: "1.75rem", md: "2.25rem" },
                            }}
                        >
                            NITI Assessment Report
                        </Typography>

                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 500,
                                opacity: 0.95,
                                letterSpacing: "0.3px",
                                fontSize: { xs: "0.95rem", md: "1.1rem" },
                            }}
                        >
                            NIEPID Indian Test of Intelligence
                        </Typography>

                        {selectedUser && (
                            <Box
                                sx={{
                                    mt: 3,
                                    display: "inline-block",
                                    background: "rgba(255, 255, 255, 0.15)",
                                    backdropFilter: "blur(10px)",
                                    borderRadius: "12px",
                                    px: 3,
                                    py: 1.5,
                                    border: "1px solid rgba(255, 255, 255, 0.2)",
                                }}
                            >
                                <Typography
                                    variant="body1"
                                    sx={{
                                        fontSize: { xs: "0.95rem", md: "1.05rem" },
                                        fontWeight: 500,
                                    }}
                                >
                                    Report for{" "}
                                    <Box component="span" sx={{ fontWeight: 700 }}>
                                        {selectedUser?.fullname}
                                    </Box>
                                </Typography>
                            </Box>
                        )}
                    </Box>

                    {/* Error Alert */}
                    {error && (
                        <Alert severity="error" sx={{ mb: 3 }}>
                            {error}
                        </Alert>
                    )}

                    {/* Generate Button */}
                    <GradientButton
                        onClick={handleGenerateReport}
                        disabled={loading || !selectedUser}
                        startIcon={loading ? null : <VisibilityIcon />}
                        sx={{
                            minWidth: 200,
                            fontSize: "1rem",
                            py: 1.75,
                        }}
                    >
                        {loading ? (
                            <CircularProgress size={20} sx={{ color: "#fff" }} />
                        ) : (
                            "Generate Report"
                        )}
                    </GradientButton>

                    {!selectedUser && (
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 2 }}
                        >
                            Please select a child to generate the report
                        </Typography>
                    )}
                </Box>
            </StyledPaper>

            {/* Report Modal */}
            <Dialog
                open={openModal}
                onClose={handleCloseModal}
                maxWidth="lg"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: "24px",
                        maxHeight: "90vh",
                    },
                }}
            >
                <DialogTitle
                    sx={{
                        background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        py: 2,
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <AssessmentIcon />
                        <Typography variant="h6" component="span">
                            NITI Assessment Report Preview
                        </Typography>
                    </Box>
                    <IconButton onClick={handleCloseModal} sx={{ color: "white" }}>
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>

                <DialogContent sx={{ p: 0, overflow: "hidden", backgroundColor: "#f5f5f5" }}>
                    <iframe
                        srcDoc={reportHTML}
                        style={{
                            width: "100%",
                            height: "100%",
                            border: "none",
                            minHeight: "70vh",
                        }}
                        title="NITI Report Preview"
                    />
                </DialogContent>

                <DialogActions
                    sx={{
                        p: 2,
                        gap: 2,
                        backgroundColor: "#f5f5f5",
                        borderTop: "1px solid #ddd",
                    }}
                >
                    <Button
                        onClick={handleDownloadPDF}
                        variant="contained"
                        startIcon={<DownloadIcon />}
                        sx={{
                            background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
                            fontWeight: 600,
                            px: 3,
                        }}
                    >
                        Download PDF
                    </Button>
                    <Button
                        onClick={handleCloseModal}
                        variant="outlined"
                        sx={{
                            fontWeight: 600,
                            px: 3,
                            borderColor: "#2196F3",
                            color: "#2196F3",
                            "&:hover": {
                                borderColor: "#2196F3",
                                backgroundColor: "rgba(33, 150, 243, 0.04)",
                            },
                        }}
                    >
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default NitiReportPage;
