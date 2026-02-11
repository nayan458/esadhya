import React from "react";
import {
    Box,
    Grid,
    Typography,
    Card,
    CardContent,
    TextField,
    Button,
    Chip,
    Divider,
} from "@mui/material";
import { Mail, Phone, LocationOn, School, AccessibilityNew, Public, ArrowForward } from "@mui/icons-material";
import "../../styles/CTA.css";

export default function CTA() {
    return (
        <Box
            component="section"
            sx={{
                py: 10,
                px: 3,
                position: "relative",
                overflow: "hidden",
                background: "linear-gradient(135deg, #2d0b5b, #1a237e, #0d47a1)",
                color: "white",
            }}
        >
            {/* Background Circles */}
            <Box className="circle circle-yellow" />
            <Box className="circle circle-pink" />
            <Box className="circle circle-green" />

            <Grid container spacing={8} alignItems="center" justifyContent="center">
                {/* Left Section */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
                        <Chip
                            label="Government of India Initiative"
                            variant="outlined"
                            sx={{
                                borderColor: "#fcd34d",
                                color: "#fcd34d",
                                backgroundColor: "rgba(252, 211, 77, 0.1)",
                                fontWeight: 600,
                                width: "fit-content",
                            }}
                        />

                        <Typography variant="h3" fontWeight={700} lineHeight={1.2}>
                            Empowering Every Special School Across{" "}
                            <span className="gradient-text">India</span>
                        </Typography>

                        <Typography variant="h6" color="rgba(255,255,255,0.7)">
                            A flagship initiative by CDAC under the Government of India to revolutionize
                            special education. Join our mission to make quality inclusive learning accessible
                            to every special needs child across the nation.
                        </Typography>

                        {/* Benefits */}
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <Box className="benefit">
                                <span className="dot green"></span>
                                Completely free for all government special schools
                            </Box>
                            <Box className="benefit">
                                <span className="dot blue"></span>
                                Backed by CDAC & Government of India
                            </Box>
                            <Box className="benefit">
                                <span className="dot purple"></span>
                                Comprehensive training & support included
                            </Box>
                            <Box className="benefit">
                                <span className="dot orange"></span>
                                Available in multiple Indian languages
                            </Box>
                        </Box>

                        {/* School Registration */}
                        <Card className="frosted-card">
                            <CardContent>
                                <Typography variant="h6" fontWeight={600} gutterBottom>
                                    Register Your Special School
                                </Typography>
                                <Typography variant="body2" color="rgba(255,255,255,0.7)" sx={{ mb: 2 }}>
                                    Join thousands of special schools already using our platform
                                </Typography>
                                <Box sx={{ display: "flex", gap: 2 }}>
                                    <TextField
                                        placeholder="Enter school email address"
                                        variant="outlined"
                                        fullWidth
                                        InputProps={{
                                            className: "frosted-input",
                                        }}
                                    />
                                    <Button
                                        variant="contained"
                                        sx={{
                                            background: "linear-gradient(90deg, #f59e0b, #f97316)",
                                            minWidth: "56px",
                                        }}
                                    >
                                        <ArrowForward />
                                    </Button>
                                </Box>
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>

                {/* Right Section */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Card className="frosted-card">
                        <CardContent>
                            <Typography variant="h5" fontWeight={700} gutterBottom>
                                Connect With CDAC
                            </Typography>

                            {/* Contact Info */}
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 3, mb: 4 }}>
                                <Box className="contact-item">
                                    <Box className="icon-box blue">
                                        <Mail />
                                    </Box>
                                    <Box>
                                        <Typography fontWeight={600}>Email Support</Typography>
                                        <Typography color="rgba(255,255,255,0.7)">learntogether@cdac.in</Typography>
                                    </Box>
                                </Box>

                                <Box className="contact-item">
                                    <Box className="icon-box green">
                                        <Phone />
                                    </Box>
                                    <Box>
                                        <Typography fontWeight={600}>Helpline</Typography>
                                        <Typography color="rgba(255,255,255,0.7)">1800-XXX-CDAC (Toll Free)</Typography>
                                    </Box>
                                </Box>

                                <Box className="contact-item">
                                    <Box className="icon-box purple">
                                        <LocationOn />
                                    </Box>
                                    <Box>
                                        <Typography fontWeight={600}>CDAC Headquarters</Typography>
                                        <Typography color="rgba(255,255,255,0.7)">
                                            Pune University Campus, Maharashtra
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>

                            <Divider sx={{ borderColor: "rgba(255,255,255,0.2)", mb: 3 }} />

                            <Typography variant="h6" fontWeight={600} gutterBottom>
                                Government Initiative Benefits
                            </Typography>

                            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                                <Box className="why-item">
                                    <School sx={{ color: "#f87171" }} />
                                    Designed for Indian special schools
                                </Box>
                                <Box className="why-item">
                                    <AccessibilityNew sx={{ color: "#4ade80" }} />
                                    Fully accessible & inclusive platform
                                </Box>
                                <Box className="why-item">
                                    <Public sx={{ color: "#60a5fa" }} />
                                    Nationwide implementation support
                                </Box>
                            </Box>

                            {/* Additional Info */}
                            <Box sx={{ mt: 3, p: 2, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.05)" }}>
                                <Typography variant="body2" color="rgba(255,255,255,0.8)" textAlign="center">
                                    <strong>Digital India Initiative</strong><br />
                                    Part of the Government's vision for inclusive digital education
                                </Typography>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}
