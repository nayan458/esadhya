// layouts/hero/Hero.jsx
import React from "react";
import { Box, Button, Typography, Container, Grid } from "@mui/material";
import { PlayCircle, Heart } from "lucide-react";
import ScrollReveal from '../../animations/ScrollReveal';
import { StaggerContainer, StaggerItem } from '../../animations/StaggerContainer';
import "../../styles/Hero.css";

const Hero = () => {
    return (
        <Box component="section" className="hero-root">
            {/* Background decorative elements */}
            <Box className="hero-bg">
                <Box className="bg-circle orange-1"></Box>
                <Box className="bg-circle pink-1"></Box>
                <Box className="bg-circle purple-1"></Box>
                <Box className="bg-circle orange-2"></Box>
                <Box className="bg-circle pink-2"></Box>
                <Box className="bg-circle purple-2"></Box>
                <Box className="bg-circle coral"></Box>
                <Box className="bg-circle peach"></Box>
                <Box className="bg-circle lavender"></Box>
                <Box className="bg-circle rose"></Box>
                <Box className="bg-circle amber"></Box>
                <Box className="bg-circle mint"></Box>
            </Box>

            <Container maxWidth="lg" sx={{ py: 10, position: "relative", zIndex: 2 }}>
                <Grid container spacing={6} alignItems="center">
                    <Grid item xs={12} md={6}>
                        <StaggerContainer staggerDelay={0.2}>
                            <StaggerItem>
                                <Box display="flex" alignItems="center" gap={1}>
                                    <Heart className="icon-heart" />
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{
                                            fontFamily: '"Chewy", cursive',
                                            fontWeight: 500,
                                            fontSize: '1.1rem',
                                            letterSpacing: '0.5px',
                                        }}
                                    >
                                        Made with love for every child
                                    </Typography>
                                </Box>
                            </StaggerItem>

                            <StaggerItem>
                                <Typography variant="h2" className="hero-title" gutterBottom>
                                    <span className="gradient-text">Learn Together</span>
                                    <br />
                                    <span className="text-dark">Grow Forever</span>
                                </Typography>
                            </StaggerItem>

                            <StaggerItem>
                                <Typography
                                    variant="h6"
                                    color="text.secondary"
                                    sx={{ mb: 4, maxWidth: 500 }}
                                >
                                    An inclusive e-learning platform specially designed for children with mild intellectual disabilities and autism.
                                    Learn at your own pace with fun, interactive lessons.
                                </Typography>
                            </StaggerItem>

                            <StaggerItem>
                                <Box display="flex" gap={2} flexDirection={{ xs: "column", sm: "row" }}>
                                    <Button
                                        variant="contained"
                                        size="large"
                                        className="btn-primary"
                                        startIcon={<PlayCircle size={20} />}
                                    >
                                        Start Learning Today
                                    </Button>
                                </Box>
                            </StaggerItem>
                        </StaggerContainer>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}

export default Hero;
