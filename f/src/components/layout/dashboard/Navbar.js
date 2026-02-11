import React, { useState, useRef, useEffect } from "react";
import {
    AppBar, Toolbar, Box, Typography, InputBase, IconButton, Paper, Avatar
} from "@mui/material";
import {
    Home, Search, Person, Settings, Notifications,
    TableChart, Receipt, ViewInAr, Language,
    Login, AppRegistration
} from "@mui/icons-material";
import { styled } from "@mui/system";
import AppConfigurator from "./AppConfigurator";
import ProfileDropdown from "../../profile/ProfileDropdown";
import NotificationDropdown from "../../profile/NotificationDropdown"
import Badge from "@mui/material/Badge";
import { CheckCircle, Cake, Chat, CalendarToday } from "@mui/icons-material";

const StyledPaper = styled(Paper)({
    background: "rgba(255, 255, 255, 0.8)",
    backdropFilter: "blur(1px)",
    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
    borderRadius: "12px",
    margin: "10px auto",
    padding: "3px 5px",
    width: "95%",
    position: "sticky",
    top: 10,
    zIndex: 1201
});

const SearchBox = styled(Box)({
    display: "flex",
    alignItems: "center",
    background: "#f1f1f1",
    borderRadius: "10px",
    padding: "3px 10px",
    marginLeft: "20px",
    flexGrow: 1,
});

const navItems = [
    { icon: <Home />, label: "Dashboard" },
    { icon: <TableChart />, label: "Tables" },
    { icon: <Receipt />, label: "Billing" },
    { icon: <ViewInAr />, label: "Virtual Reality" },
    { icon: <Language />, label: "RTL" },
    { icon: <Person />, label: "Profile" },
    { icon: <Login />, label: "Sign In" },
    { icon: <AppRegistration />, label: "Sign Up" },
];

const Navbar = ({
    isSidebarOpen,
    onColorChange,
    activeColor,
    selectedIndex,
    isNavbarFixed,
    setIsNavbarFixed
}) => {
    const [initialNotifications, setInitialNotifications] = useState([
        {
            id: 1,
            icon: <Cake sx={{ color: "#4CAF50" }} />,
            title: "It's Cristina danny's birthday today.",
            time: "3:00 AM",
            subtext: "2 min ago",
            unread: true,
        },
        {
            id: 2,
            icon: <Chat sx={{ color: "#03A9F4" }} />,
            title: "Aida Burg commented your post.",
            time: "6:00 AM",
            subtext: "5 August",
            unread: true,
        },
        {
            id: 3,
            icon: <Person sx={{ color: "#FF5722" }} />,
            title: "Your Profile is Complete 60%",
            time: "2:45 PM",
            subtext: "7 hours ago",
            unread: false,
        },
        {
            id: 4,
            icon: <CalendarToday sx={{ color: "#3F51B5" }} />,
            title: "Cristina Danny invited to join Meeting.",
            time: "9:10 PM",
            subtext: "Daily scrum meeting time",
            unread: false,
        },
    ]);

    const [selectedColor, setSelectedColor] = useState("#1A73E8");
    const [showConfigurator, setShowConfigurator] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);

    const dropdownRef = useRef();
    const avatarRef = useRef();
    const notificationRef = useRef();

    const selectedItem = navItems[selectedIndex];

    useEffect(() => {
        const handleClickOutside = (event) => {
            // Close profile dropdown
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target) &&
                avatarRef.current &&
                !avatarRef.current.contains(event.target)
            ) {
                setShowDropdown(false);
            }

            // Close notification dropdown if click is outside
            if (
                notificationRef.current &&
                !notificationRef.current.contains(event.target) &&
                !event.target.closest('[data-noti-icon="true"]')
            ) {
                setShowNotificationDropdown(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const dynamicPaperStyles = {
        width: isSidebarOpen ? "calc(100% - 40px)" : "calc(100% - 40px)",
        transition: "width 0.3s ease",
        ml: 3,
        position: isNavbarFixed ? "sticky" : "static",
        top: isNavbarFixed ? 10 : "auto",
        zIndex: isNavbarFixed ? 1201 : "auto"
    };

    return (
        <>
            <StyledPaper elevation={3} sx={dynamicPaperStyles}>
                <Toolbar>
                    {React.cloneElement(selectedItem.icon, { sx: { color: activeColor } })}
                    <Typography variant="body1" sx={{ color: "#333", marginLeft: "8px" }}>
                        / {selectedItem.label}
                    </Typography>

                    <SearchBox>
                        <Search sx={{ color: "#999" }} />
                        <InputBase placeholder="Type here..." sx={{ marginLeft: "5px", flexGrow: 1 }} />
                    </SearchBox>

                    {/* <IconButton onClick={() => setShowConfigurator(!showConfigurator)}>
                        <Settings sx={{ color: "#333" }} />
                    </IconButton> */}

                    <IconButton
                        onClick={() => setShowNotificationDropdown((prev) => !prev)}
                        data-noti-icon="true"
                    >
                        <Badge
                            badgeContent={initialNotifications.filter((n) => n.unread).length}
                            sx={{
                                "& .MuiBadge-badge": {
                                    backgroundColor: selectedColor,
                                    color: "#fff",
                                },
                            }}
                        >
                            <Notifications sx={{ color: "#333" }} />
                        </Badge>

                    </IconButton>

                    <IconButton ref={avatarRef} onClick={() => setShowDropdown((prev) => !prev)}>
                        <Avatar
                            src="https://randomuser.me/api/portraits/men/75.jpg"
                            sx={{ width: 32, height: 32 }}
                        />
                        <Typography ml={1} sx={{ display: { xs: "none", sm: "block" }, fontSize: "0.9rem" }}>
                            Leo Messi
                        </Typography>
                    </IconButton>
                </Toolbar>
            </StyledPaper>

            {showConfigurator && (
                <AppConfigurator
                    onClose={() => setShowConfigurator(false)}
                    onColorChange={onColorChange}
                    isNavbarFixed={isNavbarFixed}
                    setIsNavbarFixed={setIsNavbarFixed}
                    selectedColor={selectedColor}
                    setSelectedColor={setSelectedColor}
                />
            )}

            {showDropdown && (
                <Box
                    ref={dropdownRef}
                    sx={{
                        position: "fixed",
                        top: 75,
                        right: 25,
                        zIndex: 1300
                    }}
                >
                    <ProfileDropdown
                        onClose={() => setShowDropdown(false)}
                        onColorChange={onColorChange}
                        isNavbarFixed={isNavbarFixed}
                        setIsNavbarFixed={setIsNavbarFixed}
                        selectedColor={selectedColor}
                        setSelectedColor={setSelectedColor}
                    />
                </Box>
            )}

            {/* Notification Dropdown */}
            {showNotificationDropdown && (
                <Box
                    ref={notificationRef}
                    sx={{
                        position: "fixed",
                        top: 75,
                        right: 70,
                        zIndex: 1300
                    }}
                >
                    <NotificationDropdown
                        initialNotifications={initialNotifications}
                        selectedColor={selectedColor}
                        setSelectedColor={setSelectedColor}
                        onMarkAllRead={() =>
                            setInitialNotifications((prev) =>
                                prev.map((n) => ({ ...n, unread: false }))
                            )
                        }
                    />
                </Box>
            )}
        </>
    );
};

export default Navbar;
