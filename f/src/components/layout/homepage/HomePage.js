import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Menu,
  IconButton,
  Avatar,
  Divider,
  Button,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  ExpandMore,
  Search,
  Menu as MenuIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { styled } from "@mui/system";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SchoolIcon from "@mui/icons-material/School";
import IndiaFlag from "../../../assets/images/landing-page/india_flag.png";
import Emblem from "../../../assets/images/landing-page/emblem.png";

const TopBar = styled(Box)({
  background: "linear-gradient(90deg, #f06d24, #c94f95)",
  color: "#fff",
  fontSize: "12px",
});

const LanguageOption = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 4,
  padding: theme.spacing(1),
  minWidth: 80,
  minHeight: 50,
  textAlign: "center",
  fontSize: "12px",
  fontWeight: 500,
  color: "#000",
  cursor: "pointer",
}));

const LanguageButton = styled(Button)({
  background: "transparent",
  border: "1px solid white",
  color: "white",
  borderRadius: "20px",
  textTransform: "none",
  fontSize: "12px",
  padding: "2px 10px",
  minHeight: "28px",
  display: "flex",
  alignItems: "center",
  gap: "4px",
  "&:hover": {
    background: "rgba(255,255,255,0.1)",
  },
});

const languageColors = {
  English: "#fce6e6",
  Hindi: "#d1ecff",
  Assamese: "#ffd6d6",
  Bengali: "#d4ccff",
  Gujarati: "#cbf4cb",
  Kannada: "#ffe599",
  Malayalam: "#e6d5ff",
  Marathi: "#d0f0ff",
  Odia: "#fff2cc",
  Punjabi: "#ffd9f2",
  Tamil: "#daf7a6",
  Telugu: "#f8d1ff",
};

const languages = [
  { label: "English", native: "English" },
  { label: "Hindi", native: "हिन्दी" },
  { label: "Assamese", native: "অসমীয়া" },
  { label: "Bengali", native: "বাংলা" },
  { label: "Gujarati", native: "ગુજરાતી" },
  { label: "Kannada", native: "ಕನ್ನಡ" },
  { label: "Malayalam", native: "മലയാളം" },
  { label: "Marathi", native: "मराठी" },
  { label: "Odia", native: "ଓଡ଼ିଆ" },
  { label: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { label: "Tamil", native: "தமிழ்" },
  { label: "Telugu", native: "తెలుగు" },
];

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  const [anchorEl, setAnchorEl] = useState(null);
  const [selected, setSelected] = useState("English");
  const open = Boolean(anchorEl);

  const handleOpen = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleSelect = (lang) => {
    setSelected(lang);
    handleClose();
  };

  return (
    <>
      {/* Top gradient bar */}
      <TopBar>
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              px: { xs: 1, sm: 2 },
              py: 0.5,
              minHeight: "32px !important",
              flexWrap: "wrap",
            }}
          >
            {/* Left Side */}
            <Box display="flex" alignItems="center" gap={1}>
              <img
                src={IndiaFlag}
                alt="India Flag"
                width={isMobile ? 20 : 30}
                style={{ marginRight: 4 }}
              />
              <Typography
                fontSize={isMobile ? "10px" : "12px"}
                fontWeight="500"
                sx={{ display: { xs: "none", sm: "block" } }}
              >
                GOVERNMENT OF INDIA
              </Typography>
              <Typography
                fontSize="10px"
                fontWeight="500"
                sx={{ display: { xs: "block", sm: "none" } }}
              >
                GOI
              </Typography>
            </Box>

            {/* Right Side */}
            <Box
              display="flex"
              alignItems="center"
              gap={{ xs: 1, sm: 2 }}
              flexWrap="wrap"
            >
              <Typography
                fontSize={isMobile ? "10px" : "12px"}
                sx={{ display: { xs: "none", md: "block" } }}
              >
                Skip to main content
              </Typography>

              <Divider
                sx={{
                  backgroundColor: "white",
                  display: { xs: "none", md: "block" },
                }}
                orientation="vertical"
                flexItem
              />

              <LanguageButton
                onClick={handleOpen}
                endIcon={
                  <ExpandMore
                    sx={{ color: "white", fontSize: isMobile ? 14 : 16 }}
                  />
                }
                sx={{
                  px: { xs: 1, sm: 2 },
                  fontSize: { xs: "10px", sm: "12px" },
                }}
              >
                <Box
                  component="span"
                  sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                >
                  <Box
                    component="span"
                    sx={{
                      fontWeight: "bold",
                      fontSize: { xs: "12px", sm: "14px" },
                      lineHeight: 1,
                    }}
                  >
                    A
                  </Box>
                  <Box
                    component="span"
                    sx={{
                      fontWeight: "bold",
                      fontSize: { xs: "12px", sm: "14px" },
                      lineHeight: 1,
                    }}
                  >
                    अ
                  </Box>
                  <Box
                    component="span"
                    sx={{
                      paddingLeft: 1,
                      display: { xs: "none", sm: "block" },
                    }}
                  >
                    {selected}
                  </Box>
                </Box>
              </LanguageButton>

              <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                PaperProps={{
                  sx: {
                    width: { xs: "95%", sm: 280 },
                  },
                }}
              >
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: 1,
                    p: 1,
                    width: "100%",
                  }}
                >
                  {languages.map((lang) => (
                    <LanguageOption
                      key={lang.label}
                      onClick={() => handleSelect(lang.label)}
                      sx={{
                        backgroundColor: languageColors[lang.label],
                        position: "relative",
                      }}
                    >
                      <Typography variant="body2">{lang.native}</Typography>
                      <Typography variant="caption">{lang.label}</Typography>

                      {/* Green Tick */}
                      {selected === lang.label && (
                        <Box
                          sx={{
                            position: "absolute",
                            top: 4,
                            right: 4,
                            width: 16,
                            height: 16,
                            borderRadius: "50%",
                            backgroundColor: "#009688",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Typography
                            sx={{
                              color: "white",
                              fontSize: "12px",
                              fontWeight: "bold",
                            }}
                          >
                            ✓
                          </Typography>
                        </Box>
                      )}
                    </LanguageOption>
                  ))}
                </Box>
              </Menu>

              <Divider
                sx={{
                  backgroundColor: "white",
                  display: { xs: "none", sm: "block" },
                }}
                orientation="vertical"
                flexItem
              />
            </Box>
          </Toolbar>
        </Container>
      </TopBar>
    </>
  );
};

const LogoBar = styled(Toolbar)(({ theme }) => ({
  justifyContent: "space-between",
  backgroundColor: "#fff",
  padding: theme.spacing(1.5, 2),
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1, 1),
  },
}));

const GradientText = styled("span")(({ theme }) => ({
  fontFamily: '"Happy Monkey", sans-serif',
  fontWeight: "bold",
  fontSize: "28px",
  background: "linear-gradient(90deg, #00f260, #0575e6, #ff3cac, #ff5e62)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  display: "inline-block",
  verticalAlign: "middle",
  [theme.breakpoints.down("sm")]: {
    fontSize: "20px",
  },
}));

const MenuText = styled(Typography)(({ theme }) => ({
  margin: theme.spacing(0, 1),
  cursor: "pointer",
  fontSize: "14px",
  fontWeight: "medium",
  color: "#4f4f4f",
  display: "flex",
  alignItems: "center",
  letterSpacing: "1px",
  transition: "color 0.2s ease, letter-spacing 0.2s ease",
  "&:hover": {
    fontWeight: "bold",
    letterSpacing: "1.5px",
  },
}));

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  color: "#555",
  transition: "background 0.2s ease",
  "&:hover": {
    backgroundColor: theme.palette.action.hover,
  },
}));

const StyledAvatar = styled(Avatar)(({ theme }) => ({
  background: "linear-gradient(135deg, #f06d24, #d43a82)",
  color: "#fff",
  width: 45,
  height: 45,
  marginLeft: theme.spacing(2),
  cursor: "pointer",
  transition: "transform 0.2s ease",
  border: "2px solid #fff",
  boxShadow: `
        0 0 0 2px rgba(240,109,36,0.2),
        0 2px 8px rgba(0,0,0,0.12)
    `,
  "&:hover": {
    transform: "scale(1.05)",
  },
  [theme.breakpoints.down("sm")]: {
    width: 35,
    height: 35,
    marginLeft: theme.spacing(1),
  },
}));

const GradientHoverButton = styled(Button)(({ theme }) => ({
  textTransform: "none",
  fontWeight: "bold",
  borderRadius: 25,
  padding: "8px 24px",
  fontSize: "14px",
  border: "2px solid",
  borderColor: "#e25553",
  color: "#e25553",
  boxShadow: "0px 3px 10px rgba(0, 0, 0, 0.05)",
  justifyContent: "flex-start",
  transition: "all 0.3s ease",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "linear-gradient(135deg, #f06d24, #d43a82)",
    opacity: 0,
    transition: "opacity 0.3s ease",
    zIndex: -1,
  },
  "&:hover": {
    color: "#fff",
    borderColor: "transparent",
    "&::before": {
      opacity: 1,
    },
  },
}));

const Appbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const open = Boolean(anchorEl);

  const menuItems = [
    "Our Team",
    "Careers",
    "Contact Us",
    "Help Desk/Feedback",
    "Terms & Conditions",
  ];

  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  return (
    <AppBar
      position="sticky"
      elevation={10}
      sx={{
        background: "#fff",
        borderBottom: "1px solid #eee",
        boxShadow: "0 2px 10px rgba(0, 0, 0, 0.2)",
      }}
    >
      <Container maxWidth="xl">
        <LogoBar>
          <Box display="flex" alignItems="center">
            <img
              src={Emblem}
              alt="India Emblem"
              height={isMobile ? 35 : 45}
              style={{ display: "block" }}
            />
            <Divider
              orientation="vertical"
              flexItem
              sx={{
                mx: 1,
                borderColor: "#eee",
                borderRightWidth: 3,
              }}
            />
            <GradientText sx={{ ml: 0.5 }}>e-Saadhya</GradientText>
          </Box>

          <Box
            display="flex"
            alignItems="center"
            sx={{ display: { xs: "none", md: "flex" } }}
          >
            {menuItems.map((item) => (
              <MenuText key={item}>
                {item} <ExpandMore fontSize="small" sx={{ ml: 0.5 }} />
              </MenuText>
            ))}
            <StyledIconButton>
              <Search />
            </StyledIconButton>
            <StyledAvatar onClick={handleAvatarClick} />
          </Box>

          <Box
            display="flex"
            alignItems="center"
            sx={{ display: { xs: "flex", md: "none" } }}
          >
            <StyledIconButton>
              <Search />
            </StyledIconButton>
            <StyledAvatar onClick={handleAvatarClick} sx={{ mx: 1 }} />
            <StyledIconButton onClick={toggleDrawer}>
              <MenuIcon />
            </StyledIconButton>
          </Box>

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            PaperProps={{
              elevation: 4,
              sx: {
                px: 2.5,
                py: 1.5,
                borderRadius: 3,
                backgroundColor: "#faebed",
                backdropFilter: "blur(20px)",
                boxShadow: "0 4px 30px rgba(0,0,0,0.15)",
                width: { xs: "220px", sm: "240px" },
              },
            }}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            <Box
              sx={{
                display: "flex",
                gap: 1.5,
                justifyContent: "center",
                alignItems: "stretch",
                flexDirection: "column",
                width: "100%",
              }}
            >
              <Button
                fullWidth
                size="small"
                variant="contained"
                onClick={() => {
                  handleClose();
                  navigate("/login");
                }}
                startIcon={<LoginIcon />}
                sx={{
                  textTransform: "none",
                  fontWeight: "bold",
                  borderRadius: 25,
                  padding: "8px 24px",
                  fontSize: "14px",
                  justifyContent: "flex-start",
                  background: "linear-gradient(135deg, #f06d24, #d43a82)",
                  color: "#fff",
                  boxShadow: "0px 3px 10px rgba(0, 0, 0, 0.1)",
                  "&:hover": {
                    background: "linear-gradient(135deg, #e55b1d, #c13576)",
                    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.2)",
                  },
                }}
              >
                Login
              </Button>

              <GradientHoverButton
                fullWidth
                size="small"
                variant="outlined"
                onClick={() => {
                  handleClose();
                  navigate("/register");
                }}
                startIcon={<PersonAddIcon />}
              >
                Register User
              </GradientHoverButton>

              <GradientHoverButton
                fullWidth
                size="small"
                variant="outlined"
                onClick={() => {
                  handleClose();
                  navigate("/school-register");
                }}
                startIcon={<SchoolIcon />}
              >
                School Register
              </GradientHoverButton>
            </Box>
          </Menu>

          {/* <Menu
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                        PaperProps={{
                            elevation: 4,
                            sx: {
                                px: 2,
                                py: 1.5,
                                borderRadius: 3,
                                backgroundColor: "#faebed",
                                backdropFilter: 'blur(20px)',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                width: { xs: '220px', sm: '240px' }
                            },
                        }}
                        anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'right',
                        }}
                        transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                        }}
                    >
                        <Box
                            display="flex"
                            gap={1.5}
                            justifyContent="center"
                            alignItems="stretch"
                            flexDirection="column"
                            width="100%"
                        >
                            <Button
                                fullWidth
                                size="small"
                                variant="contained"
                                onClick={() => {
                                    handleClose();
                                    navigate('/login');
                                }}
                                startIcon={<LoginIcon />}
                                sx={{
                                    textTransform: 'none',
                                    fontWeight: 'bold',
                                    borderRadius: 5,
                                    px: 3,
                                    py: 1,
                                    fontSize: '14px',
                                    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                    color: '#fff',
                                    boxShadow: '0px 3px 10px rgba(0, 0, 0, 0.1)',
                                    justifyContent: 'flex-start',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
                                    },
                                }}
                            >
                                Login
                            </Button>
                            <Button
                                fullWidth
                                size="small"
                                variant="contained"
                                onClick={() => {
                                    handleClose();
                                    navigate('/register');
                                }}
                                startIcon={<PersonAddIcon />}
                                sx={{
                                    textTransform: 'none',
                                    fontWeight: 'bold',
                                    borderRadius: 5,
                                    px: 3,
                                    py: 1,
                                    fontSize: '14px',
                                    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                    color: '#fff',
                                    boxShadow: '0px 3px 10px rgba(0, 0, 0, 0.1)',
                                    justifyContent: 'flex-start',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
                                    },
                                }}
                            >
                                Register User
                            </Button>
                            <Button
                                fullWidth
                                size="small"
                                variant="contained"
                                onClick={() => {
                                    handleClose();
                                    navigate('/school-register');
                                }}
                                startIcon={<SchoolIcon />}
                                sx={{
                                    textTransform: 'none',
                                    fontWeight: 'bold',
                                    borderRadius: 5,
                                    px: 3,
                                    py: 1,
                                    fontSize: '14px',
                                    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                    color: '#fff',
                                    boxShadow: '0px 3px 10px rgba(0, 0, 0, 0.1)',
                                    justifyContent: 'flex-start',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
                                    },
                                }}
                            >
                                School Register
                            </Button>
                        </Box>
                    </Menu> */}

          <Drawer
            anchor="right"
            open={drawerOpen}
            onClose={toggleDrawer}
            PaperProps={{
              sx: {
                width: { xs: "80%", sm: "380px" },
                borderTopLeftRadius: 24,
                borderBottomLeftRadius: 24,
                background: "rgba(255, 255, 255, 0.98)",
                backdropFilter: "blur(10px)",
                boxShadow: "-5px 0 30px rgba(0, 0, 0, 0.08)",
                padding: "24px 0",
                height: "100%",
                overflow: "auto",
              },
            }}
          >
            <Box sx={{ padding: "0 24px" }}>
              <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
                <IconButton
                  onClick={toggleDrawer}
                  sx={{
                    color: "#555",
                    "&:hover": {
                      color: "#111",
                      backgroundColor: "rgba(0, 0, 0, 0.04)",
                    },
                    transition: "all 0.2s ease",
                  }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Box>

              <Divider sx={{ mb: 3 }} />

              <List sx={{ mb: 3 }}>
                {menuItems.map((item) => (
                  <ListItem
                    key={item}
                    onClick={toggleDrawer}
                    sx={{
                      borderRadius: 2,
                      mb: 1,
                      transition: "all 0.2s ease",
                      "&:hover": {
                        backgroundColor: "rgba(0, 0, 0, 0.03)",
                        transform: "translateX(4px)",
                      },
                    }}
                  >
                    <ListItemText
                      primary={item}
                      primaryTypographyProps={{
                        sx: {
                          fontWeight: 500,
                          fontSize: "16px",
                          color: "#333",
                          letterSpacing: "-0.01em",
                        },
                      }}
                    />
                  </ListItem>
                ))}
              </List>

              <Divider sx={{ my: 3 }} />

              <Box
                sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 4 }}
              >
                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => {
                    toggleDrawer();
                    navigate("/login");
                  }}
                  startIcon={<LoginIcon />}
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    borderRadius: 3,
                    py: 1.5,
                    fontSize: "16px",
                    background: "linear-gradient(135deg, #f06d24, #d43a82)",
                    color: "#fff",
                    boxShadow: "0 8px 20px rgba(212, 58, 130, 0.25)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      background: "linear-gradient(135deg, #e55b1d, #c13576)",
                      boxShadow: "0 10px 25px rgba(212, 58, 130, 0.35)",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  Login
                </Button>

                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => {
                    toggleDrawer();
                    navigate("/register");
                  }}
                  startIcon={<PersonAddIcon />}
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    borderRadius: 3,
                    py: 1.5,
                    fontSize: "16px",
                    borderColor: "rgb(226, 85, 83, 0.5)",
                    color: "#e25553",
                    backgroundColor: "transparent",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: "rgba(212, 58, 130, 0.05)",
                      borderColor: "#d43a82",
                      transform: "translateY(-2px)",
                      boxShadow: "0 6px 15px rgba(212, 58, 130, 0.1)",
                    },
                  }}
                >
                  Register
                </Button>

                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => {
                    toggleDrawer();
                    navigate("/school-register");
                  }}
                  startIcon={<SchoolIcon />}
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    borderRadius: 3,
                    py: 1.5,
                    fontSize: "16px",
                    borderColor: "rgb(226, 85, 83, 0.5)",
                    color: "#e25553",
                    backgroundColor: "transparent",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: "rgba(212, 58, 130, 0.05)",
                      borderColor: "#d43a82",
                      transform: "translateY(-2px)",
                      boxShadow: "0 6px 15px rgba(212, 58, 130, 0.1)",
                    },
                  }}
                >
                  School Register
                </Button>
              </Box>
            </Box>
          </Drawer>
        </LogoBar>
      </Container>
    </AppBar>
  );
};

const Carousel = () => {
  const itemData = [
    {
      img: "https://images.public.com/photo-1516802273409-68526ee1bdd6",
      title: "Basketball",
      author: "@tjdragotta",
    },
    {
      img: "https://images.public.com/photo-1551963831-b3b1ca40c98e",
      title: "Breakfast",
      author: "@bkristastucchio",
      featured: true,
    },
    // {
    //     img: 'https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c',
    //     title: 'Coffee',
    //     author: '@nolanissac',
    // },
  ];

  function srcset(image) {
    return {
      src: `${image}?w=1920&h=1080&fit=crop&auto=format`,
      srcSet: `${image}?w=1920&h=1080&fit=crop&auto=format&dpr=2 2x`,
    };
  }

  const slides = itemData.map((item) => ({
    background: srcset(item.img).src,
  }));

  const stats = [
    { label: "MYGOV SAATHIS", value: "5,54,72,804" },
    { label: "SUBMISSIONS IN TASKS", value: "16.91+ Lakh" },
    { label: "COMMENTS IN DISCUSSIONS", value: "55.67+ Lakh" },
    { label: "VOTES IN POLLS", value: "37.58+ Lakh" },
    { label: "PARTICIPATION IN QUIZ", value: "288.17+ Lakh" },
    { label: "PLEDGES TAKEN", value: "236.56+ Lakh" },
  ];

  const theme = useTheme();
  const [direction, setDirection] = useState("vertical");
  const [aspectRatio, setAspectRatio] = useState("33.33%");
  const [paginationPosition, setPaginationPosition] = useState({
    right: "15px",
    top: "50%",
  });
  const [paginationDirection, setPaginationDirection] = useState("column");
  const [showNavigation, setShowNavigation] = useState(true);

  // Media queries for responsive design
  const isXsScreen = useMediaQuery(theme.breakpoints.down("sm")); // mobile
  const isSmScreen = useMediaQuery(theme.breakpoints.between("sm", "md")); // tablet
  const isMdScreen = useMediaQuery(theme.breakpoints.up("md")); // desktop

  useEffect(() => {
    // Adjust carousel settings based on screen size
    if (isXsScreen) {
      setDirection("horizontal");
      setAspectRatio("75%"); // Taller for mobile
      setPaginationPosition({ bottom: "10px", left: "50%" });
      setPaginationDirection("row");
      setShowNavigation(false);
    } else if (isSmScreen) {
      setDirection("horizontal");
      setAspectRatio("56.25%"); // 16:9 aspect ratio for tablets
      setPaginationPosition({ bottom: "10px", left: "50%" });
      setPaginationDirection("row");
      setShowNavigation(true);
    } else {
      setDirection("vertical"); // Original vertical for desktop
      setAspectRatio("33.33%");
      setPaginationPosition({ right: "15px", top: "50%" });
      setPaginationDirection("column");
      setShowNavigation(true);
    }
  }, [isXsScreen, isSmScreen, isMdScreen]);

  return (
    <Box width="100%">
      <Box
        sx={{
          position: "relative",
          width: "100%",
          paddingTop: aspectRatio,
          overflow: "hidden",
        }}
      >
        <Swiper
          direction={direction}
          pagination={{
            clickable: true,
            renderBullet: (index, className) => {
              return `<span class="${className}" style="
        width: ${isXsScreen ? "10px" : "15px"};
        height: ${isXsScreen ? "10px" : "15px"};
        border-radius: 50%;
        border: 2px solid #fff;
        background: rgba(0,0,0,0.4);
        display: block;
        margin: ${isXsScreen ? "0 3px" : "5px"};
      "></span>`;
            },
          }}
          modules={[Pagination, Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: "100%",
            height: "100%",
          }}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <Box
                sx={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  overflow: "hidden",
                }}
              >
                <img
                  src={slide.background}
                  alt={`slide-${index}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>

        <style>
          {`
          .swiper-pagination {
            ${Object.entries(paginationPosition)
              .map(([key, value]) => `${key}: ${value};`)
              .join("\n")}
            transform: ${paginationDirection === "column"
              ? "translateY(-50%)"
              : "translateX(-50%)"
            };
            display: flex;
            flex-direction: ${paginationDirection};
            gap: ${paginationDirection === "column" ? "10px" : "5px"};
          }
          .swiper-pagination-bullet-active {
            background: #f06d24 !important;
            border-color: #f06d24 !important;
          }
        //   .swiper-button-next, .swiper-button-prev {
        //     color: #ffffff;
        //     background-color: rgba(0, 0, 0, 0.3);
        //     width: ${isXsScreen ? "30px" : "40px"};
        //     height: ${isXsScreen ? "30px" : "40px"};
        //     border-radius: 50%;
        //     display: ${showNavigation ? "flex" : "none"};
        //     justify-content: center;
        //     align-items: center;
        //   }
        //   .swiper-button-next:after, .swiper-button-prev:after {
        //     font-size: ${isXsScreen ? "15px" : "20px"};
        //     font-weight: bold;
        //   }
        //   @media (max-width: ${theme.breakpoints.values.sm}px) {
        //     .swiper-button-next, .swiper-button-prev {
        //       display: none;
        //     }
        //   }
          `}
        </style>
      </Box>

      {/* Stats Bar - Now fully responsive */}
      {/* <Box
                sx={{
                    width: '100%',
                    bgcolor: '#f7f7f7',
                    py: { xs: 1, sm: 1.5, md: 2 },
                    px: { xs: 1, sm: 2, md: 6 },
                    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
                }}
            >
                <Grid container spacing={{ xs: 1, sm: 2 }} justifyContent="center" alignItems="center">
                    {stats.map((item, index) => (
                        <Grid item xs={6} sm={4} md={2} key={index} textAlign="center">
                            <Typography
                                variant="subtitle2"
                                sx={{
                                    fontWeight: 600,
                                    fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.875rem' }
                                }}
                            >
                                {item.label}
                            </Typography>
                            <Typography
                                variant="h6"
                                color="primary"
                                sx={{
                                    fontSize: { xs: '0.9rem', sm: '1rem', md: '1.25rem' },
                                    whiteSpace: { xs: 'normal', md: 'nowrap' }
                                }}
                            >
                                {item.value}
                            </Typography>
                        </Grid>
                    ))}
                </Grid>
            </Box> */}
    </Box>
  );
};

const Footer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  return (
    <>
      {/* Footer Main Box */}
      <Box
        sx={{
          width: "100%",
          overflow: "hidden",
          p: 0,
          marginTop: { xs: 10, sm: 20, md: 100 },
        }}
      >
        {/* Slanted top edge using SVG */}
        <Box sx={{ width: "100%", position: "relative", top: 0 }}>
          <svg
            width="100%"
            height="100"
            viewBox="0 0 1920 100"
            preserveAspectRatio="none"
            style={{ display: "block" }}
          >
            {/* Lighter slant (background) */}
            <polygon points="0,0 1920,80 1920,100 0,100" fill="#39383B" />
            {/* Darker slant (foreground and larger) – more inclined */}
            <polygon points="0,80 1920,0 1920,100 0,100" fill="#222225" />
          </svg>
        </Box>

        {/* Footer Main Content */}
        <Box
          sx={{
            background: "#222222",
            color: "white",
            pt: { xs: 5, md: 15 },
            pb: { xs: 5, md: 15 },
            px: { xs: 2, sm: 4 },
          }}
        >
          <Container maxWidth="xl">
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "1fr 1fr",
                  md: "1fr 1fr 1fr",
                  lg: "1fr 1fr 1fr 1fr",
                },
                gap: { xs: 4, md: 6 },
              }}
            >
              {/* Quick Links */}
              {/* <Box>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        mb: 2,
                                        fontWeight: 'bold',
                                        borderBottom: '2px solid #f06d24',
                                        pb: 1,
                                        display: 'inline-block'
                                    }}
                                >
                                    Quick Links
                                </Typography>
                                <Box component="ul" sx={{ pl: 0, listStyle: 'none' }}>
                                    {['Home', 'About Us', 'Services', 'Resources', 'Contact'].map(item => (
                                        <Box
                                            component="li"
                                            key={item}
                                            sx={{
                                                mb: 1.5,
                                                transition: 'all 0.3s',
                                                '&:hover': {
                                                    pl: 1,
                                                    color: '#f06d24'
                                                }
                                            }}
                                        >
                                            <Typography variant="body2">{item}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            </Box> */}

              {/* Contact Info */}
              {/* <Box>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        mb: 2,
                                        fontWeight: 'bold',
                                        borderBottom: '2px solid #c94f95',
                                        pb: 1,
                                        display: 'inline-block'
                                    }}
                                >
                                    Contact Us
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 1 }}>
                                    National Informatics Centre
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 1 }}>
                                    Ministry of Electronics & IT
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 1 }}>
                                    New Delhi, India
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 1 }}>
                                    Email: support@example.gov.in
                                </Typography>
                            </Box> */}

              {/* Social Media */}
              {/* <Box>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        mb: 2,
                                        fontWeight: 'bold',
                                        borderBottom: '2px solid #00f260',
                                        pb: 1,
                                        display: 'inline-block'
                                    }}
                                >
                                    Connect With Us
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                    {[
                                        { icon: <TwitterIcon />, label: 'Twitter' },
                                        { icon: <FacebookIcon />, label: 'Facebook' },
                                        { icon: <YouTubeIcon />, label: 'YouTube' },
                                        { icon: <InstagramIcon />, label: 'Instagram' },
                                        { icon: <LinkedInIcon />, label: 'LinkedIn' }
                                    ].map((item, index) => (
                                        <IconButton
                                            key={index}
                                            sx={{
                                                color: 'white',
                                                backgroundColor: 'rgba(255,255,255,0.1)',
                                                borderRadius: '50%',
                                                '&:hover': {
                                                    backgroundColor: 'rgba(255,255,255,0.2)',
                                                }
                                            }}
                                            aria-label={item.label}
                                        >
                                            {item.icon}
                                        </IconButton>
                                    ))}
                                </Box>
                            </Box> */}

              {/* Newsletter - Only on desktop and larger tablets */}
              {/* <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        mb: 2,
                                        fontWeight: 'bold',
                                        borderBottom: '2px solid #ff5e62',
                                        pb: 1,
                                        display: 'inline-block'
                                    }}
                                >
                                    Stay Updated
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 2 }}>
                                    Subscribe to our newsletter for the latest updates.
                                </Typography>
                                <Box sx={{ display: 'flex' }}>
                                    <InputBase
                                        placeholder="Your Email"
                                        sx={{
                                            flex: 1,
                                            backgroundColor: 'rgba(255,255,255,0.1)',
                                            borderRadius: '4px 0 0 4px',
                                            color: 'white',
                                            padding: '8px 12px',
                                        }}
                                    />
                                    <Button
                                        variant="contained"
                                        sx={{
                                            backgroundColor: '#f06d24',
                                            borderRadius: '0 4px 4px 0',
                                            '&:hover': {
                                                backgroundColor: '#e55b1d',
                                            }
                                        }}
                                    >
                                        Subscribe
                                    </Button>
                                </Box>
                            </Box> */}
            </Box>
          </Container>
        </Box>

        {/* Copyright Bar */}
        <Box
          sx={{
            background: "linear-gradient(to right, #f97316, #ec4899)",
            py: { xs: 1, sm: 0.5 },
            textAlign: "center",
            width: "100%",
            marginTop: "auto",
          }}
        >
          <Typography
            variant="body2"
            color="white"
            sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" } }}
          >
            Copyright © CDAC Bengaluru 2025
          </Typography>
        </Box>
      </Box>
    </>
  );
};

const HomePage = ({ children }) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />
      <Appbar />
      <Carousel />
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>
      <Footer />
    </Box>
  );
};

export default HomePage;
