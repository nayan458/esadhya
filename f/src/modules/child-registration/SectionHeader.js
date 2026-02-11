import { Box, Typography, Divider } from "@mui/material";

export const SectionHeader = ({ title }) => (
    <Box
        sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            mb: 0,
        }}
    >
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
            {title}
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
);
