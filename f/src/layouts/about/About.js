// layouts/about/About.jsx
import React from "react";
import { Card, CardContent, Button, Chip } from "@mui/material";
import { Heart, Award, BookOpen, Users2, Book, Palette, Puzzle } from "lucide-react";
import ScrollReveal from '../../animations/ScrollReveal';
import { StaggerContainer, StaggerItem } from '../../animations/StaggerContainer';
import "../../styles/About.css";

export default function About() {
    return (
        <section className="about-section">
            <div className="about-container">
                <div className="about-grid">
                    {/* Left Content */}
                    <div className="about-left">
                        <ScrollReveal direction="left" delay={0.1}>
                            <div className="about-header">
                                <Chip
                                    label="Our Mission"
                                    variant="outlined"
                                    className="mission-chip"
                                />
                                <h2 className="about-title">
                                    Every Child Deserves to{" "}
                                    <span className="gradient-text">Shine Bright</span>
                                </h2>
                                <p className="about-subtext">
                                    We believe that every child, regardless of their learning
                                    differences, has unique potential waiting to be unlocked.
                                    Our platform is built with love, research, and the expertise
                                    of special education professionals.
                                </p>
                            </div>
                        </ScrollReveal>

                        <StaggerContainer staggerDelay={0.2}>
                            <div className="about-points">
                                <StaggerItem>
                                    <div className="point-item">
                                        <div className="point-icon blue">
                                            <Heart className="icon" />
                                        </div>
                                        <div className="point-content">
                                            <h3 className="point-title">Built with Empathy</h3>
                                            <p className="point-text">
                                                Every feature is designed with deep understanding of
                                                neurodiversity and special learning needs.
                                            </p>
                                        </div>
                                    </div>
                                </StaggerItem>

                                <StaggerItem>
                                    <div className="point-item">
                                        <div className="point-icon green">
                                            <Award className="icon" />
                                        </div>
                                        <div className="point-content">
                                            <h3 className="point-title">Expert Approved</h3>
                                            <p className="point-text">
                                                Developed in collaboration with special education teachers,
                                                therapists, and child psychologists.
                                            </p>
                                        </div>
                                    </div>
                                </StaggerItem>

                                <StaggerItem>
                                    <div className="point-item">
                                        <div className="point-icon purple">
                                            <BookOpen className="icon" />
                                        </div>
                                        <div className="point-content">
                                            <h3 className="point-title">Evidence-Based</h3>
                                            <p className="point-text">
                                                Our methods are grounded in proven educational research
                                                and best practices for inclusive learning.
                                            </p>
                                        </div>
                                    </div>
                                </StaggerItem>
                            </div>
                        </StaggerContainer>

                        <ScrollReveal direction="up" delay={0.4}>
                            <Button variant="contained" className="learn-more-btn">
                                Learn More About Us
                            </Button>
                        </ScrollReveal>
                    </div>

                    {/* Right Content */}
                    <div className="about-right">
                        <ScrollReveal direction="right" delay={0.2}>
                            <Card className="about-card">
                                <CardContent className="about-card-content">
                                    <div className="illustration">
                                        {/* Your existing illustration content */}
                                        <div className="central-blob">
                                            <Users2 className="central-icon" />
                                        </div>
                                        <div className="floating-icon yellow-icon">
                                            <Book size={20} />
                                        </div>
                                        <div className="floating-icon green-icon">
                                            <Heart size={20} />
                                        </div>
                                        <div className="floating-icon pink-icon">
                                            <Palette size={20} />
                                        </div>
                                        <div className="floating-icon blue-icon">
                                            <Puzzle size={20} />
                                        </div>
                                        <div className="small-dot yellow-dot"></div>
                                        <div className="small-dot green-dot"></div>
                                        <div className="small-dot pink-dot"></div>
                                        <div className="small-dot blue-dot"></div>
                                    </div>
                                </CardContent>
                            </Card>
                        </ScrollReveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
