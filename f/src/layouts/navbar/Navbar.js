import React, { useState, useEffect } from "react";
import {
  Toolbar,
  Typography,
  Box,
  Menu,
  Divider,
  Container,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { ExpandMore } from "@mui/icons-material";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import IndiaFlag from "../../assets/images/landing-page/india_flag.png";
import {
  TopBar,
  LanguageOption,
  LanguageButton,
  languageColors,
} from "../../styles/StyledComponents";
import { useTranslation } from "react-i18next";
import i18n from "../../i18n";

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

const langMap = {
  English: "en",
  Hindi: "hi",
  Assamese: "as",
  Bengali: "bn",
  Gujarati: "gu",
  Kannada: "kn",
  Malayalam: "ml",
  Marathi: "mr",
  Odia: "or",
  Punjabi: "pa",
  Tamil: "ta",
  Telugu: "te",
};

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  const { t, i18n } = useTranslation();
  const [anchorEl, setAnchorEl] = useState(null);
  const [selected, setSelected] = useState("English");
  const open = Boolean(anchorEl);

  const handleOpen = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleSelect = (lang) => {
    setSelected(lang);
    const langCode = langMap[lang];
    console.log("Selected Lang Code:", langCode); // Add this
    if (langCode) {
      i18n.changeLanguage(langCode);
    }
    handleClose();
  };

  useEffect(() => {
    const currentLang = Object.entries(langMap).find(
      ([_, code]) => code === i18n.language
    )?.[0];
    if (currentLang) setSelected(currentLang);
  }, [i18n.language]);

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
                {/* i18n-extract */}
                {t("Government of india")}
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
                {t("skip to main content")}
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

export default Navbar;
