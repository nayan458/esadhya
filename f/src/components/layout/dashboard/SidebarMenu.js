import React, { useState } from "react";
import {
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider,
    IconButton,
    Box,
    Typography,
} from "@mui/material";
import {
    Home,
    TableChart,
    Receipt,
    ViewInAr,
    Language,
    Person,
    Login,
    AppRegistration,
    Star,
    Menu,
    ChevronRight,
} from "@mui/icons-material";
import { styled } from "@mui/system";

const Sidebar = styled(Drawer)(({ open }) => ({
    "& .MuiDrawer-paper": {
        width: open ? 260 : 80,
        background: "#ffffff",
        borderRight: "none",
        padding: "10px 0",
        height: "calc(100vh - 20px)",
        top: "10px",
        bottom: "10px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        boxShadow: "4px 4px 10px rgba(0, 0, 0, 0.2)",
        borderRadius: "15px",
        marginLeft: "10px",
        transition: "width 0.3s ease-in-out",
    },
}));

const Scrollbar = styled(Box)({
    flex: 1,
    overflowY: "auto",
    paddingRight: "5px",
    "&::-webkit-scrollbar": {
        width: "8px",
    },
    "&::-webkit-scrollbar-thumb": {
        background: "#bbb",
        borderRadius: "10px",
    },
    "&::-webkit-scrollbar-thumb:hover": {
        background: "#888",
    },
});

const SidebarItem = styled(ListItemButton, {
    shouldForwardProp: (prop) => prop !== "activeColor"
})(({ selected, open, activeColor }) => ({
    display: "flex",
    alignItems: "center",
    gap: open ? "8px" : "0px",
    margin: "3px",
    borderRadius: "10px",
    justifyContent: open ? "flex-start" : "center",
    transition: "all 0.3s ease",
    background: selected ? `${activeColor}20` : "transparent",
    boxShadow: selected ? "0px 4px 8px rgba(0, 0, 0, 0.2)" : "none",

    "&.Mui-selected": {
        backgroundColor: `${activeColor}20 !important`,
    },
    "&.Mui-selected:hover": {
        backgroundColor: `${activeColor}30 !important`,
    },

    "& .MuiListItemIcon-root": {
        minWidth: "36px",
        background: selected ? activeColor : "#fff",
        color: selected ? "#fff" : "#333",
        borderRadius: "15px",
        padding: "8px",
        boxShadow: "0px 3px 6px rgba(0, 0, 0, 0.2)",
    },

    "&:hover": {
        background: selected ? `${activeColor}20` : "#F5F5F5",
    },
}));

const SidebarMenu = ({ open, setOpen, activeColor, selectedIndex, setSelectedIndex }) => {

    const handleListItemClick = (index) => {
        setSelectedIndex(index);
    };

    return (
        <>
            {/* Sidebar */}
            <Sidebar variant="permanent" open={open}>
                {/* Fixed Toggle Button */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: open ? "flex-end" : "center",
                        padding: open ? "10px 15px" : "10px 0",
                    }}
                >
                    <IconButton onClick={() => setOpen(!open)}>
                        <Menu />
                    </IconButton>
                </Box>

                <Divider />

                {/* Scrollable Content */}
                <Scrollbar>
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                        {/* Sidebar Items */}
                        <List>
                            {["Dashboard", "Tables", "Billing", "Virtual Reality", "RTL"].map((text, index) => (
                                <SidebarItem
                                    key={text}
                                    selected={selectedIndex === index}
                                    onClick={() => handleListItemClick(index)}
                                    open={open}
                                    activeColor={activeColor}
                                >
                                    <ListItemIcon>
                                        {[<Home />, <TableChart />, <Receipt />, <ViewInAr />, <Language />][index]}
                                    </ListItemIcon>
                                    {open && <ListItemText primary={text} />}
                                </SidebarItem>
                            ))}
                        </List>

                        <Divider sx={{ my: 2 }} />
                        {open && (
                            <Typography variant="caption" sx={{ pl: 2, fontWeight: "bold", color: "#9e9e9e" }}>
                                ACCOUNT PAGES
                            </Typography>
                        )}

                        <List>
                            {["Profile", "Sign In", "Sign Up"].map((text, index) => (
                                <SidebarItem
                                    key={text}
                                    selected={selectedIndex === index + 5}
                                    onClick={() => handleListItemClick(index + 5)}
                                    open={open}
                                    activeColor={activeColor}
                                >
                                    <ListItemIcon>
                                        {[<Person />, <Login />, <AppRegistration />][index]}
                                    </ListItemIcon>
                                    {open && <ListItemText primary={text} />}
                                </SidebarItem>
                            ))}
                        </List>

                        <Divider />

                        {/* Documentation Box (Only visible when sidebar is open) */}
                        {/* {open && (
                            <Box
                                sx={{
                                    background: "linear-gradient(135deg, #3a86ff 0%, #17c1e8 100%)",
                                    color: "#fff",
                                    borderRadius: "8px",
                                    padding: "12px",
                                    margin: "16px",
                                    textAlign: "center",
                                }}
                            >
                                <IconButton sx={{ background: "#fff", color: "#3a86ff", mb: 1 }}>
                                    <Star />
                                </IconButton>
                                <Typography fontSize={13} fontWeight="bold">
                                    Need help?
                                </Typography>
                                <Typography fontSize={11}>Please check our docs</Typography>
                                <ListItemButton
                                    sx={{
                                        background: "#fff",
                                        color: "#3a86ff",
                                        mt: 1,
                                        borderRadius: "8px",
                                        textAlign: "center",
                                    }}
                                >
                                    DOC
                                </ListItemButton>
                            </Box>
                        )} */}
                    </Box>
                </Scrollbar>
            </Sidebar>

            {/* Floating Button to Open Sidebar when Collapsed */}
            {!open && (
                <IconButton
                    onClick={() => setOpen(true)}
                    sx={{
                        position: "absolute",
                        top: "20px",
                        left: "20px",
                        background: "#3a86ff",
                        color: "#fff",
                        "&:hover": { background: "#1e62d8" },
                    }}
                >
                    <ChevronRight />
                </IconButton>
            )}
        </>
    );
};

export default SidebarMenu;
