import { Box, Typography, Divider, Button } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';

export const ContactDetailsHeader = ({ showChangeButton, onChangeClick }) => (
    <Box
        sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 1,
        }}
    >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexGrow: 1 }}>
            <Typography
                variant="subtitle2"
                sx={{
                    fontWeight: 600,
                    fontSize: 13,
                    textTransform: "uppercase",
                    letterSpacing: 1,
                    color: "#64748B",
                    whiteSpace: "nowrap",
                }}
            >
                Contact Details
            </Typography>
            <Divider
                sx={{
                    flexGrow: 1,
                    borderBottomWidth: 1,
                    borderColor: "#E2E8F0",
                    opacity: 1,
                }}
            />
        </Box>

        {showChangeButton && (
            <Button
                variant="text"
                size="small"
                onClick={onChangeClick}
                startIcon={<EditIcon sx={{ fontSize: 16, color: "#64748B" }} />}
                sx={{
                    ml: 1,
                    textTransform: "none",
                    fontWeight: 500,
                    fontSize: "0.85rem",
                    color: "#64748B",
                    "&:hover": {
                        textDecoration: "underline",
                        backgroundColor: "transparent",
                    },
                }}
            >
                Change Contact Details
            </Button>
        )}
    </Box>
);
