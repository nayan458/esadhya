import React from "react";
import {
    Card,
    Box,
    Typography,
    Paper,
} from "@mui/material";
import BarChartIcon from "@mui/icons-material/BarChart";

const CustomCard = () => {
    return (
        <Card
            sx={{
                width: 360,
                borderRadius: "15px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                backgroundColor: "#ffffff",
                position: "relative",
                overflow: "visible",
                paddingTop: "30px",
                marginTop: "40px"
            }}
        >
            {/* Floating Icon with matched gradient */}
            <Paper
                elevation={6}
                sx={{
                    position: "absolute",
                    top: "-25px",
                    left: "20px",
                    width: 62,
                    height: 60,
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #3a86ff, #1f78ff)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <BarChartIcon sx={{ color: "#fff", fontSize: 28 }} />
            </Paper>

            {/* Card Content */}
            <Box sx={{ padding: "10px 20px 20px 20px" }}>

            </Box>
        </Card>
    );
};

export default CustomCard;
