import { Card, CardContent, CardHeader, Typography, Box, Chip, Container } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Gamepad2, Volume2, Timer, Users, Shield, Sparkles } from "lucide-react";
import ScrollReveal from '../../animations/ScrollReveal';
import { StaggerContainer, StaggerItem } from '../../animations/StaggerContainer';

const features = [
    {
        icon: Gamepad2,
        title: "Interactive Learning Games",
        description:
            "Engaging games designed specifically for children with special needs, making learning fun and memorable.",
        color: "linear-gradient(135deg, #3b82f6, #06b6d4)",
        bgColor: "#eff6ff",
        badge: "Popular",
    },
    {
        icon: Volume2,
        title: "Audio-Visual Support",
        description:
            "Multiple sensory inputs with clear narration, visual cues, and sound effects to enhance comprehension.",
        color: "linear-gradient(135deg, #22c55e, #10b981)",
        bgColor: "#ecfdf5",
        badge: "Essential",
    },
    {
        icon: Timer,
        title: "Self-Paced Learning",
        description:
            "No time pressure. Children can learn at their own comfortable pace with unlimited practice opportunities.",
        color: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
        bgColor: "#f5f3ff",
        badge: "Flexible",
    },
    {
        icon: Users,
        title: "Parent Dashboard",
        description:
            "Track your child's progress, celebrate achievements, and get insights into their learning journey.",
        color: "linear-gradient(135deg, #f97316, #f59e0b)",
        bgColor: "#fff7ed",
        badge: "Family",
    },
    {
        icon: Shield,
        title: "Safe Environment",
        description:
            "Ad-free, secure platform with content carefully curated by special education experts.",
        color: "linear-gradient(135deg, #ef4444, #ec4899)",
        bgColor: "#fef2f2",
        badge: "Secure",
    },
    {
        icon: Sparkles,
        title: "Adaptive Content",
        description:
            "AI-powered system that adapts to each child's unique learning style and developmental needs.",
        color: "linear-gradient(135deg, #6366f1, #8b5cf6)",
        bgColor: "#eef2ff",
        badge: "Smart",
    },
];

const FeatureCard = styled(Card)(({ theme }) => ({
    borderRadius: "20px",
    border: "0",
    boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
    transition: "all 0.4s ease",
    position: "relative",
    overflow: "hidden",
    "&:hover": {
        transform: "scale(1.05)",
        boxShadow: "0 12px 32px rgba(0,0,0,0.15)",
    },
}));

const IconWrapper = styled(Box)(({ color }) => ({
    width: "56px",
    height: "56px",
    borderRadius: "16px",
    background: color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
    transition: "transform 0.3s ease",
    "&:hover": {
        transform: "scale(1.1)",
    },
}));

export default function Features() {
    return (
        <Box sx={{ py: 10, backgroundColor: "#fff" }}>
            <Container maxWidth="lg" sx={{ px: 2 }}>
                <ScrollReveal direction="up" delay={0.1}>
                    <Box textAlign="center" mb={8}>
                        <Chip
                            label="Special Features"
                            sx={{
                                backgroundColor: "#f3e8ff",
                                color: "#7e22ce",
                                border: "1px solid #d8b4fe",
                                fontWeight: 600,
                                mb: 2,
                            }}
                        />
                        <Typography
                            variant="h3"
                            fontWeight={700}
                            gutterBottom
                            sx={{ color: "#111827" }}
                        >
                            Designed for{" "}
                            <span
                                style={{
                                    background: "linear-gradient(90deg,#9333ea,#ec4899)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                }}
                            >
                                Every Child
                            </span>
                        </Typography>
                        <Typography
                            variant="h6"
                            color="text.secondary"
                            maxWidth="800px"
                            mx="auto"
                        >
                            Our platform combines the latest in educational technology with deep
                            understanding of special needs learning
                        </Typography>
                    </Box>
                </ScrollReveal>

                <StaggerContainer staggerDelay={0.15}>
                    <Box
                        display="grid"
                        gridTemplateColumns={{
                            xs: "1fr",
                            md: "1fr 1fr",
                            lg: "1fr 1fr 1fr",
                        }}
                        gap={4}
                    >
                        {features.map((feature, i) => {
                            const Icon = feature.icon;
                            return (
                                <StaggerItem key={i}>
                                    <FeatureCard>
                                        <Box
                                            sx={{
                                                position: "absolute",
                                                inset: 0,
                                                backgroundColor: feature.bgColor,
                                                opacity: 0.5,
                                            }}
                                        />
                                        <CardHeader sx={{ position: "relative", zIndex: 2 }} />
                                        <CardContent sx={{ position: "relative", zIndex: 2 }}>
                                            <Box
                                                display="flex"
                                                justifyContent="space-between"
                                                alignItems="center"
                                                mb={2}
                                            >
                                                <IconWrapper color={feature.color}>
                                                    <Icon size={28} />
                                                </IconWrapper>
                                                <Chip
                                                    label={feature.badge}
                                                    size="small"
                                                    sx={{
                                                        backgroundColor: "rgba(255,255,255,0.8)",
                                                        color: "#374151",
                                                        fontWeight: 500,
                                                    }}
                                                />
                                            </Box>
                                            <Typography
                                                variant="h6"
                                                fontWeight={700}
                                                gutterBottom
                                                sx={{ color: "#111827" }}
                                            >
                                                {feature.title}
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                sx={{ color: "#4b5563", lineHeight: 1.6 }}
                                            >
                                                {feature.description}
                                            </Typography>
                                        </CardContent>
                                    </FeatureCard>
                                </StaggerItem>
                            );
                        })}
                    </Box>
                </StaggerContainer>
            </Container>
        </Box>
    );
}
