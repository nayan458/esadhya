import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
  IconButton,
  Paper,
  Toolbar,
  InputBase,
  Badge,
  Avatar,
  styled,
  Tabs,
  Tab,
  MenuItem,
  Switch,
  useMediaQuery,
  useTheme,
  Container,
  Button,
  Collapse,
  Fade,
  Tooltip,
} from "@mui/material";
import {
  Menu,
  Search,
  Notifications,
  Home,
  TableChart,
  Receipt,
  ViewInAr,
  Language,
  Person,
  Login,
  AppRegistration,
  ChevronRight,
  Cake,
  Chat,
  CalendarToday,
  CheckCircle,
  Logout,
  Edit,
  Visibility,
  Public,
  Settings,
  Sync,
  ChevronLeft,
  ExpandMore,
  People,
} from "@mui/icons-material";

import { Chip, Stack } from "@mui/material";

import { alpha } from '@mui/material/styles';

import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import { useNavigate } from "react-router-dom";
import MenuOpenRoundedIcon from "@mui/icons-material/MenuOpenRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { Outlet } from "react-router-dom";
import { ExpandLess } from "@mui/icons-material";
import PersonAddRoundedIcon from "@mui/icons-material/PersonAddRounded";
import SpaceDashboardRoundedIcon from "@mui/icons-material/SpaceDashboardRounded";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import FaceRetouchingNaturalRoundedIcon from "@mui/icons-material/FaceRetouchingNaturalRounded";
import Face2RoundedIcon from "@mui/icons-material/Face2Rounded";
import FaceRoundedIcon from "@mui/icons-material/FaceRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import ChecklistRtlRoundedIcon from "@mui/icons-material/ChecklistRtlRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import PersonSearchRoundedIcon from "@mui/icons-material/PersonSearchRounded";
import { jwtDecode } from "jwt-decode";
import { set } from "date-fns";
import ChildProfileTile from "./ChildProfileTile";

import ChildCareIcon from "@mui/icons-material/ChildCare";
import SchoolIcon from "@mui/icons-material/School";
import VpnKeyIcon from "@mui/icons-material/VpnKey";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

import { useAuth } from '../../../contexts/AuthContext';

import {
  Extension,
} from "@mui/icons-material";

import {
  // Existing working icons
  // HistoryRounded as HistoryRoundedIcon,
  // School as SchoolRoundedIcon,

  // Corrected icons for DIAGNOSIS section
  Psychology as PsychologyRoundedIcon,        // For ISAA (autism assessment)
  // PersonSearch as PersonSearchRoundedIcon,    // For screening tools
  Visibility as VisibilityRoundedIcon,        // Alternative for screening
  TouchApp as TouchAppRoundedIcon,            // For sensory screening
  Computer as ComputerRoundedIcon,            // For computer readiness
  Domain as DomainRoundedIcon,                // For school-specific

  // Corrected icons for ASSESSMENTS section
  // ChecklistRtl as ChecklistRtlRoundedIcon,    // For checklists and assessments
  EmojiEvents as EmojiEventsRoundedIcon,      // For reinforcer assessment
  MenuBook as MenuBookRoundedIcon,            // For educational assessment
  RecordVoiceOver as RecordVoiceOverRoundedIcon, // For FACP (communication)
  Timeline as TimelineRoundedIcon,            // For MDPS
  Accessible as AccessibleRoundedIcon,        // For OTA
  RocketLaunch as RocketLaunchRoundedIcon,    // For Aarambh

  // IEP icons
  Assignment,                                 // For IEP parts
  Flag as FlagRoundedIcon,                   // For objectives
  Analytics as AnalyticsRoundedIcon,         // For task analysis

  Mic as MicRoundedIcon,  // Perfect for Speech Therapist Assessment
} from '@mui/icons-material';
import { API_URL } from "../../../config";
import axios from "axios";
import authService from "../../../services/authService";
import tokenRefreshService from "../../../services/tokenRefreshService";

const GradientText = styled("span")(({ theme }) => ({
  fontFamily: '"Happy Monkey", sans-serif',
  fontWeight: "bold",
  fontSize: "28px",
  letterSpacing: "3px",
  background:
    "linear-gradient(90deg, #00f260, #0e86ff, #ff3cac, #ff5e62, #ffbb00, #ff0080)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  display: "inline-block",
  verticalAlign: "middle",
  [theme.breakpoints.down("sm")]: {
    fontSize: "20px",
  },
}));

const DashboardLayout = ({ children }) => {

  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    if (!authService.isAuthenticated()) {
      navigate('/login', { replace: true });
      return;
    }

    // Define logout action
    const handleSessionTimeout = () => {
      console.log('Session expired - logging out');
      authService.logout();
      navigate('/login', { replace: true });
    };

    // Start session monitoring with idle detection
    tokenRefreshService.startSessionMonitoring(handleSessionTimeout);

    // Cleanup on unmount
    return () => {
      tokenRefreshService.clearUserActivityTracking();
    };
  }, [navigate]);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "lg"));

  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  const [activeColor, setActiveColor] = useState("#0000FF");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isNavbarFixed, setIsNavbarFixed] = useState(false);

  // Close sidebar automatically on mobile
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [isMobile]);

  return (
    <Box sx={{ display: "flex" }}>
      <SidebarMenu
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        activeColor={activeColor}
        selectedIndex={selectedIndex}
        setSelectedIndex={setSelectedIndex}
        isMobile={isMobile}
      />
      <Box
        sx={{
          flex: 1,
          ml: {
            xs: 0,
            sm: sidebarOpen ? "80px" : "80px",
            md: sidebarOpen ? "280px" : "80px",
          },
          width: {
            xs: "100%",
            sm: sidebarOpen ? "calc(100% - 80px)" : "calc(100% - 80px)",
            md: sidebarOpen ? "calc(100% - 260px)" : "calc(100% - 80px)",
          },
          transition: "margin-left 0.3s ease, width 0.3s ease",
        }}
      >
        <Navbar
          isSidebarOpen={sidebarOpen}
          onColorChange={setActiveColor}
          activeColor={activeColor}
          selectedIndex={selectedIndex}
          isNavbarFixed={isNavbarFixed}
          setIsNavbarFixed={setIsNavbarFixed}
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          isMobile={isMobile}
          isTablet={isTablet}
        />
        <Box
          sx={{
            mt: "0px",
            px: { xs: 1, sm: 2, md: 3 },
            py: { xs: 2, sm: 3, md: 4 },
          }}
        >
          {/* {children} */}
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

const StyledPaper = styled(Paper)({
  // backgroundImage: "linear-gradient(to right, rgba(255, 48, 128, 0.15) 0%, rgba(255, 120, 50, 0.15) 100%)",
  background: "rgba(255, 255, 255, 0.8)",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  backdropFilter: "blur(0.2px)", // Minimal blur for a more defined look
  // boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
  boxShadow: "0 0 20px rgba(0, 0, 0, 0.08)",
  borderRadius: "12px",
  margin: "10px auto",
  padding: "0px 5px",
  position: "sticky",
  top: 10,
  zIndex: 1201,
});

const SearchBox = styled(Box)({
  position: "relative",
  display: "flex",
  alignItems: "center",
  borderRadius: "12px",
  padding: "3px 10px",
  flexGrow: 1,
  background: "#f1f1f1",
  zIndex: 1,
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    padding: "2px", // border thickness
    borderRadius: "12px",
    // background: "linear-gradient(135deg, #fda469, #f48fb1)", // lighter gradient
    WebkitMask:
      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    WebkitMaskComposite: "xor",
    maskComposite: "exclude",
    zIndex: -1,
  },
});

const navItems = [
  // Main Navigation
  { icon: <GridViewRoundedIcon />, label: "Dashboard", path: "/" },
  { icon: <TableChart />, label: "Children Records", path: "/children" },
  { icon: <FaceRetouchingNaturalRoundedIcon />, label: "Register New Child", path: "/register" },
  { icon: <Face2RoundedIcon />, label: "Child Overview", path: "/child-overview" },

  // CHILD PROFILING Section
  { icon: <HistoryRoundedIcon />, label: "Case History", path: "/dashboard/child-case-history" },

  // DIAGNOSIS Section
  { icon: <PsychologyRoundedIcon />, label: "ISAA", path: "/dashboard/isaa" },
  { icon: <VisibilityRoundedIcon />, label: "NITI", path: "/dashboard/niti" },
  { icon: <TouchAppRoundedIcon />, label: "Sensory Screening Checklist", path: "/dashboard/sensory-screening-checklist" },
  { icon: <ComputerRoundedIcon />, label: "Computer Readiness Checklist", path: "/dashboard/computer-readiness-checklist" },
  { icon: <DomainRoundedIcon />, label: "School Specific Checklist", path: "/dashboard/school-specific-checklist" },

  // ASSESSMENTS Section
  { icon: <EmojiEventsRoundedIcon />, label: "Reinforcer Assessment", path: "/dashboard/reinforce-assessment" },
  { icon: <MenuBookRoundedIcon />, label: "Special Educational Assessment", path: "/dashboard/special-educational-assessment" },
  { icon: <ChecklistRtlRoundedIcon />, label: "GLAD", path: "/dashboard/glad" },
  { icon: <RecordVoiceOverRoundedIcon />, label: "FACP", path: "/dashboard/facp" },
  { icon: <TimelineRoundedIcon />, label: "MDPS", path: "/dashboard/mdps" },
  { icon: <AccessibleRoundedIcon />, label: "OTA", path: "/dashboard/occupational-assessment" },
  { icon: <RocketLaunchRoundedIcon />, label: "Aarambh", path: "/dashboard/aarambh" },
  { icon: <MicRoundedIcon />, label: "SLA", path: "/dashboard/sta" },
  { icon: <MicRoundedIcon />, label: "BASIC-MR", path: "/dashboard/basic-mr" },

  // IEP Section
  { icon: <Assignment />, label: "IEP PART-A", path: "/dashboard/iep-part-a" },
  { icon: <Assignment />, label: "IEP PART-B", path: "/dashboard/iep-part-b" },
  { icon: <FlagRoundedIcon />, label: "Subtask for shortterm Objective", path: "/dashboard/subtask-for-shortterm-objective" },
  { icon: <AnalyticsRoundedIcon />, label: "Task Analysis Record", path: "/dashboard/task-analysis" },
];


const Navbar = ({
  isSidebarOpen,
  onColorChange,
  activeColor,
  selectedIndex,
  isNavbarFixed,
  setIsNavbarFixed,
  toggleSidebar,
  isMobile,
  isTablet,
}) => {
  const [sections, setSections] = useState([]);
  const { user, profileData } = useAuth();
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

  // Load modules and build sections
  useEffect(() => {
    const token = sessionStorage.getItem('accessToken');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const storedModules = JSON.parse(sessionStorage.getItem('userModules') || '[]');
        const userRoles = decoded.role || [];
        const allowedModules = filterModulesByRole(storedModules, userRoles);

        // Build sections for navbar
        const dynamicSections = buildDynamicSections(allowedModules);
        setSections(dynamicSections);
      } catch (error) {
        console.error('Error loading modules:', error);
      }
    }
  }, []);

  // Helper function to build sections (same as in SidebarMenu)
  const buildDynamicSections = (modules) => {
    const grouped = groupModulesByCategory(modules);
    const dynamicSections = [];
    let currentIndex = menuItems.length;

    Object.keys(grouped).forEach(categoryCode => {
      const categoryModules = grouped[categoryCode];
      const categoryNames = {
        'ADMIN_MODULES': 'Administration',
        'CHILD_PROFILING': 'Child Profiling',
        'DIAGNOSIS': 'Diagnosis',
        'ASSESSMENTS': 'Assessments',
        'IEP': 'IEP',
      };

      dynamicSections.push({
        title: categoryNames[categoryCode] || categoryCode,
        baseIndex: currentIndex,
        items: categoryModules.map((module, idx) => ({
          text: module.moduleName,
          label: module.moduleName,
          icon: moduleToMenuItem(module, currentIndex + idx).icon,
          path: module.routePath,
        }))
      });

      currentIndex += categoryModules.length;
    });

    return dynamicSections;
  };

  // Create a complete items map
  const getAllItems = () => {
    const allItems = [...menuItems];

    sections.forEach(section => {
      section.items.forEach((item, index) => {
        allItems[section.baseIndex + index] = {
          ...item,
          label: item.text
        };
      });
    });

    return allItems;
  };

  const [selectedColor, setSelectedColor] = useState("#1A73E8");
  const [showConfigurator, setShowConfigurator] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotificationDropdown, setShowNotificationDropdown] =
    useState(false);

  const dropdownRef = useRef();
  const avatarRef = useRef();
  const notificationRef = useRef();

  // const selectedItem = navItems[selectedIndex];

  const allItems = getAllItems();
  const selectedItem = allItems[selectedIndex] || { label: 'Dashboard', icon: null };

  // useEffect(() => {
  //   alert(JSON.stringify(selectedItem));
  // }, [selectedItem]);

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
    width: { xs: "95%", sm: "98%" },
    maxWidth: { xs: "100%", sm: "100%" },
    ml: { xs: 1, sm: 1, md: 2 },
    mr: { xs: 1, sm: 1, md: 2 },
    position: isNavbarFixed ? "sticky" : "static",
    top: isNavbarFixed ? 10 : "auto",
    zIndex: isNavbarFixed ? 1201 : "auto",
  };


  return (
    <>
      <StyledPaper elevation={3} sx={dynamicPaperStyles}>
        <Toolbar
          sx={{
            flexWrap: "nowrap",
            minHeight: { xs: "56px", sm: "64px" },
            p: { xs: "4px 8px", sm: "0 16px" },
            justifyContent: "space-between",
          }}
        >
          {/* Left section: Menu button only on mobile, Title on desktop */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              width: isMobile ? "auto" : "auto",
            }}
          >
            {/* Mobile menu button */}
            {isMobile && (
              <IconButton edge="start" onClick={toggleSidebar} sx={{ mr: 0 }}>
                <Menu />
              </IconButton>
            )}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
              }}
            >
              {selectedItem?.icon &&
                React.isValidElement(selectedItem.icon) && (
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background:
                        "linear-gradient(135deg, rgba(255, 94, 0, 1), rgba(220, 20, 140, 1))",
                      borderRadius: "38%",
                      padding: "3px",
                    }}
                  >
                    {React.cloneElement(selectedItem.icon, {
                      sx: { color: "#fff", fontSize: 16 },
                    })}
                  </Box>
                )}

              {!isMobile && (
                <Typography
                  variant="body1"
                  sx={{
                    color: "#333",
                    marginLeft: "8px",
                    fontSize: isMobile ? "0.8rem" : "1rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  / {selectedItem?.label}
                </Typography>
              )}
            </Box>
          </Box>

          {/* Center section: Search Box (always centered on mobile) */}
          {isMobile && (
            <Box
              sx={{
                flex: 1,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                px: 1,
              }}
            >
              <SearchBox
                sx={{
                  width: "100%",
                  maxWidth: "220px",
                }}
              >
                <Search sx={{ color: "#999", fontSize: "1.1rem" }} />
                <InputBase
                  placeholder="Type here..."
                  sx={{
                    marginLeft: "8px",
                    flexGrow: 1,
                    fontSize: "0.95rem",
                    "& .MuiInputBase-input": {
                      padding: "4px 0",
                    },
                  }}
                />
              </SearchBox>
            </Box>
          )}

          {/* Right section: Search (desktop) + Notification + Avatar */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              width: isMobile ? "auto" : "auto",
            }}
          >
            {/* Search box - desktop only */}
            {!isMobile && (
              <SearchBox
                sx={{
                  width: "300px",
                  mr: 1,
                }}
              >
                <Search sx={{ color: "#999", fontSize: "1.1rem" }} />
                <InputBase
                  placeholder="Type here..."
                  sx={{
                    marginLeft: "8px",
                    flexGrow: 1,
                    fontSize: "1rem",
                  }}
                />
              </SearchBox>
            )}

            {/* Notification button */}
            <IconButton
              onClick={() => setShowNotificationDropdown((prev) => !prev)}
              data-noti-icon="true"
              sx={{ ml: isMobile ? 0 : 1 }}
            >
              <Badge
                badgeContent={
                  initialNotifications.filter((n) => n.unread).length
                }
                sx={{
                  "& .MuiBadge-badge": {
                    backgroundImage:
                      "linear-gradient(135deg, rgba(255, 94, 0, 1), rgba(220, 20, 140, 1))",
                    color: "#fff",
                    backgroundSize: "100%",
                    backgroundRepeat: "no-repeat",
                  },
                }}
              >
                <Notifications sx={{ color: "#333" }} />
              </Badge>
            </IconButton>

            {/* User avatar - only show on desktop or condensed on mobile */}
            {/* User avatar */}
            <IconButton
              ref={avatarRef}
              onClick={() => setShowDropdown((prev) => !prev)}
              sx={{ ml: 1 }}
            >
              <Avatar src={profileData?.profileImage}>
                {profileData?.displayName?.charAt(0).toUpperCase() || user?.username?.charAt(0).toUpperCase()}
              </Avatar>
              <Typography variant="body1" fontWeight="bold">
                {profileData?.displayName || user?.username || "Guest"}
              </Typography>
            </IconButton>

          </Box>
        </Toolbar>
      </StyledPaper>

      {/* Notification Dropdown - Responsive positioning */}
      {showNotificationDropdown && (
        <Box
          ref={notificationRef}
          sx={{
            position: "fixed",
            top: 75,
            right: { xs: 10, sm: 70 },
            zIndex: 1300,
            width: { xs: "calc(100% - 20px)", sm: "420px", md: "450px" },
            maxWidth: "95vw",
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
            isMobile={isMobile}
          />
        </Box>
      )}

      {/* Profile Dropdown - Responsive positioning */}
      {showDropdown && (
        <Box
          ref={dropdownRef}
          sx={{
            position: "fixed",
            top: 75,
            right: { xs: 10, sm: 25 },
            zIndex: 1300,
            width: { xs: "calc(100% - 20px)", sm: "280px" },
            maxWidth: "95vw",
          }}
        >
          <ProfileDropdown
            onClose={() => setShowDropdown(false)}
            onColorChange={onColorChange}
            isNavbarFixed={isNavbarFixed}
            setIsNavbarFixed={setIsNavbarFixed}
            selectedColor={selectedColor}
            activeColor={activeColor}
            setSelectedColor={setSelectedColor}
            isMobile={isMobile}
          />

        </Box>
      )}
    </>
  );
};

const Sidebar = styled(Drawer, {
  shouldForwardProp: (prop) => prop !== "isMobile",
})(({ open, isMobile }) => ({
  "& .MuiDrawer-paper": {
    width: open ? (isMobile ? "260px" : "280px") : "80px",
    background: "#ffffff",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    backdropFilter: "blur(6px)",
    borderRight: "none",
    padding: "10px 0",
    height: isMobile ? "100%" : "calc(100vh - 20px)",
    top: isMobile ? "0" : "10px",
    bottom: isMobile ? "0" : "10px",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    boxShadow: isMobile
      ? open
        ? "0 4px 20px rgba(0,0,0,0.1)"
        : "none"
      : "0 0 10px rgba(0, 0, 0, 0.08)",
    borderRadius: isMobile ? (open ? "0 20px 20px 0" : "0") : "15px",
    marginLeft: isMobile ? "0" : "10px",
    transition: "all 0.3s ease-in-out",
  },
}));

const Scrollbar = styled(Box)({
  flex: 1,
  overflowY: "auto",
  paddingRight: "3px",
  "&::-webkit-scrollbar": { width: "6px" },
  "&::-webkit-scrollbar-thumb": {
    background: "#bbb",
    borderRadius: "8px",
    "&:hover": { background: "#888" },
  },
});

const SidebarItem = styled(ListItemButton, {
  shouldForwardProp: (prop) => prop !== "activeColor",
})(({ selected, open }) => ({
  display: "flex",
  alignItems: "center",
  gap: open ? "6px" : "0px",
  margin: "2px",
  borderRadius: "8px",
  justifyContent: open ? "flex-start" : "center",
  transition: "all 0.2s ease",
  background: selected
    ? "linear-gradient(135deg, rgba(255, 94, 0, 1), rgba(220, 20, 140, 1))"
    : "transparent",
  boxShadow: selected ? "0 2px 4px rgba(0, 0, 0, 0.15)" : "none",

  "&.Mui-selected": {
    // background: "linear-gradient(135deg, rgba(255, 120, 30, 0.15), rgba(230, 40, 150, 0.15))",
    // background: "linear-gradient(135deg, rgba(255, 94, 0, 0.3), rgba(220, 20, 140, 0.3))",
    background:
      "linear-gradient(135deg, rgba(255, 94, 0, 0.3), rgba(255, 20, 140, 0.3))",
  },

  "&.Mui-selected:hover": {
    background:
      "linear-gradient(135deg, rgba(255, 94, 0, 0.3), rgba(220, 20, 140, 0.3))",
  },

  "& .MuiListItemIcon-root": {
    minWidth: "32px",
    background: selected
      ? "linear-gradient(135deg, rgba(255, 94, 0, 1), rgba(220, 20, 140, 1))"
      : "#fff",
    color: selected ? "#fff" : "#333",
    borderRadius: "10px",
    padding: "6px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.15)",
  },

  "&:hover": {
    background: selected
      ? "linear-gradient(135deg, rgba(255, 94, 0, 0.2), rgba(220, 20, 140, 0.2))"
      : "linear-gradient(135deg, rgba(255, 120, 30, 0.08), rgba(230, 40, 150, 0.08))",
  },

  "&.MuiButtonBase-root:hover": {
    backgroundColor: "transparent",
  },
}));

const menuItems = [
  {
    text: "Dashboard",
    icon: <GridViewRoundedIcon fontSize="small" />,
    path: "/dashboard",
  },
];

// Group modules by category
const groupModulesByCategory = (modules) => {
  const categories = {};

  modules.forEach(module => {
    const category = module.categoryCode || 'OTHER';
    if (!categories[category]) {
      categories[category] = [];
    }
    categories[category].push(module);
  });

  return categories;
};

// Convert module to menu item format
const moduleToMenuItem = (module, index) => {
  // Map icon strings to actual icon components
  const iconMap = {
    'ChildCareIcon': <ChildCareIcon />,
    'PersonAddIcon': <PersonAddIcon />,
    'HistoryIcon': <HistoryRoundedIcon />,
    'AssessmentIcon': <PsychologyRoundedIcon />,
    'VisibilityIcon': <VisibilityRoundedIcon />,
    'ComputerIcon': <ComputerRoundedIcon />,
    'ChecklistIcon': <ChecklistRtlRoundedIcon />,
    'StarIcon': <EmojiEventsRoundedIcon />,
    'SchoolIcon': <SchoolRoundedIcon />,
    'FunctionIcon': <RecordVoiceOverRoundedIcon />,
    'DirectionsRunIcon': <TimelineRoundedIcon />,
    'FlagRoundedIcon': <FlagRoundedIcon />,
    'AutoAwesomeIcon': <RocketLaunchRoundedIcon />,
    'SchoolRoundedIcon': <SchoolRoundedIcon />,
    'AnalyticsIcon': <AnalyticsRoundedIcon />,
    'DocumentIcon': <Assignment />,
    'QuizIcon': <ChecklistRtlRoundedIcon />,
    'TherapyIcon': <AccessibleRoundedIcon />,
    'RecordVoiceOverIcon ': <MicRoundedIcon />,
    'PsychologyIcon': <ChecklistRtlRoundedIcon />,
    'VpnKeyIcon': <VpnKeyIcon />,
    'SupervisorAccountIcon': <SupervisorAccountIcon />,
    'HierarchySchoolIcon': <SchoolIcon />,
    // Add more icon mappings as needed
  };

  return {
    text: module.moduleName,
    icon: iconMap[module.icon] || <Extension />,
    path: module.routePath,
    index: index
  };
};

const CollapsibleSection = ({
  title,
  items,
  open,
  isOpen,
  toggleOpen,
  selectedIndex,
  handleSelect,
  handleListItemClick,
  baseIndex,
}) => (
  <>
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: 2,
        py: 1.2,
        cursor: "pointer",
        transition: "all 0.25s ease-in-out",
        borderRadius: 1,
      }}
      onClick={toggleOpen}
    >
      {open && (
        <Typography
          variant="caption"
          sx={{
            fontWeight: 600,
            color: "#8c8c8c",
            fontSize: "0.75rem",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            transition: "color 0.3s ease",
          }}
        >
          {title}
        </Typography>
      )}
      {open &&
        (isOpen ? (
          <ExpandLess sx={{ fontSize: 18 }} />
        ) : (
          <ExpandMore sx={{ fontSize: 18 }} />
        ))}
    </Box>

    <Collapse in={isOpen} timeout={300} unmountOnExit>
      <Box>
        <List dense disablePadding>
          {items.map((item, index) => (
            <Fade
              in={isOpen}
              timeout={500 + index * 150}
              style={{ transitionDelay: `${index * 50}ms` }}
              key={item.text}
            >
              <Box>
                <SidebarItem
                  selected={selectedIndex === (item.index !== undefined ? item.index : baseIndex + index)}
                  onClick={() => {
                    const itemIndex = item.index !== undefined ? item.index : baseIndex + index;
                    handleSelect(itemIndex);
                    handleListItemClick(itemIndex, item.path);
                  }}
                  open={open}
                  sx={{
                    minHeight: 36,
                    px: 2.5,
                    transition: "all 0.2s ease-in-out",
                    "&:hover": {
                      backgroundColor: "#f4f6f8",
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 32 }}>{item.icon}</ListItemIcon>
                  {open && (
                    <Typography
                      letterSpacing={0.5}
                      variant="body2"
                      fontWeight={600}
                      fontSize="0.9rem"
                      color="#344767"
                    >
                      {item.text}
                    </Typography>
                  )}
                </SidebarItem>
              </Box>
            </Fade>
          ))}
        </List>
      </Box>
      <Divider sx={{ my: 1 }} />
    </Collapse>
  </>
);

// Add this helper function before the SidebarMenu component
const filterModulesByRole = (modules, userRoles) => {
  if (!userRoles || userRoles.length === 0) return [];

  return modules.filter(module => {
    // If module has no roles specified, allow all users
    if (!module.roles || module.roles.length === 0) return true;

    // Check if user has any of the required roles for this module
    return module.roles.some(moduleRole => userRoles.includes(moduleRole));
  });
};

const SidebarMenu = ({
  open,
  setOpen,
  activeColor,
  selectedIndex,
  setSelectedIndex,
  isMobile,
}) => {

  const { user, profileData } = useAuth();
  const navigate = useNavigate();
  const [openSections, setOpenSections] = useState({});
  const [modules, setModules] = useState([]);
  const [sections, setSections] = useState([]);

  const [userRoles, setUserRoles] = useState([]);

  // Get modules and user roles from session storage
  useEffect(() => {
    const token = sessionStorage.getItem('accessToken');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const storedModules = JSON.parse(sessionStorage.getItem('userModules') || '[]');

        // Store user roles
        const roles = decoded.role || [];
        setUserRoles(roles);

        // Filter modules by user roles
        const allowedModules = filterModulesByRole(storedModules, roles);
        setModules(allowedModules);

        // Build dynamic sections from filtered modules
        const dynamicSections = buildDynamicSections(allowedModules);
        setSections(dynamicSections);

        // Initialize open state for each section
        const initialOpenState = {};
        dynamicSections.forEach((section, index) => {
          initialOpenState[section.title] = index === 0;
        });
        setOpenSections(initialOpenState);

      } catch (error) {
        console.error('Error loading modules:', error);
      }
    }
  }, []);

  // Helper function to check if user has specific roles
  const hasRole = (roleToCheck) => {
    return userRoles.some(role =>
      role === roleToCheck || role.toUpperCase() === roleToCheck.toUpperCase()
    );
  };
  // Helper function to check if menu item should be visible based on roles
  const shouldShowMenuItem = (item) => {
    // If no roles specified, show to all users
    if (!item.roles || item.roles.length === 0) return true;

    // Check if user has any of the required roles
    return item.roles.some(role => hasRole(role));
  };
  // Filter menu items based on user roles
  const filteredMenuItems = menuItems.filter(item => shouldShowMenuItem(item));

  // Check if user should see child profile tile
  const shouldShowChildProfileTile = () => {
    // Show for Special Educator, Teachers, Therapists, etc.
    const rolesWithChildAccess = [
      'SPECIAL_EDUCATOR',
      'TEACHER',
      'CLINICAL_PSYCHOLOGIST',
      'OCCUPATIONAL_THERAPIST',
      'SPEECH_THERAPIST',
      'MEDICAL_OFFICER'
    ];

    return rolesWithChildAccess.some(role => hasRole(role));
  };

  // Inside your SidebarMenu component
  const buildDynamicSections = (modules) => {
    const grouped = groupModulesByCategory(modules);
    const dynamicSections = [];
    let currentIndex = filteredMenuItems.length;

    Object.keys(grouped).forEach(categoryCode => {
      const categoryModules = grouped[categoryCode];

      // Map category codes to display names
      const categoryNames = {
        'ADMIN_MODULES': 'Administration',
        'CHILD_PROFILING': 'Child Profiling',
        'DIAGNOSIS': 'Diagnosis',
        'ASSESSMENTS': 'Assessments',
        'IEP': 'IEP',
      };

      // Create items array
      let items = categoryModules.map((module, idx) =>
        moduleToMenuItem(module, currentIndex + idx)
      );

      dynamicSections.push({
        title: categoryNames[categoryCode] || categoryCode,
        stateKey: categoryCode, // ✅ Use categoryCode as state key
        baseIndex: currentIndex,
        items: items
      });

      currentIndex += items.length;
    });

    return dynamicSections;
  };

  const theme = useTheme();

  const [childProfilingOpen, setChildProfilingOpen] = useState(true);
  const [diagnosisOpen, setDiagnosisOpen] = useState(false);
  const [assessmentsOpen, setAssessmentsOpen] = useState(false);
  const [iepOpen, setIepOpen] = useState(false);

  // Add handlers for child profile tile
  const handleOpenDrawer = () => {
    console.log('Opening child info drawer');
    navigate('/dashboard/child-overview');
    // Implement your drawer opening logic
  };

  const handleOpenSwitcher = () => {
    console.log('Opening child switcher');
    navigate('/dashboard/table');
    // Implement your child switcher logic
  };

  const handleListItemClick = (index, path) => {
    setSelectedIndex(index); // Simply set the index as received
    navigate(path);
    if (isMobile) {
      setOpen(false);
    }
  };


  // Update toggle function to be dynamic
  const toggleSection = (sectionTitle) => {
    setOpenSections(prev => ({
      ...prev,
      [sectionTitle]: !prev[sectionTitle]
    }));
  };

  return (
    <>
      {/* Sidebar */}
      <Sidebar
        variant={isMobile ? "temporary" : "permanent"}
        open={open}
        isMobile={isMobile}
        onClose={() => setOpen(false)}
      >
        {/* Fixed Toggle Button */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: open ? "space-between" : "center",
            padding: "10px 15px",
            gap: 1,
            px: open ? 2 : 1,
          }}
        >
          {/* Brand Text: show only if sidebar is open */}
          {open && (
            <GradientText
              // onClick={() => navigate("/dashboard")}
              sx={{
                fontSize: { xs: "25px", sm: "28px" },
                cursor: "pointer",
                userSelect: "none",
                fontWeight: "bold",
                whiteSpace: "nowrap",
              }}
            >
              e-Saadhya
            </GradientText>
          )}
          <IconButton
            onClick={() => setOpen(!open)}
            sx={{
              color: 'grey.700',
              '&:hover': {
                backgroundColor: alpha(theme.palette.common.white, 0.1),
                transform: 'rotate(180deg)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            {open ? <MenuOpenRoundedIcon /> : <MenuRoundedIcon />}
          </IconButton>
        </Box>

        <Divider />

        <Scrollbar>
          <Box sx={{ display: "flex", flexDirection: "column" }}>

            {/* Conditionally render ChildProfileTile */}
            {shouldShowChildProfileTile() && (
              <>
                {/* <Divider sx={{ mx: 2, opacity: 0.3 }} /> */}
                <ChildProfileTile
                  collapsed={!open}
                  onOpenDrawer={handleOpenDrawer}
                  onOpenSwitcher={handleOpenSwitcher}
                />
              </>
            )}

            {/* Dashboard only */}
            <List dense>
              {filteredMenuItems.map((item, index) => (
                <SidebarItem
                  key={item.text}
                  selected={selectedIndex === index}
                  onClick={() => handleListItemClick(index, item.path)}
                  open={open}
                  sx={{ minHeight: 36 }}
                >
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    {item.icon}
                  </ListItemIcon>
                  {open && (
                    <Typography
                      variant="h6"
                      fontWeight={600}
                      letterSpacing={0.5}
                      fontSize="0.9rem"
                      color="#344767"
                    >
                      {item.text}
                    </Typography>
                  )}
                </SidebarItem>
              ))}
            </List>

            <Divider sx={{ mx: 2, opacity: 0.3 }} />

            <Divider />

            {/* <Divider sx={{ mx: 2, opacity: 0.3 }} /> */}

            {sections.map((section) => (
              <CollapsibleSection
                key={section.title}
                title={section.title}
                items={section.items}
                open={open}
                isOpen={openSections[section.title] || false}
                toggleOpen={() => toggleSection(section.title)}
                selectedIndex={selectedIndex}
                handleSelect={setSelectedIndex}
                handleListItemClick={handleListItemClick}
                baseIndex={section.baseIndex}
              />
            ))}
          </Box>
        </Scrollbar>
      </Sidebar>

      {/* Floating Button to Open Sidebar when Collapsed - Only on tablet/desktop */}
      {!open && !isMobile && (
        <IconButton
          onClick={() => setOpen(true)}
          sx={{
            position: "fixed",
            top: "20px",
            left: "20px",
            background: "#3a86ff",
            color: "#fff",
            "&:hover": { background: "#1e62d8" },
            zIndex: 1100,
          }}
        >
          <ChevronRight />
        </IconButton>
      )}
    </>
  );
};

const sidenavColors = [
  "#e91e63",
  "#1A73E8",
  "#00bcd4",
  "#4caf50",
  "#ff9800",
  "#f44336",
  "#0000FF",
  "#ff3366",
];

const NotificationDropdown = ({
  initialNotifications,
  selectedColor,
  setSelectedColor,
  isMobile,
}) => {
  const [notifications, setNotifications] = useState(initialNotifications);

  const handleMarkAllRead = () => {
    const updated = notifications.map((n) => ({ ...n, unread: false }));
    setNotifications(updated);
  };

  return (
    <Box
      sx={{
        width: "100%",
        borderRadius: "12px",
        bgcolor: "#fff",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        p: 2,
        position: "relative",
        zIndex: 1300,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 1,
        }}
      >
        <Typography variant="subtitle1" fontWeight={600}>
          Notification
        </Typography>
        <IconButton
          onClick={handleMarkAllRead}
          size={isMobile ? "small" : "medium"}
        >
          <CheckCircle sx={{ color: "#4CAF50" }} />
        </IconButton>
      </Box>

      <Divider sx={{ mb: 1 }} />

      {/* List of notifications */}
      <List dense>
        {notifications.map((item, index) => (
          <MenuItem
            key={index}
            sx={{
              backgroundImage: item.unread
                ? "linear-gradient(135deg, rgba(255, 153, 51, 0.3), rgba(255, 94, 140, 0.3))"
                : "none",
              color: item.unread ? "#333" : "inherit",
              borderLeft: item.unread
                ? "3px solid rgba(255, 94, 0, 0.5)"
                : "3px solid transparent",
              borderRadius: "4px",
              mb: 0.5,
              padding: isMobile ? "8px 4px" : "8px 16px",
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "flex-start" : "center",
              transition: "all 0.3s ease",
              "&:hover": {
                backgroundImage: item.unread
                  ? "linear-gradient(135deg, rgba(255, 153, 51, 0.4), rgba(255, 94, 140, 0.4))"
                  : "#fafafa",
              },
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                width: "100%",
                mb: isMobile ? 1 : 0,
              }}
            >
              <Avatar
                sx={{
                  bgcolor: "transparent",
                  color: "inherit",
                  width: 32,
                  height: 32,
                  mr: 1,
                }}
              >
                {item.icon}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="body2"
                  fontWeight={item.unread ? 600 : 500}
                  sx={{ fontSize: isMobile ? "13px" : "14px" }}
                >
                  {item.title}
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ fontSize: isMobile ? "11px" : "12px" }}
                >
                  {item.subtext}
                </Typography>
              </Box>
              <Typography
                variant="caption"
                color="text.secondary"
                align="right"
                sx={{
                  ml: isMobile ? 0 : 1,
                  fontSize: isMobile ? "11px" : "12px",
                }}
              >
                {item.time}
              </Typography>
            </Box>
          </MenuItem>
        ))}
      </List>

      {/* Footer */}
      <Box textAlign="center" mt={1}>
        <Typography
          variant="body2"
          sx={{
            color: "#3f51b5",
            fontWeight: 500,
            cursor: "pointer",
            "&:hover": { textDecoration: "underline" },
          }}
        >
          View All
        </Typography>
      </Box>
    </Box>
  );
};

const ProfileDropdown = ({
  onClose,
  onColorChange,
  isNavbarFixed,
  setIsNavbarFixed,
  selectedColor,
  activeColor,
  setSelectedColor,
  isMobile
}) => {
  const [tabValue, setTabValue] = useState(0);
  const navigate = useNavigate();
  const { user, profileData, logout, getRoleDisplayName } = useAuth();
  const [rolesExpanded, setRolesExpanded] = useState(false);

  const handleLogoutClick = () => {
    logout();
    navigate("/login");
  };

  const handleViewProfile = () => {
    navigate('/dashboard/view-profile');
    onClose();
  };

  const handleEditProfile = () => {
    navigate('/dashboard/edit-profile');
    onClose();
  };

  return (
    <Paper
      elevation={8}
      sx={{
        width: "100%",
        borderRadius: '20px',
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
        overflow: "hidden",
        fontFamily: "'Inter', 'Segoe UI', 'Roboto', -apple-system, sans-serif",
        border: '1px solid rgba(0, 0, 0, 0.06)',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
      }}
    >
      {/* Professional Profile Header */}
      <Box
        sx={{
          px: 2,  // ✅ Changed from p: 3 to use consistent horizontal padding
          py: 2,  // ✅ Separate vertical padding
          borderBottom: '1px solid #f0f0f0',
          backgroundColor: '#fff'
        }}
      >
        {/* Main Profile Section - Vertically Centered */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2.5, mb: 1 }}>

          <Box sx={{ position: 'relative' }}>

            <Avatar
              src={profileData?.profileImage}
              sx={{
                width: 64,
                height: 64,
                border: '3px solid #f0f0f0',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease',
                fontSize: '1.6rem',
                fontWeight: 700,
                '&:hover': {
                  transform: 'scale(1.08)'
                }
              }}
            >
              {profileData?.displayName?.charAt(0).toUpperCase() || user?.username?.charAt(0).toUpperCase()}
            </Avatar>

            {/* Online Status */}
            <Box
              sx={{
                position: 'absolute',
                bottom: 2,
                right: 2,
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: '#4ade80',
                border: '3px solid white',
                boxShadow: '0 0 0 2px rgba(74, 222, 128, 0.3)',
                animation: 'pulse 2s ease-in-out infinite',
                '@keyframes pulse': {
                  '0%, 100%': { opacity: 1 },
                  '50%': { opacity: 0.6 }
                }
              }}
            />
          </Box>

          {/* Right Side Content - Vertically Centered Stack */}
          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 0.8
            }}
          >
            {/* Name - Top Half */}
            <Typography
              variant="h6"
              letterSpacing={1}
              sx={{
                fontWeight: 700,
                // color: '#1a202c',
                color: '#4A5568',
                fontSize: '1rem',
                lineHeight: 1.2,
                // letterSpacing: '-0.01em',
                WebkitFontSmoothing: 'antialiased',
                m: 0
              }}
            >
              {profileData?.displayName || user?.username || "Guest"}
            </Typography>

            {/* Role Badge - Bottom Half */}
            <Box
              onClick={() => setRolesExpanded(!rolesExpanded)}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                alignSelf: 'flex-start',
                gap: 1,
                cursor: user?.roles?.length > 1 ? 'pointer' : 'default',
                px: 2,
                py: 0.7,
                borderRadius: '24px',
                background: 'linear-gradient(135deg, rgba(255, 94, 0, 0.1) 0%, rgba(220, 20, 140, 0.1) 100%)',
                border: '1.5px solid rgba(255, 94, 0, 0.3)',
                boxShadow: '0 2px 8px rgba(255, 94, 0, 0.12)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': user?.roles?.length > 1 ? {
                  background: 'linear-gradient(135deg, rgba(255, 94, 0, 0.15) 0%, rgba(220, 20, 140, 0.15) 100%)',
                  borderColor: 'rgba(255, 94, 0, 0.5)',
                  transform: 'translateY(-1px)',
                  boxShadow: '0 4px 12px rgba(255, 94, 0, 0.2)'
                } : {}
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  background: 'linear-gradient(135deg, rgba(255, 94, 0, 1), rgba(220, 20, 140, 1))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                  WebkitFontSmoothing: 'antialiased',
                }}
              >
                {getRoleDisplayName(user?.roles?.[0])}
              </Typography>

              {user?.roles?.length > 1 && (
                <>
                  <Box
                    sx={{
                      minWidth: 20,
                      height: 20,
                      borderRadius: '14px',
                      background: 'linear-gradient(135deg, rgba(255, 94, 0, 1), rgba(220, 20, 140, 1))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.7rem',
                      fontWeight: 900,
                      color: 'white',
                      px: 0.8,
                      boxShadow: '0 2px 8px rgba(255, 94, 0, 0.4)',
                      animation: rolesExpanded ? 'none' : 'bounce 2s ease-in-out infinite',
                      '@keyframes bounce': {
                        '0%, 100%': { transform: 'scale(1)' },
                        '50%': { transform: 'scale(1.12)' }
                      }
                    }}
                  >
                    +{user.roles.length - 1}
                  </Box>
                  <ExpandMore
                    sx={{
                      fontSize: '1.3rem',
                      color: '#ff5e00',
                      transform: rolesExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                  />
                </>
              )}
            </Box>
          </Box>
        </Box>

        {/* Expandable Roles Section with Full Width Chips */}
        <Collapse
          in={rolesExpanded}
          timeout={400}
          sx={{
            '& .MuiCollapse-wrapperInner': {
              paddingTop: rolesExpanded ? 2 : 0
            }
          }}
        >
          <Box
            sx={{
              pl: 0,
              pr: 0,
              pb: 2,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 0.7
            }}
          >
            {user?.roles?.slice(1).map((role, index) => (
              // <Chip
              //   key={index}
              //   label={getRoleDisplayName(role)}
              //   size="medium"
              //   sx={{
              //     fontSize: '0.75rem',
              //     height: '32px',
              //     fontWeight: 500,
              //     background: 'linear-gradient(135deg, rgba(255, 94, 0, 0.08) 0%, rgba(220, 20, 140, 0.08) 100%)',
              //     color: '#ff5e00',
              //     border: '1.5px solid rgba(255, 94, 0, 0.25)',
              //     boxShadow: '0 2px 6px rgba(255, 94, 0, 0.1)',
              //     borderRadius: '20px',
              //     transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              //     textTransform: 'uppercase',
              //     letterSpacing: '0.5px',
              //     WebkitFontSmoothing: 'antialiased',
              //     animation: `slideInChip 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.08}s both`,
              //     '@keyframes slideInChip': {
              //       from: {
              //         opacity: 0,
              //         transform: 'translateX(-20px) scale(0.8)'
              //       },
              //       to: {
              //         opacity: 1,
              //         transform: 'translateX(0) scale(1)'
              //       }
              //     },
              //     '&:hover': {
              //       background: 'linear-gradient(135deg, rgba(255, 94, 0, 1), rgba(220, 20, 140, 1))',
              //       color: 'white',
              //       borderColor: 'transparent',
              //       transform: 'translateY(-3px) scale(1.05)',
              //       boxShadow: '0 6px 16px rgba(255, 94, 0, 0.35)',
              //     },
              //     '& .MuiChip-label': {
              //       px: 2,
              //       fontWeight: 700,
              //       whiteSpace: 'normal',
              //       overflow: 'visible',
              //       textOverflow: 'clip'
              //     }
              //   }}
              // />

              <Chip
                key={index}
                label={getRoleDisplayName(role)}
                size="medium"
                sx={{
                  fontSize: '0.75rem',
                  height: '32px',
                  fontWeight: 500,
                  background: 'linear-gradient(135deg, rgba(220, 220, 220, 0.25), rgba(200, 200, 200, 0.2))',
                  color: '#2D3748',  // eye-soothing cool grey
                  border: '1.5px solid rgba(160, 160, 160, 0.4)',
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
                  borderRadius: '20px',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  WebkitFontSmoothing: 'antialiased',
                  animation: `slideInChip 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.08}s both`,

                  '@keyframes slideInChip': {
                    from: {
                      opacity: 0,
                      transform: 'translateX(-20px) scale(0.8)'
                    },
                    to: {
                      opacity: 1,
                      transform: 'translateX(0) scale(1)'
                    }
                  },

                  '&:hover': {
                    background: 'linear-gradient(135deg, rgba(180, 180, 180, 0.4), rgba(160, 160, 160, 0.4))',
                    color: '#1A202C',  // slightly darker grey
                    borderColor: 'rgba(150, 150, 150, 0.6)',
                    transform: 'translateY(-3px) scale(1.05)',
                    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.12)',
                  },

                  '& .MuiChip-label': {
                    px: 2,
                    fontWeight: 700,
                    whiteSpace: 'normal',
                    overflow: 'visible',
                    textOverflow: 'clip'
                  }
                }}
              />
            ))}
          </Box>
        </Collapse>

        <Divider sx={{ my: 2 }} />

        {/* Menu Items */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.1 }}>
          <MenuItem
            onClick={handleEditProfile}
            sx={{
              borderRadius: '14px',
              py: 1.5,
              px: 2,
              gap: 2,
              mx: 0,
              transition: 'all 0.25s ease',
              '&:hover': {
                background: 'linear-gradient(135deg, rgba(255, 94, 0, 0.08) 0%, rgba(220, 20, 140, 0.08) 100%)',
                transform: 'translateX(6px)',
                '& .MuiSvgIcon-root': {
                  color: '#ff5e00',  // ✅ Solid color from gradient
                  transform: 'scale(1.15)'
                }
              }
            }}
          >
            <Edit
              sx={{
                fontSize: '1.3rem',
                color: '#64748b',
                transition: 'all 0.25s ease'
              }}
            />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                color: '#2d3748',
                flex: 1,
                fontSize: '0.95rem',
                WebkitFontSmoothing: 'antialiased',
              }}
            >
              Edit Profile
            </Typography>
          </MenuItem>

          <MenuItem
            onClick={handleViewProfile}
            sx={{
              borderRadius: '14px',
              py: 1.5,
              px: 2,
              gap: 2,
              mx: 0,
              transition: 'all 0.25s ease',
              '&:hover': {
                background: 'linear-gradient(135deg, rgba(255, 94, 0, 0.08) 0%, rgba(220, 20, 140, 0.08) 100%)',
                transform: 'translateX(6px)',
                '& .MuiSvgIcon-root': {
                  color: '#ff5e00',  // ✅ Solid color from gradient
                  transform: 'scale(1.15)'
                }
              }
            }}
          >
            <Visibility
              sx={{
                fontSize: '1.3rem',
                color: '#64748b',
                transition: 'all 0.25s ease'
              }}
            />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                color: '#2d3748',
                flex: 1,
                fontSize: '0.95rem',
                WebkitFontSmoothing: 'antialiased',
              }}
            >
              View Profile
            </Typography>
          </MenuItem>

          <MenuItem
            onClick={() => {/* Add your social profile handler */ }}
            sx={{
              borderRadius: '14px',
              py: 1.5,
              px: 2,
              gap: 2,
              mx: 0,
              transition: 'all 0.25s ease',
              '&:hover': {
                background: 'linear-gradient(135deg, rgba(255, 94, 0, 0.08) 0%, rgba(220, 20, 140, 0.08) 100%)',
                transform: 'translateX(6px)',
                '& .MuiSvgIcon-root': {
                  color: '#ff5e00',  // ✅ Solid color from gradient
                  transform: 'scale(1.15)'
                }
              }
            }}
          >
            <People
              sx={{
                fontSize: '1.3rem',
                color: '#64748b',
                transition: 'all 0.25s ease'
              }}
            />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                color: '#2d3748',
                flex: 1,
                fontSize: '0.95rem',
                WebkitFontSmoothing: 'antialiased',
              }}
            >
              Social Profile
            </Typography>
          </MenuItem>

          <MenuItem
            onClick={() => {/* Add your settings handler */ }}
            sx={{
              borderRadius: '14px',
              py: 1.5,
              px: 2,
              gap: 2,
              mx: 0,
              transition: 'all 0.25s ease',
              '&:hover': {
                background: 'linear-gradient(135deg, rgba(255, 94, 0, 0.08) 0%, rgba(220, 20, 140, 0.08) 100%)',
                transform: 'translateX(6px)',
                '& .MuiSvgIcon-root': {
                  color: '#ff5e00',  // ✅ Solid color from gradient
                  transform: 'scale(1.15)'
                }
              }
            }}
          >
            <Settings
              sx={{
                fontSize: '1.3rem',
                color: '#64748b',
                transition: 'all 0.25s ease'
              }}
            />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                color: '#2d3748',
                flex: 1,
                fontSize: '0.95rem',
                WebkitFontSmoothing: 'antialiased',
              }}
            >
              Settings
            </Typography>
          </MenuItem>

          <Divider sx={{ my: 1.2 }} />

          <MenuItem
            onClick={handleLogoutClick}
            sx={{
              borderRadius: '14px',
              py: 1.5,
              px: 2,
              gap: 2,
              mx: 0,
              transition: 'all 0.25s ease',
              '&:hover': {
                backgroundColor: '#fef2f2',
                transform: 'translateX(6px)',
                '& .MuiSvgIcon-root': {
                  color: '#dc2626',  // ✅ Red color for logout
                  transform: 'rotate(180deg) scale(1.15)'
                }
              }
            }}
          >
            <Logout
              sx={{
                fontSize: '1.3rem',
                color: '#ef4444',
                transition: 'all 0.35s ease'
              }}
            />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 700,
                color: '#ef4444',
                flex: 1,
                fontSize: '0.95rem',
                WebkitFontSmoothing: 'antialiased',
              }}
            >
              Logout
            </Typography>
          </MenuItem>
        </Box>

      </Box>
    </Paper>
  );
};


export default DashboardLayout;
