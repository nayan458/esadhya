import React, { useState } from "react";
import { Box, Typography, IconButton, Button, Switch } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const sidenavColors = ["#e91e63", "#1A73E8", "#00bcd4", "#4caf50", "#ff9800", "#f44336"];

const AppConfigurator = ({ onClose, onColorChange, isNavbarFixed, setIsNavbarFixed, selectedColor, setSelectedColor }) => {

    // const [selectedColor, setSelectedColor] = useState("#1A73E8"); // Default selected

    const handleColorClick = (color) => {
        setSelectedColor(color);
        onColorChange(color);
    };

    return (
        <Box
            sx={{
                position: "fixed",
                top: "74px",
                right: { xs: "10px", sm: "15px" },
                width: "280px",
                background: "#fff",
                borderRadius: "12px",
                boxShadow: "0 0 20px rgba(0,0,0,0.1)",
                padding: 2,
                zIndex: 1300,
            }}
        >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="subtitle1" fontWeight="bold">App Configurator</Typography>
                <IconButton onClick={onClose}><CloseIcon /></IconButton>
            </Box>

            <Typography variant="body2" color="text.secondary" mt={1}>
                See our dashboard options.
            </Typography>

            <Box mt={2}>
                <Typography fontWeight="bold" fontSize={13} mb={1}>Sidenav Colors</Typography>
                <Box sx={{ display: "flex", gap: 1 }}>
                    {sidenavColors.map((color) => (
                        <Box
                            key={color}
                            onClick={() => handleColorClick(color)}
                            sx={{
                                width: 22,
                                height: 22,
                                borderRadius: "50%",
                                background: color,
                                cursor: "pointer",
                                border: selectedColor === color ? `2px solid ${color}` : "2px solid #fff",
                                outline: selectedColor === color ? `2px solid #ccc` : "none",
                                boxShadow: selectedColor === color ? "0 0 5px rgba(0,0,0,0.3)" : "0 0 4px rgba(0,0,0,0.2)",
                                transition: "all 0.2s ease-in-out"
                            }}
                        />
                    ))}
                </Box>
            </Box>

            <Box
                mt={3}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                flexWrap="wrap"
                gap={1}
            >
                <Typography
                    fontWeight="bold"
                    fontSize={13}
                    sx={{ minWidth: "120px", color: "text.primary" }}
                >
                    Navbar Fixed
                </Typography>
                <Switch
                    checked={isNavbarFixed}
                    onChange={(e) => setIsNavbarFixed(e.target.checked)}
                    sx={{
                        '& .MuiSwitch-switchBase.Mui-checked': {
                            color: selectedColor,
                        },
                        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                            backgroundColor: selectedColor,
                        },
                    }}
                />
            </Box>


            {/* <Box mt={3}>
                <Typography fontWeight="bold" fontSize={13}>Sidenav Type</Typography>
                <Typography variant="caption" color="text.secondary">
                    Choose between 2 different sidenav types.
                </Typography>
                <Box mt={1} display="flex" gap={1}>
                    <Button variant="contained" size="small">TRANSPARENT</Button>
                    <Button variant="outlined" size="small">WHITE</Button>
                </Box>
            </Box> */}

            {/* <Box mt={3} display="flex" justifyContent="space-between">
                <Typography fontWeight="bold" fontSize={13}>Navbar Fixed</Typography>
                <Switch
                    checked={isNavbarFixed}
                    onChange={(e) => setIsNavbarFixed(e.target.checked)}
                />
            </Box> */}

            {/* <Button variant="contained" fullWidth sx={{ mt: 3, background: "#111" }}>
                FREE DOWNLOAD
            </Button>
            <Button variant="outlined" fullWidth sx={{ mt: 1 }}>
                VIEW DOCUMENTATION
            </Button> */}
        </Box>
    );
};

export default AppConfigurator;
