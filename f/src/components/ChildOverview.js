import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Avatar,
  Chip,
  Box,
  Grid,
  IconButton,
  Button,
  CardActions,
  // styled,
  useTheme,
  Backdrop,
} from "@mui/material";
import {
  Person,
  Email,
  DateRange,
  Tag,
  PersonOutline,
  VerifiedUser,
  Edit,
} from "@mui/icons-material";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import { format } from "date-fns";
import { useCallback } from "react";
import Cropper from "react-easy-crop";
import {
  Slider,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { Close as CloseIcon, CropFree as CropIcon } from "@mui/icons-material";
import SaveIcon from "@mui/icons-material/Save";
import ZoomInIcon from "@mui/icons-material/ZoomIn";

import PropTypes from "prop-types";
import { styled } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Check from "@mui/icons-material/Check";
import SettingsIcon from "@mui/icons-material/Settings";
import GroupAddIcon from "@mui/icons-material/GroupAdd";
import VideoLabelIcon from "@mui/icons-material/VideoLabel";
import SchoolIcon from "@mui/icons-material/School";
import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";
import { Tooltip } from "@mui/material";
import { useUser } from "../contexts/UserContext";
import {
  Person as PersonIcon,
  Man as ManIcon,
  Woman as WomanIcon,
  Clear as ClearIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

// Styled components for modern look
const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    borderRadius: 16,
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
  },
}));

const GradientDialogTitle = styled(DialogTitle)(({ theme }) => ({
  background:
    "linear-gradient(135deg, rgba(240, 109, 36, 0.9), rgba(212, 58, 130, 0.9))",
  color: "white",
  padding: "20px 24px",
  position: "relative",
}));

const StyledDialogContent = styled(DialogContent)(({ theme }) => ({
  padding: "24px",
  position: "relative",
  minHeight: 400,
  display: "flex",
  flexDirection: "column",
  gap: 2,
}));

const CropperContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  height: 300,
  borderRadius: 12,
  overflow: "hidden",
  border: "2px solid rgba(240, 109, 36, 0.2)",
  background: "#f8f9fa",
}));

const SliderContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: 2,
  padding: "16px 0",
  background: "rgba(248, 249, 250, 0.5)",
  borderRadius: 12,
  paddingX: 2,
}));

const StyledSlider = styled(Slider)(({ theme }) => ({
  "& .MuiSlider-thumb": {
    background:
      "linear-gradient(135deg, rgba(240, 109, 36, 1), rgba(212, 58, 130, 1))",
    border: "3px solid white",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
    "&:hover": {
      boxShadow: "0 6px 16px rgba(0, 0, 0, 0.2)",
    },
  },
  "& .MuiSlider-track": {
    background:
      "linear-gradient(135deg, rgba(240, 109, 36, 0.8), rgba(212, 58, 130, 0.8))",
    border: "none",
    height: 6,
  },
  "& .MuiSlider-rail": {
    background: "rgba(0, 0, 0, 0.1)",
    height: 6,
  },
}));

const ActionButton = styled(Button)(({ theme }) => ({
  borderRadius: 12,
  textTransform: "none",
  fontWeight: 600,
  padding: "12px 24px",
  boxShadow: "none",
  "&.primary": {
    background:
      "linear-gradient(135deg, rgba(240, 109, 36, 0.9), rgba(212, 58, 130, 0.9))",
    color: "white",
    "&:hover": {
      background:
        "linear-gradient(135deg, rgba(240, 109, 36, 1), rgba(212, 58, 130, 1))",
      boxShadow: "0 4px 12px rgba(240, 109, 36, 0.3)",
    },
  },
  "&.secondary": {
    color: "#666",
    border: "1px solid rgba(0, 0, 0, 0.1)",
    "&:hover": {
      background: "rgba(0, 0, 0, 0.04)",
    },
  },
}));

const CloseButton = styled(IconButton)(({ theme }) => ({
  color: "white",
  padding: 6,
}));

// Styled backdrop component to prevent blur issues
const StyledBackdrop = styled(Backdrop)(({ theme }) => ({
  background: "rgba(0, 0, 0, 0.7)",
  backdropFilter: "blur(4px)",
  zIndex: theme.zIndex.modal - 1,
}));

const cardHeaderStyle = {
  background:
    "linear-gradient(135deg, rgba(240, 109, 36, 0.9), rgba(212, 58, 130, 0.9))",
  color: "white",
  padding: "24px 24px",
  backdropFilter: "blur(6px)",
  borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
  borderTopLeftRadius: "12px",
  borderTopRightRadius: "12px",
};

const avatarStyle = {
  width: 120,
  height: 120,
  border: "4px solid rgba(255, 255, 255, 0.2)",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
  fontSize: "40px",
  fontWeight: "bold",
};

const chipStyle = {
  backgroundColor: "rgba(255, 255, 255, 0.15)",
  color: "white",
  border: "1px solid rgba(255, 255, 255, 0.25)",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.25)",
  },
};

const infoItemStyle = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  padding: "8px",
  borderRadius: "4px",
  transition: "background-color 0.2s",
  "&:hover": {
    backgroundColor: "rgba(0, 0, 0, 0.02)",
  },
};

const iconContainerStyle = (color) => ({
  backgroundColor: color,
  padding: "6px",
  borderRadius: "6px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const initialChildData = {
  id: 0,
  regNumber: "REG2023000",
  name: "Ayush Shrivastava",
  email: "ayush.s@example.in",
  username: "ayushs",
  gender: "Male",
  dob: "20/10/1996",
  avatar: "/api/placeholder/40/40",
  initial: "A",
};

// Utility function for cropping circular images
export const getCroppedImg = (imageSrc, crop) => {
  return new Promise((resolve) => {
    const image = new Image();
    image.src = imageSrc;
    image.onload = () => {
      const canvas = document.createElement("canvas");
      const size = Math.min(crop.width, crop.height);
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");

      // Create circular clipping path
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, 2 * Math.PI);
      ctx.clip();

      // Draw the cropped image
      ctx.drawImage(
        image,
        crop.x,
        crop.y,
        crop.width,
        crop.height,
        0,
        0,
        size,
        size
      );

      canvas.toBlob(
        (blob) => {
          const fileUrl = URL.createObjectURL(blob);
          resolve(fileUrl);
        },
        "image/png",
        0.95
      ); // Use PNG to preserve transparency
    };
  });
};

function AvatarCropperDialog({ open, onClose, imageSrc, onSave }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  // Reset state only when dialog opens (not when it closes)
  React.useEffect(() => {
    if (open && imageSrc) {
      setCrop({ x: 0, y: 0 });
      setZoom(1);
      setCroppedAreaPixels(null);
    }
  }, [open, imageSrc]);

  const onCropComplete = useCallback((_, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleClose = () => {
    // Don't reset state here - let useEffect handle it on next open
    onClose();
  };

  const handleSave = async () => {
    try {
      if (!croppedAreaPixels) return;
      const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels);
      onSave(croppedImage);
      onClose(); // Use original onClose directly
    } catch (error) {
      console.error("Error cropping image:", error);
    }
  };

  return (
    <StyledDialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      BackdropComponent={StyledBackdrop}
    >
      <GradientDialogTitle>
        <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
          <CropIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1 }}>
            Adjust Your Avatar
          </Typography>
          <CloseButton onClick={handleClose}>
            <CloseIcon sx={{ fontSize: 22 }} />
          </CloseButton>
        </Box>
      </GradientDialogTitle>

      <StyledDialogContent>
        <CropperContainer>
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={1}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
            cropShape="round"
            showGrid={false}
            style={{
              containerStyle: {
                width: "100%",
                height: "100%",
                position: "relative",
              },
            }}
          />
        </CropperContainer>

        <SliderContainer>
          <ZoomInIcon sx={{ color: "#666", mr: 1 }} />
          <Typography
            variant="body2"
            sx={{ color: "#666", minWidth: "fit-content" }}
          >
            Zoom
          </Typography>
          <StyledSlider
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={(event, newValue) => setZoom(newValue)}
            sx={{ flex: 1, mx: 2 }}
          />
          <Typography
            variant="caption"
            sx={{ color: "#666", minWidth: "2rem" }}
          >
            {zoom.toFixed(1)}x
          </Typography>
        </SliderContainer>
      </StyledDialogContent>

      <DialogActions
        sx={{
          px: { xs: 2, sm: 3 },
          pb: { xs: 3, sm: 4 },
          pt: 2,
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            width: "100%",
            justifyContent: "center",
          }}
        >
          <ActionButton
            className="secondary"
            onClick={handleClose}
            variant="outlined"
            fullWidth={true}
            sx={{ maxWidth: { sm: 160 } }}
          >
            Cancel
          </ActionButton>
          <ActionButton
            className="primary"
            onClick={handleSave}
            variant="contained"
            startIcon={<SaveIcon />}
            disabled={!croppedAreaPixels}
            fullWidth={true}
            sx={{ maxWidth: { sm: 180 } }}
          >
            Save Avatar
          </ActionButton>
        </Box>
      </DialogActions>
    </StyledDialog>
  );
}

const ProfileCard = ({ selectedUser, clearSelectedUser }) => {
  const [childData, setChildData] = useState(initialChildData);
  const [cropperOpen, setCropperOpen] = useState(false);
  const [imageSrc, setImageSrc] = useState(null);

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result);
      setCropperOpen(true);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveCroppedImage = (croppedUrl) => {
    setChildData((prev) => ({ ...prev, avatar: croppedUrl }));
    setCropperOpen(false);
  };

  const handleEditProfile = () => {
    // Open profile editor
  };

  const handleSwitchChild = () => {
    // Trigger child switch logic
    clearSelectedUser();
  };

  return (
    <>
      <Box sx={{ width: "100%", paddingY: 0 }}>
        <Card
          sx={{
            maxWidth: { xs: "100%", md: "100%" },
            overflow: "hidden",
            border: 0,
            borderRadius: 4,
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
            backgroundColor: "#ffffff",
            position: "relative",
          }}
        >
          <CardHeader
            sx={cardHeaderStyle}
            title={
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 2,
                  pb: 2,
                }}
              >
                <Box sx={{ position: "relative", width: 100, height: 100 }}>
                  {/* Avatar Label triggers the file input */}
                  <label htmlFor="avatar-upload">
                    <Avatar
                      // src={childData.avatar}
                      src={selectedUser.avatar}
                      sx={{
                        ...avatarStyle,
                        width: 100,
                        height: 100,
                        cursor: "pointer",
                      }}
                    >
                      {/* {childData.initial} */}
                      {selectedUser.fullname.charAt(0).toUpperCase()}
                    </Avatar>
                  </label>

                  {/* Hidden File Input */}
                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleAvatarChange}
                  />

                  {/* Edit Icon Overlay */}
                  <IconButton
                    size="small"
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      right: 0,
                      backgroundColor: "#fff",
                      boxShadow: 2,
                      "&:hover": { backgroundColor: "#eee" },
                    }}
                    component="label"
                    htmlFor="avatar-upload"
                  >
                    <Edit fontSize="small" />
                  </IconButton>
                </Box>

                <Box sx={{ width: "100%" }}>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: "bold", color: "white", mb: 1 }}
                  >
                    {/* {childData.name} */}
                    {selectedUser.fullname}
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      gap: 1,
                      flexWrap: "wrap",
                    }}
                  >
                    {/* <Chip label={`@${childData.username}`} sx={chipStyle} size="small" />
                                        <Chip label={childData.gender} sx={chipStyle} size="small" /> */}
                    <Chip
                      label={`@${selectedUser.username}`}
                      sx={chipStyle}
                      size="small"
                    />
                    <Chip
                      label={selectedUser.gender}
                      sx={chipStyle}
                      size="small"
                    />
                  </Box>
                </Box>
              </Box>
            }
          />
          <AvatarCropperDialog
            open={cropperOpen}
            imageSrc={imageSrc}
            onClose={() => setCropperOpen(false)}
            onSave={handleSaveCroppedImage}
          />
          <CardContent sx={{ px: 2, py: 2 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              <Box
                sx={{
                  mt: 2,
                  backgroundColor: "#fff",
                  borderRadius: 4,
                  border: "1px solid #e2e8f0",
                  p: { xs: 2, sm: 3 },
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                  width: "100%",
                  maxWidth: "100%",
                  overflow: "hidden",
                }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: "#334155",
                    borderBottom: "1px solid #e2e8f0",
                    pb: 1,
                  }}
                >
                  Profile Information
                </Typography>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "1fr 1fr",
                      md: "1fr 1fr",
                      // lg: '1fr 1fr 1fr',
                    },
                    gap: 1.5,
                    width: "100%",
                  }}
                >
                  {[
                    {
                      label: "Full Name",
                      value: selectedUser.fullname,
                      icon: <Person sx={{ fontSize: 18, color: "#1976d2" }} />,
                    },
                    {
                      label: "Email Address",
                      value: selectedUser.email,
                      icon: <Email sx={{ fontSize: 18, color: "#2e7d32" }} />,
                    },
                    {
                      label: "Date of Birth",
                      value: format(selectedUser.dateOfBirth, "dd/MM/yyyy"),
                      icon: (
                        <DateRange sx={{ fontSize: 18, color: "#7b1fa2" }} />
                      ),
                    },
                    {
                      label: "Username",
                      value: `@${selectedUser.username}`,
                      icon: (
                        <PersonOutline
                          sx={{ fontSize: 18, color: "#00695c" }}
                        />
                      ),
                    },
                    {
                      label: "Registration No.",
                      value: selectedUser.registrationNo,
                      icon: <Tag sx={{ fontSize: 18, color: "#f57c00" }} />,
                    },
                    {
                      label: "Child ID",
                      value: `#${childData.id.toString().padStart(6, "0")}`,
                      icon: (
                        <VerifiedUser sx={{ fontSize: 18, color: "#c2185b" }} />
                      ),
                    },
                  ].map((item, i) => (
                    <Box
                      key={i}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        px: 1.2,
                        py: 0.9,
                        borderRadius: 2,
                        border: "1px solid #e2e8f0",
                        backgroundColor: "#f8fafc",
                        transition: "0.2s ease",
                        overflow: "hidden",
                        "&:hover": {
                          backgroundColor: "#f1f5f9",
                          boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          minWidth: 32,
                          minHeight: 32,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: "#e0e7ff",
                          borderRadius: 2,
                          flexShrink: 0,
                        }}
                      >
                        {item.icon}
                      </Box>

                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography
                          variant="caption"
                          sx={{
                            color: "#64748b",
                            fontSize: "0.725rem",
                            letterSpacing: 0.2,
                            fontWeight: 500,
                            lineHeight: 1.3,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {item.label}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 600,
                            color: "#334155",
                            fontSize: "0.8rem",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {item.value}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>

              <CardActions
                sx={{
                  mt: 2,
                  display: "flex",
                  flexDirection: {
                    xs: "column", // Mobile: stack vertically
                    sm: "row", // Tablet and up: row layout
                  },
                  justifyContent: {
                    xs: "stretch",
                    sm: "space-between",
                  },
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 1.5,
                  px: {
                    xs: 2,
                    sm: 3,
                  },
                  pb: 2,
                  pt: 1,
                  background: "rgba(255, 255, 255, 0.04)",
                  borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(6px)",
                  borderBottomLeftRadius: "12px",
                  borderBottomRightRadius: "12px",
                }}
              >
                <Button
                  variant="contained"
                  onClick={handleEditProfile}
                  fullWidth
                  sx={{
                    flex: {
                      xs: "unset",
                      sm: 1,
                    },
                    width: {
                      xs: "100%",
                      sm: "auto",
                    },
                    minWidth: {
                      xs: "auto",
                      sm: 140,
                    },
                    background:
                      "linear-gradient(135deg, rgba(240, 109, 36, 0.9), rgba(212, 58, 130, 0.9))",
                    color: "#fff",
                    fontWeight: 600,
                    borderRadius: 2,
                    textTransform: "none",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
                    transition: "0.3s ease",
                    "&:hover": {
                      background:
                        "linear-gradient(135deg, rgba(240, 109, 36, 1), rgba(212, 58, 130, 1))",
                      boxShadow: "0 6px 16px rgba(0, 0, 0, 0.25)",
                    },
                  }}
                >
                  Edit Profile
                </Button>

                <Button
                  variant="outlined"
                  onClick={handleSwitchChild}
                  fullWidth
                  sx={{
                    flex: {
                      xs: "unset",
                      sm: 1,
                    },
                    width: {
                      xs: "100%",
                      sm: "auto",
                    },
                    minWidth: {
                      xs: "auto",
                      sm: 140,
                    },
                    fontWeight: 600,
                    borderRadius: 2,
                    textTransform: "none",
                    transition: "all 0.3s ease",
                    color: "#424242",
                    borderColor: "#9e9e9e",
                    backgroundColor: "rgba(66, 66, 66, 0.05)",
                    "&:hover": {
                      backgroundColor: "#424242",
                      color: "#fff",
                      borderColor: "#424242",
                    },
                  }}
                >
                  Switch Child
                </Button>
              </CardActions>

              {/* Status Section */}
              <Box sx={{ pt: 2, borderTop: "1px solid #e5e7eb", mt: 0 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    px: 1,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        backgroundColor: "#10b981",
                        borderRadius: "50%",
                        animation: "pulse 2s infinite ease-in-out",
                      }}
                    />
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 500,
                        color: "#10b981",
                        fontSize: "0.85rem",
                      }}
                    >
                      Profile Active
                    </Typography>
                  </Box>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "#94a3b8",
                      fontSize: "0.8rem",
                      fontStyle: "italic",
                    }}
                  >
                    Updated: Today, 2:30 PM
                  </Typography>
                </Box>

                <style>
                  {`
      @keyframes pulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.5; transform: scale(1.2); }
      }
    `}
                </style>
              </Box>
            </Box>
          </CardContent>
        </Card>

        <style>
          {`
          @keyframes pulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.5;
            }
          }
        `}
        </style>
      </Box>
    </>
  );
};

// Styled connector
const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: { top: 22 },
  [`&.${stepConnectorClasses.active} .${stepConnectorClasses.line}`]: {
    backgroundImage:
      "linear-gradient(95deg, rgb(242,113,33), rgb(233,64,87), rgb(138,35,135))",
  },
  [`&.${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]: {
    backgroundImage:
      "linear-gradient(95deg, rgb(242,113,33), rgb(233,64,87), rgb(138,35,135))",
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 3,
    border: 0,
    backgroundColor: "#eaeaf0",
    borderRadius: 1,
    ...theme.applyStyles?.("dark", {
      backgroundColor: theme.palette.grey[800],
    }),
  },
}));

// Styled icon root
const ColorlibStepIconRoot = styled("div")(({ theme }) => ({
  backgroundColor: "#ccc",
  zIndex: 1,
  color: "#fff",
  width: 50,
  height: 50,
  display: "flex",
  borderRadius: "50%",
  justifyContent: "center",
  alignItems: "center",
  ...theme.applyStyles?.("dark", {
    backgroundColor: theme.palette.grey[700],
  }),
}));

// Custom icon logic
function ColorlibStepIcon(props) {
  const { active, completed, className, icon } = props;

  const icons = {
    1: <SettingsIcon />,
    2: <GroupAddIcon />,
    3: <VideoLabelIcon />,
    4: <SchoolIcon />,
  };

  return (
    <ColorlibStepIconRoot
      className={className}
      style={{
        backgroundImage:
          completed || active
            ? "linear-gradient(136deg, rgb(242,113,33), rgb(233,64,87), rgb(138,35,135))"
            : undefined,
        boxShadow: active ? "0 4px 10px 0 rgba(0,0,0,.25)" : undefined,
      }}
    >
      {icons[String(icon)]}
    </ColorlibStepIconRoot>
  );
}

ColorlibStepIcon.propTypes = {
  active: PropTypes.bool,
  completed: PropTypes.bool,
  className: PropTypes.string,
  icon: PropTypes.node,
};

const steps = ["Child Profiling", "Diagnosis", "Assessments", "IEP"];

const ChildProgressCard = () => {
  const activeStep = 2; // Changed to 1 to match the image (1 of 5 completed)
  const totalSteps = steps.length;
  const completedSteps = activeStep + 1;
  const progressPercentage = Math.round((completedSteps / totalSteps) * 100);

  const handleStepClick = (label) => {
    console.log("Step clicked:", label);
  };

  return (
    <Box sx={{ width: "100%", padding: 0 }}>
      <Card
        sx={{
          maxWidth: { xs: "100%", md: "100%" },
          overflow: "hidden",
          border: 0,
          borderRadius: 3,
          boxShadow: "0 2px 12px rgba(0, 0, 0, 0.08)",
          backgroundColor: "#ffffff",
          position: "relative",
        }}
      >
        {/* Clean Header Section */}
        <Box sx={{ padding: { xs: 2.5, md: 2 }, paddingBottom: 0 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography
              variant="h6"
              fontWeight={700}
              fontSize={{ xs: "1rem", sm: "1rem" }}
              color="#344767"
              letterSpacing="0.3px"
            >
              Child Progress
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "#666666",
                fontSize: "0.875rem",
                fontWeight: 500,
              }}
            >
              {completedSteps} of {totalSteps} completed
            </Typography>
          </Box>

          {/* Progress Steps */}
          <Stack sx={{ width: "100%" }} spacing={3}>
            <Stepper
              alternativeLabel
              activeStep={activeStep}
              connector={<ColorlibConnector />}
            >
              {steps.map((label, index) => {
                const isCompleted = index < activeStep;
                const showTooltip = index > activeStep;

                const labelContent = (
                  <StepLabel
                    StepIconComponent={ColorlibStepIcon}
                    onClick={() => handleStepClick(label)}
                    sx={{
                      cursor: "pointer",
                      "& .MuiStepLabel-label": {
                        mt: 0.2, // reduce from 1 to 0.5 or even 0
                      },
                      "& .MuiStepLabel-iconContainer": {
                        mb: 0.2, // reduce from 0.5 to 0.2 or 0
                      },
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 500,
                        color:
                          isCompleted || index === activeStep
                            ? "#333333"
                            : "#999999",
                        fontSize: "0.8rem",
                        textAlign: "center",
                        transition: "color 0.3s ease",
                      }}
                    >
                      {label}
                    </Typography>
                  </StepLabel>
                );
                return (
                  <Step key={label}>
                    {showTooltip ? (
                      <Tooltip
                        title={`${label} is not done yet`}
                        arrow
                        componentsProps={{
                          tooltip: {
                            sx: {
                              backgroundColor: "#333",
                              color: "#fff",
                              fontSize: "0.7rem",
                              borderRadius: "8px",
                              boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.2)",
                              px: 1.5,
                              py: 0.5,
                            },
                          },
                          arrow: {
                            sx: {
                              color: "#333",
                            },
                          },
                        }}
                      >
                        <div>{labelContent}</div>
                      </Tooltip>
                    ) : (
                      labelContent
                    )}
                  </Step>
                );
              })}
            </Stepper>
          </Stack>

          {/* Progress Bar Section */}
          <Box sx={{ mt: 1 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1,
              }}
            >
              <Typography variant="body2" sx={{ color: "#64748b", mt: 0.5 }}>
                Progress
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "#666666",
                  fontWeight: 500,
                  fontSize: "0.875rem",
                }}
              >
                {progressPercentage}%
              </Typography>
            </Box>

            {/* Progress Bar */}
            <Box
              sx={{
                width: "100%",
                height: 8,
                backgroundColor: "#f0f0f0",
                borderRadius: 4,
                overflow: "hidden",
                position: "relative",
              }}
            >
              <Box
                sx={{
                  width: `${progressPercentage}%`,
                  height: "100%",
                  background:
                    "linear-gradient(136deg, rgb(242,113,33), rgb(233,64,87), rgb(138,35,135))",
                  borderRadius: 4,
                  transition: "width 0.8s ease-in-out",
                  position: "relative",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background:
                      "linear-gradient(90deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 100%)",
                    borderRadius: 4,
                  },
                }}
              />
            </Box>
          </Box>
        </Box>
      </Card>
    </Box>
  );
};

const ChildRecordCard = () => {
  return (
    <Box sx={{ width: "100%", padding: 0 }}>
      <Card
        sx={{
          maxWidth: { xs: "100%", md: "100%" },
          overflow: "hidden",
          border: 0,
          borderRadius: 4,
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
          backgroundColor: "#ffffff",
          position: "relative",
          maxHeight: 492,
          // minHeight: 492,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <CardHeader
          title={
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 1,
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight={700}
                  fontSize={{ xs: "1rem", sm: "1.2rem" }}
                  color="#344767"
                  letterSpacing="0.3px"
                >
                  Child Progress
                </Typography>
              </Box>
            </Box>
          }
          subheader={
            <Typography variant="body2" sx={{ color: "#64748b", mt: 0.5 }}>
              Child Assessment Records and Progress
            </Typography>
          }
          sx={{
            padding: { xs: "12px", sm: "16px", md: "20px 24px" },
            borderBottom: "1px solid #f1f5f9",
            flexDirection: "row", // Keep it horizontal across all screen sizes
            alignItems: "center", // Ensure items align left
            ".MuiCardHeader-action": {
              marginTop: 0,
              marginRight: 0,
              alignSelf: "center",
              width: "auto",
            },
            ".MuiCardHeader-content": {
              mb: 0,
            },
          }}
        />

        {/* Scrollable Content */}
        <Box
          sx={{
            flexGrow: 1,
            overflowY: "auto",
            px: 2,
            py: 2,
            scrollbarWidth: "thin",
            "&::-webkit-scrollbar": {
              width: "6px",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#cfd8dc",
              borderRadius: "10px",
            },
            "&::-webkit-scrollbar-track": {
              backgroundColor: "transparent",
            },
          }}
        >
          {/* Insert scrollable content here */}
          <Typography variant="body2" color="text.secondary" paragraph>
            {/* Placeholder content */}
          </Typography>
        </Box>
      </Card>
    </Box>
  );
};

const ChildOverview = () => {
  const [activeStep, setActiveStep] = useState(-1);
  const { selectedUser, clearSelectedUser } = useUser();

  const navigate = useNavigate();

  if (!selectedUser) {
    return (
      <Card
        sx={{
          maxWidth: 480,
          mx: "auto",
          mt: 4,
          px: { xs: 2, sm: 3 },
          py: { xs: 3, sm: 4 },
          textAlign: "center",
          borderRadius: 4,
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
          border: "1px solid #e2e8f0",
          backgroundColor: "#fff",
        }}
      >
        <Box
          sx={{
            width: 72,
            height: 72,
            mx: "auto",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #f06d24, #d43a82)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2.5,
          }}
        >
          <PersonIcon sx={{ fontSize: 36, color: "#fff" }} />
        </Box>

        <Typography
          variant="h6"
          sx={{
            fontSize: "1.1rem",
            fontWeight: 600,
            background: "linear-gradient(135deg, #f06d24, #d43a82)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            mb: 0.5,
          }}
        >
          No Student Selected
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "#64748b",
            fontSize: "0.875rem",
            mb: 3,
          }}
        >
          Select a student to view their profile and progress.
        </Typography>

        <Button
          onClick={() => navigate("/dashboard/table")}
          variant="contained"
          sx={{
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.9rem",
            px: 3,
            py: 1.15,
            color: "#ffffff",
            borderRadius: "12px",
            background: "linear-gradient(135deg, #f06d24, #d43a82)",
            boxShadow: "0 3px 8px rgba(0, 0, 0, 0.1)",
            transition: "all 0.3s ease",
            "&:hover": {
              background: "linear-gradient(135deg, #e65a10, #c42b72)",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            },
          }}
        >
          Go to Student Table
        </Button>
      </Card>
    );
  }

  return (
    <>
      <Grid container spacing={2}>
        {/* Left side: ProfileCard */}
        <Grid size={{ xs: 12, md: 4 }} order={{ xs: 1, md: 1 }}>
          <ProfileCard
            selectedUser={selectedUser}
            clearSelectedUser={clearSelectedUser}
          />
        </Grid>

        {/* Right side: ChildRecordCard and ChildProgressCard stacked vertically */}
        <Grid size={{ xs: 12, md: 8 }} order={{ xs: 2, md: 2 }}>
          <Grid container direction="column" spacing={2}>
            <Grid size={{ xs: 12, md: 12 }}>
              <ChildProgressCard activeStep={activeStep} />
            </Grid>
            <Grid size={{ xs: 12, md: 12 }}>
              <ChildRecordCard />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default ChildOverview;
