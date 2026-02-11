import React, { useState } from "react";
import {
  Box,
  Button,
  Divider,
  Typography,
  TextField,
  IconButton,
  Container,
  Paper,
  InputAdornment,
  AppBar,
  Toolbar,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { styled } from "@mui/system";
import FacebookIcon from "@mui/icons-material/Facebook";
import GoogleIcon from "@mui/icons-material/Google";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import PasswordRoundedIcon from "@mui/icons-material/PasswordRounded";
import ShieldIcon from "@mui/icons-material/Shield";
import LockIcon from "@mui/icons-material/Lock";
import { useNavigate } from "react-router-dom";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Emblem from "../../assets/images/landing-page/emblem.png";

const ShieldWithLock = styled(Box)(({ theme }) => ({
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  marginLeft: theme.spacing(1),
  marginRight: theme.spacing(1),
}));

const LogoBar = styled(Toolbar)(({ theme }) => ({
  // No styles needed here as they're applied directly in the component
}));

const LockInsideShield = styled(LockIcon)({
  position: "absolute",
  fontSize: "14px",
  color: "#fff",
});

const GradientButton = styled(Button)({
  background: "linear-gradient(135deg, #f06d24, #d43a82)",
  color: "#fff",
  fontWeight: "bold",
  textTransform: "none",
  padding: "10px 20px",
  fontSize: "14px",
  borderRadius: 25,
  marginTop: "16px",
  "&:hover": {
    background: "linear-gradient(135deg, #e55b1d, #c13576)",
  },
});

const GradientText = styled(Typography)({
  fontFamily: '"Happy Monkey", sans-serif',
  fontWeight: "bold",
  fontSize: "18px",
  lineHeight: "1.5",
  background: "linear-gradient(90deg, #00f260, #0575e6, #ff3cac, #ff5e62)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  display: "inline",
});

const LoginCard = styled(Paper)(({ theme }) => ({
  maxWidth: 500,
  margin: "auto",
  padding: theme.spacing(4),
  borderRadius: 16,
  boxShadow: "0px 10px 40px rgba(0, 0, 0, 0.1)",
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(3),
    margin: theme.spacing(2),
    marginTop: theme.spacing(4),
  },
}));

const SocialIconsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  marginTop: theme.spacing(2),
  gap: theme.spacing(2),
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(1),
  },
}));

const SocialIcon = styled(IconButton)(({ theme, bgcolor, iconcolor }) => ({
  backgroundColor: bgcolor,
  color: iconcolor,
  borderRadius: "50%",
  padding: theme.spacing(1.5),
  boxShadow: `0 2px 8px rgba(0, 0, 0, 0.15)`,
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
  "&:hover": {
    transform: "scale(1.1)",
    boxShadow: `0 4px 12px rgba(0, 0, 0, 0.3)`,
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1),
  },
}));

const GovMainAppBar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();

  return (
    <AppBar
      position="sticky"
      sx={{
        background: "#fff",
        borderBottom: "1px solid #eee",
        zIndex: (theme) => theme.zIndex.drawer + 1,
        boxShadow: "0 2px 10px rgba(0, 0, 0, 0.2)",
      }}
    >
      <Container maxWidth="xl">
        <LogoBar
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: { xs: "column", sm: "row" },
            py: { xs: 1, sm: 2 },
            gap: { xs: 1, sm: 2 },
            textAlign: "center",
          }}
        >
          <Box
            display="flex"
            alignItems="center"
            flexWrap="wrap"
            justifyContent="center"
            gap={1}
          >
            <img
              src={Emblem}
              alt="India Emblem"
              height={isMobile ? "35" : "45"}
              style={{ display: "block" }}
            />
            <Divider
              orientation="vertical"
              flexItem
              sx={{
                mx: 1,
                display: { xs: "none", sm: "block" },
                borderColor: "#eee",
                borderRightWidth: 3,
              }}
            />

            <GradientText
              onClick={() => navigate("/")}
              sx={{
                fontSize: { xs: "22px", sm: "30px" },
                ml: { xs: 0, sm: 0.5 },
                cursor: "pointer",
                userSelect: "none",
              }}
            >
              e-Saadhya
            </GradientText>

            <Box
              display="flex"
              alignItems="center"
              ml={{ xs: 0, sm: 1 }}
              mt={{ xs: 0.5, sm: 0 }}
            >
              <ShieldWithLock sx={{ mr: 0.2 }}>
                <ShieldIcon
                  sx={{ fontSize: isMobile ? 24 : 28, color: "grey" }}
                />
                <LockInsideShield sx={{ fontSize: isMobile ? 12 : 14 }} />
              </ShieldWithLock>

              <Typography
                variant="h6"
                sx={{
                  fontFamily: "cursive",
                  fontWeight: 500,
                  color: "grey",
                  lineHeight: 1,
                  transform: "rotate(-5deg)",
                  transformOrigin: "left bottom",
                  fontSize: { xs: "16px", sm: "18px" },
                  ml: 0.5,
                }}
              >
                Auth
              </Typography>
            </Box>
          </Box>
        </LogoBar>
      </Container>
    </AppBar>
  );
};

const LoginFooter = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      mt={{ xs: 2, sm: 0 }}
      py={2}
      borderTop="1px solid #ddd"
      display="flex"
      justifyContent="center"
      alignItems="center"
      flexDirection={{ xs: "column", sm: "row" }}
      gap={1}
      textAlign={{ xs: "center", sm: "left" }}
      sx={{ backgroundColor: "#f9f9f9" }}
    >
      {/* Logos Section */}
      <Box display="flex" alignItems="center" gap={2}>
        <Box
          component="img"
          src="https://static.mygov.in/avatar/s3fs-public/mygovauth/nic_logo.png"
          alt="NIC Logo"
          sx={{ height: isMobile ? 30 : 35 }}
        />
        <Box
          component="img"
          src="/images/logos/CDAC_S.png"
          alt="CDAC Logo"
          sx={{ height: isMobile ? 35 : 40 }}
        />
      </Box>

      {/* Divider */}
      <Box
        height="60px"
        width="1px"
        bgcolor="#ccc"
        mx={2}
        display={{ xs: "none", sm: "block" }}
      />

      {/* Text Section */}
      <Box maxWidth={800} px={isMobile ? 2 : 0}>
        <Typography
          fontSize="12px"
          variant="body2"
          color="textSecondary"
          lineHeight={1.6}
        >
          © Content owned, updated and maintained by the{" "}
          <Box component="span" fontWeight="500" color="black">
            CDAC Bengaluru
          </Box>
          . This website belongs to{" "}
          <Box component="span" fontWeight="500" color="black">
            CDAC, Ministry of Electronics & Information Technology, Government
            of India
          </Box>
          .
          <br />
          Platform is designed, developed and hosted by{" "}
          <Box component="span" fontWeight="500" color="black">
            NIC
          </Box>
          .
        </Typography>
      </Box>
    </Box>
  );
};

const TopBar = () => <GovMainAppBar />;

const LoginContent = ({ showPassword, togglePasswordVisibility }) => {
  const navigate = useNavigate();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  const handleRegisterClick = () => {
    navigate("/register");
  };

  return (
    <Container maxWidth="md" sx={{ py: { xs: 2, sm: 4 } }}>
      <LoginCard elevation={isMobile ? 2 : 6}>
        {/* Title */}
        <Typography
          textAlign="center"
          variant={isMobile ? "h5" : "h4"}
          fontWeight="bold"
          gutterBottom
          sx={{
            background: "linear-gradient(135deg, #f06d24, #d43a82)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: 1,
            mb: 3,
          }}
        >
          Sign In
        </Typography>

        <form autoComplete="off">
          <TextField
            fullWidth
            placeholder="E-mail/Mobile"
            variant="outlined"
            margin="normal"
            autoComplete="off"
            name="email_phone"
            id="email_mobile_field"
            size={isMobile ? "small" : "medium"}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "25px",
                paddingLeft: "6px",
              },
              "& .MuiInputAdornment-root": {
                paddingRight: "8px",
                paddingLeft: "10px",
                borderRight: "1px solid #ccc",
                height: "100%",
                display: "flex",
                alignItems: "center",
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MailOutlineRoundedIcon
                    color="action"
                    fontSize={isMobile ? "small" : "medium"}
                  />
                </InputAdornment>
              ),
            }}
          />

          <GradientButton fullWidth size={isMobile ? "medium" : "large"}>
            Log In with OTP
          </GradientButton>

          <Divider sx={{ my: isMobile ? 2 : 3 }}>or</Divider>

          <TextField
            fullWidth
            placeholder="E-mail/Mobile"
            variant="outlined"
            margin="normal"
            autoComplete="off"
            name="email_phone"
            id="email_mobile_field_2"
            size={isMobile ? "small" : "medium"}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "25px",
                paddingLeft: "6px",
              },
              "& .MuiInputAdornment-root": {
                paddingRight: "8px",
                paddingLeft: "10px",
                borderRight: "1px solid #ccc",
                height: "100%",
                display: "flex",
                alignItems: "center",
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MailOutlineRoundedIcon
                    color="action"
                    fontSize={isMobile ? "small" : "medium"}
                  />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            placeholder="Password"
            variant="outlined"
            type={showPassword ? "text" : "password"}
            autoComplete="off"
            name="pass"
            margin="normal"
            size={isMobile ? "small" : "medium"}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "25px",
                paddingLeft: "6px",
              },
              "& .MuiInputAdornment-positionStart": {
                paddingRight: "8px",
                paddingLeft: "10px",
                borderRight: "1px solid #ccc",
                height: "100%",
                display: "flex",
                alignItems: "center",
              },
              "& .MuiInputAdornment-positionEnd": {
                paddingRight: "4px",
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PasswordRoundedIcon
                    color="action"
                    fontSize={isMobile ? "small" : "medium"}
                  />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={togglePasswordVisibility}
                    edge="end"
                    size={isMobile ? "small" : "medium"}
                  >
                    {showPassword ? (
                      <Visibility fontSize={isMobile ? "small" : "medium"} />
                    ) : (
                      <VisibilityOff fontSize={isMobile ? "small" : "medium"} />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Box textAlign="right" mt={1} mb={2}>
            <Typography
              component="span"
              fontWeight="bold"
              fontSize={isMobile ? "12px" : "14px"}
              color="text.secondary"
              sx={{ cursor: "pointer", textDecoration: "underline" }}
              onClick={() => navigate("/forgot-password")}
            >
              Forgot your password?
            </Typography>
          </Box>

          <GradientButton
            fullWidth
            size={isMobile ? "medium" : "large"}
            onClick={() => navigate("/dashboard")}
          >
            Log In With Password
          </GradientButton>
        </form>

        <Box my={isMobile ? 2 : 3}>
          <SocialIconsContainer>
            <SocialIcon
              bgcolor="#f0f2f5"
              iconcolor="#4267B2"
              size={isMobile ? "small" : "medium"}
            >
              <FacebookIcon fontSize={isMobile ? "small" : "medium"} />
            </SocialIcon>

            <SocialIcon
              bgcolor="#fbe9e7"
              iconcolor="#DB4437"
              size={isMobile ? "small" : "medium"}
            >
              <GoogleIcon fontSize={isMobile ? "small" : "medium"} />
            </SocialIcon>

            <SocialIcon
              bgcolor="#e8f0fe"
              iconcolor="#0A66C2"
              size={isMobile ? "small" : "medium"}
            >
              <LinkedInIcon fontSize={isMobile ? "small" : "medium"} />
            </SocialIcon>

            <SocialIcon
              bgcolor="#e5f6fd"
              iconcolor="#1DA1F2"
              size={isMobile ? "small" : "medium"}
            >
              <TwitterIcon fontSize={isMobile ? "small" : "medium"} />
            </SocialIcon>
          </SocialIconsContainer>
        </Box>

        <Box mt={2} textAlign="center">
          <Typography variant="body2" fontSize={isMobile ? "12px" : "14px"}>
            Not registered with{" "}
            <GradientText
              component="span"
              sx={{ ml: 0.5, fontSize: isMobile ? "14px" : "16px" }}
            >
              e-Saadhya
            </GradientText>{" "}
            ?{" "}
            <Typography
              component="span"
              fontWeight="bold"
              color="text.secondary"
              fontSize={isMobile ? "12px" : "14px"}
              sx={{ cursor: "pointer", textDecoration: "underline" }}
              onClick={handleRegisterClick}
            >
              Register Now
            </Typography>
          </Typography>
        </Box>
      </LoginCard>
    </Container>
  );
};

const LoginPage = () => {
  const theme = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  return (
    <Box
      display="flex"
      flexDirection="column"
      minHeight="100vh"
      sx={{ backgroundColor: "#fafafa" }}
    >
      {/* Topbar */}
      <TopBar />

      {/* Main Content */}
      <Box flexGrow={1} display="flex" alignItems="center">
        <LoginContent
          showPassword={showPassword}
          togglePasswordVisibility={togglePasswordVisibility}
        />
      </Box>

      {/* Footer */}
      <LoginFooter />
    </Box>
  );
};

export default LoginPage;
