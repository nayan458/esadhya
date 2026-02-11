// components/ModernCarousel.jsx
import React, { useState } from "react";
import { Box, IconButton } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
    "https://undraw.co/api/illustrations/online-education_q76e.png",
    "https://undraw.co/api/illustrations/children_e6ln.png",
];

const ModernCarousel = () => {
    const [index, setIndex] = useState(0);

    const handleNext = () => setIndex((prev) => (prev + 1) % images.length);
    const handlePrev = () =>
        setIndex((prev) => (prev - 1 + images.length) % images.length);

    return (
        <Box
            sx={{
                position: "relative",
                width: "100%",
                height: { xs: 280, md: 420 },
                overflow: "hidden",
                borderRadius: "24px",
                boxShadow: "0 8px 28px rgba(0,0,0,0.1)",
            }}
        >
            <AnimatePresence initial={false} mode="wait">
                <motion.img
                    key={index}
                    src={images[index]}
                    alt={`slide-${index}`}
                    initial={{ opacity: 0, x: 100, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -100, scale: 0.95 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "24px",
                    }}
                />
            </AnimatePresence>

            {/* Left button */}
            <IconButton
                onClick={handlePrev}
                sx={{
                    position: "absolute",
                    top: "50%",
                    left: 16,
                    transform: "translateY(-50%)",
                    bgcolor: "white",
                    "&:hover": { bgcolor: "primary.main", color: "white" },
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                }}
            >
                <ChevronLeft />
            </IconButton>

            {/* Right button */}
            <IconButton
                onClick={handleNext}
                sx={{
                    position: "absolute",
                    top: "50%",
                    right: 16,
                    transform: "translateY(-50%)",
                    bgcolor: "white",
                    "&:hover": { bgcolor: "primary.main", color: "white" },
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                }}
            >
                <ChevronRight />
            </IconButton>

            {/* Dots indicator */}
            <Box
                sx={{
                    position: "absolute",
                    bottom: 16,
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    gap: 1,
                }}
            >
                {images.map((_, i) => (
                    <Box
                        key={i}
                        sx={{
                            width: i === index ? 16 : 8,
                            height: 8,
                            borderRadius: 4,
                            transition: "0.3s",
                            bgcolor: i === index ? "primary.main" : "grey.400",
                        }}
                    />
                ))}
            </Box>
        </Box>
    );
};

export default ModernCarousel;
