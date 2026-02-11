import React, { useState } from "react";
import {
    Box,
    Typography,
    Avatar,
    Tab,
    Tabs,
    Divider,
    MenuItem,
    Paper,
    IconButton,
    Switch,
} from "@mui/material";
import {
    Edit,
    Visibility,
    Person,
    Settings,
    Logout,
    Public,
    Sync,
    CreditCard,
    Lock,
    Language,
    Notifications,
} from "@mui/icons-material";
import CloseIcon from "@mui/icons-material/Close";

const sidenavColors = [
    "#e91e63",
    "#1A73E8",
    "#00bcd4",
    "#4caf50",
    "#ff9800",
    "#f44336",
    "#0000FF",
];

const ProfileDropdown = ({ onClose, onColorChange, isNavbarFixed, setIsNavbarFixed, selectedColor, setSelectedColor }) => {

    const [tabValue, setTabValue] = useState(0);

    const handleColorClick = (color) => {
        setSelectedColor(color);
        onColorChange(color);
    };

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    return (
        <Paper
            elevation={3}
            sx={{
                width: 280,
                borderRadius: 3,
                boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
                overflow: "hidden",
                fontFamily: "sans-serif",
            }}
        >
            {/* Header */}
            <Box sx={{ p: 2, display: "flex", alignItems: "center" }}>
                <Avatar
                    src="https://randomuser.me/api/portraits/men/75.jpg"
                    sx={{ width: 48, height: 48 }}
                />
                <Box ml={2}>
                    <Typography variant="body1" fontWeight="bold">
                        Leo Messi
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        UI/UX Designer
                    </Typography>
                </Box>
                <IconButton sx={{ marginLeft: "auto" }}>
                    <Logout fontSize="small" />
                </IconButton>
            </Box>

            {/* Tabs */}
            <Tabs
                value={tabValue}
                onChange={handleTabChange}
                centered
                sx={{
                    borderBottom: "1px solid #eee",
                    "& .MuiTabs-indicator": {
                        // backgroundColor: "#1976D2",
                        backgroundColor: selectedColor,
                    },
                }}
            >
                <Tab
                    label="Profile"
                    icon={<Person />}
                    iconPosition="start"
                    sx={{
                        minHeight: "48px",
                        color: tabValue === 0 ? selectedColor : "inherit",
                        // fontWeight: tabValue === 0 ? "bold" : "normal",
                        '&.Mui-selected': {
                            color: selectedColor,
                        },
                    }}
                />
                <Tab
                    label="Setting"
                    icon={<Settings />}
                    iconPosition="start"
                    sx={{
                        minHeight: "48px",
                        color: tabValue === 1 ? selectedColor : "inherit",
                        // fontWeight: tabValue === 1 ? "bold" : "normal",
                        '&.Mui-selected': {
                            color: selectedColor,
                        },
                    }}
                />

            </Tabs>

            {/* Tab Panels */}
            <Box>
                {tabValue === 0 && (
                    <>
                        <MenuItem>
                            <Edit fontSize="small" sx={{ mr: 1 }} /> Edit Profile
                        </MenuItem>
                        <MenuItem>
                            <Visibility fontSize="small" sx={{ mr: 1 }} /> View Profile
                        </MenuItem>
                        <MenuItem>
                            <Public fontSize="small" sx={{ mr: 1 }} /> Social Profile
                        </MenuItem>
                        <Divider />
                        <MenuItem>
                            <Logout fontSize="small" sx={{ mr: 1 }} /> Logout
                        </MenuItem>
                    </>
                )}

                {tabValue === 1 && (
                    <>
                        <Box
                            sx={{
                                padding: 2,
                            }}
                        >
                            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <Typography variant="subtitle1" fontWeight="bold">App Configurator</Typography>
                                {/* <IconButton onClick={onClose}><CloseIcon /></IconButton> */}
                            </Box>

                            <Typography variant="body2" color="text.secondary" mt={1}>
                                Choose theme color
                            </Typography>

                            <Box mt={1}>
                                {/* <Typography fontWeight="bold" fontSize={13} mb={1}>Sidenav Colors</Typography> */}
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
                                mt={1}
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
                        </Box>

                        <Divider />

                        <MenuItem>
                            <Language fontSize="small" sx={{ mr: 1 }} /> Language Settings
                        </MenuItem>
                        <MenuItem>
                            <Notifications fontSize="small" sx={{ mr: 1 }} /> Notifications
                        </MenuItem>
                        <MenuItem>
                            <Sync fontSize="small" sx={{ mr: 1 }} /> Sync Settings
                        </MenuItem>
                        <Divider />
                        <MenuItem>
                            <Logout fontSize="small" sx={{ mr: 1 }} /> Logout
                        </MenuItem>
                    </>
                )}
            </Box>
        </Paper>
    );
};

export default ProfileDropdown;
