import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import {
    Avatar,
    Box,
    Card,
    CardContent,
    CardHeader,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Fab,
    IconButton,
    InputAdornment,
    Menu,
    MenuItem,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Tooltip,
    Typography,
    useMediaQuery,
    useTheme,
    Button,
    Zoom,
    Grid,
    Badge,
    Snackbar,
    Alert,
    LinearProgress,
    CircularProgress,
    FormControl,
    InputLabel,
    Select,
} from "@mui/material";
import { format } from "date-fns";

// Icons
import SearchIcon from "@mui/icons-material/Search";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import FilterListIcon from "@mui/icons-material/FilterList";
import CloseIcon from "@mui/icons-material/Close";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import PendingIcon from "@mui/icons-material/Pending";
import SchoolIcon from "@mui/icons-material/School";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import BusinessIcon from "@mui/icons-material/Business";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import RefreshIcon from "@mui/icons-material/Refresh";
import { styled } from "@mui/system";

import PendingActionsIcon from "@mui/icons-material/PendingActions";
import AssessmentIcon from "@mui/icons-material/Assessment";
import axiosInstance from "../services/axiosInterceptor";

// Styled components matching your theme
const GradientButton = styled(Button)(() => ({
    background: "linear-gradient(135deg, #f06d24, #d43a82)",
    color: "#fff",
    fontWeight: "bold",
    textTransform: "none",
    padding: "10px 20px",
    fontSize: "14px",
    borderRadius: 25,
    "&:not(.Mui-disabled):hover": {
        background: "linear-gradient(135deg, #e55b1d, #c13576)",
        cursor: "pointer",
    },
    "&.Mui-disabled": {
        background: "#cccccc",
        color: "#666666",
        cursor: "not-allowed",
        pointerEvents: "auto",
    },
}));

const StatusChip = styled(Chip)(({ status }) => ({
    fontSize: "12px",
    fontWeight: 600,
    height: "28px",
    borderRadius: "14px",
    ...(status === "approved" && {
        backgroundColor: "#dcfce7",
        color: "#166534",
    }),
    ...(status === "denied" && {
        backgroundColor: "#fef2f2",
        color: "#dc2626",
    }),
    ...(status === "pending" && {
        backgroundColor: "#fef3c7",
        color: "#d97706",
    }),
}));

const ActionButton = styled(IconButton)(({ variant = "view" }) => ({
    width: 40,
    height: 40,
    borderRadius: "12px",
    transition: "all 0.2s ease-in-out",
    ...(variant === "view" && {
        color: "#1E88E5",
        backgroundColor: "#E3F2FD",
        boxShadow: "0 2px 6px rgba(30, 136, 229, 0.15)",
        "&:hover": {
            backgroundColor: "#BBDEFB",
            transform: "translateY(-2px)",
            boxShadow: "0 4px 10px rgba(30, 136, 229, 0.25)",
        },
    }),
    ...(variant === "approve" && {
        color: "#4CAF50",
        backgroundColor: "#E8F5E8",
        boxShadow: "0 2px 6px rgba(76, 175, 80, 0.15)",
        "&:hover": {
            backgroundColor: "#C8E6C9",
            transform: "translateY(-2px)",
            boxShadow: "0 4px 10px rgba(76, 175, 80, 0.25)",
        },
    }),
    ...(variant === "deny" && {
        color: "#F44336",
        backgroundColor: "#FFEBEE",
        boxShadow: "0 2px 6px rgba(244, 67, 54, 0.15)",
        "&:hover": {
            backgroundColor: "#FFCDD2",
            transform: "translateY(-2px)",
            boxShadow: "0 4px 10px rgba(244, 67, 54, 0.25)",
        },
    }),
}));

// const cardColors = [
//     "linear-gradient(135deg, #e0f7fa, #ffffff)",
//     "linear-gradient(135deg, #fce4ec, #ffffff)",
//     "linear-gradient(135deg, #f3e5f5, #ffffff)",
//     "linear-gradient(135deg, #e8f5e9, #ffffff)",
// ];

const cardColors = [
    "linear-gradient(135deg, #fef6e4, #ffffff)", // pastel peach
    "linear-gradient(135deg, #e3f2fd, #ffffff)", // baby blue
    "linear-gradient(135deg, #f3e8ff, #ffffff)", // lilac lavender
    "linear-gradient(135deg, #e8f5e9, #ffffff)", // mint green
    "linear-gradient(135deg, #fff3e0, #ffffff)", // light apricot
    "linear-gradient(135deg, #fce4ec, #ffffff)", // rose pink
    "linear-gradient(135deg, #e0f7fa, #ffffff)", // aqua cyan
    "linear-gradient(135deg, #f9fbe7, #ffffff)", // lemon chiffon
];

const SchoolRecordsTable = () => {

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    // State management
    const [schools, setSchools] = useState([]);
    const [filteredSchools, setFilteredSchools] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [typeFilter, setTypeFilter] = useState("All");
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
    const [selectedSchool, setSelectedSchool] = useState(null);
    const [viewDialogOpen, setViewDialogOpen] = useState(false);
    const [actionDialogOpen, setActionDialogOpen] = useState(false);
    const [actionType, setActionType] = useState(""); // 'approve' or 'deny'
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [refreshing, setRefreshing] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);

    // Snackbar state
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    // Fetch schools data
    const fetchSchools = async () => {
        try {
            setLoading(true);
            const response = await axiosInstance.get("/api/superadmin/schools");

            if (response.data.success) {
                const schoolData = response.data.data.map(school => ({
                    id: school.id,
                    schoolName: school.schoolName,
                    // schoolId: school.schoolId,
                    schoolRegNumber: school.schoolRegNumber,
                    schoolType: school.schoolType,
                    adminName: school.adminName,
                    adminEmail: school.adminEmail,
                    adminContactNumber: school.adminContactNumber,
                    schoolContactNumber: school.schoolContactNumber,
                    schoolLandline: school.schoolLandline,
                    address: {
                        buildingNumber: school.schoolAddress?.buildingNumber,
                        street: school.schoolAddress?.street,
                        cityOrMandal: school.schoolAddress?.cityOrMandal,
                        district: school.schoolAddress?.district,
                        state: school.schoolAddress?.state,
                        country: school.schoolAddress?.country,
                        pincode: school.schoolAddress?.pincode,
                    },
                    logo: school.schoolLogo?.base64Data,
                    logoDetails: {
                        originalName: school.schoolLogo?.originalName,
                        contentType: school.schoolLogo?.contentType,
                        size: school.schoolLogo?.size,
                    },
                    status: school.schoolActivestatus ? "approved" : "pending",
                    dateCreated: school.dateofCreation,
                }));

                setSchools(schoolData);
                setFilteredSchools(schoolData);
            }
        } catch (error) {
            console.error("Error fetching schools:", error);
            setSnackbar({
                open: true,
                message: "Error fetching school data",
                severity: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    // Handle refresh
    const handleRefresh = async () => {
        setRefreshing(true);
        await fetchSchools();
        setRefreshing(false);
        setSnackbar({
            open: true,
            message: "School records refreshed successfully",
            severity: "success",
        });
    };

    // Apply filters and sorting
    const applyFilters = (
        schoolsData = schools,
        term = searchTerm,
        status = statusFilter,
        type = typeFilter
    ) => {
        let result = [...schoolsData];

        // Apply search filter
        if (term.trim() !== "") {
            result = result.filter(
                (school) =>
                    school.schoolName.toLowerCase().includes(term.toLowerCase()) ||
                    school.adminName.toLowerCase().includes(term.toLowerCase()) ||
                    // school.schoolId.toLowerCase().includes(term.toLowerCase()) ||
                    school.schoolRegNumber.toLowerCase().includes(term.toLowerCase())
            );
        }

        // Apply status filter
        if (status !== "All") {
            result = result.filter((school) => school.status === status.toLowerCase());
        }

        // Apply type filter
        if (type !== "All") {
            result = result.filter((school) => school.schoolType === type);
        }

        // Apply sorting
        if (sortConfig.key) {
            result.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === "ascending" ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === "ascending" ? 1 : -1;
                }
                return 0;
            });
        }

        setFilteredSchools(result);
    };

    // Handle search
    const handleSearch = (e) => {
        const term = e.target.value;
        setSearchTerm(term);
        setPage(0);
        applyFilters(schools, term, statusFilter, typeFilter);
    };

    // Handle filter changes
    const handleStatusFilterChange = (event) => {
        const status = event.target.value;
        setStatusFilter(status);
        setPage(0);
        applyFilters(schools, searchTerm, status, typeFilter);
    };

    const handleTypeFilterChange = (event) => {
        const type = event.target.value;
        setTypeFilter(type);
        setPage(0);
        applyFilters(schools, searchTerm, statusFilter, type);
    };

    // Handle sorting
    const requestSort = (key) => {
        let direction = "ascending";
        if (sortConfig.key === key && sortConfig.direction === "ascending") {
            direction = "descending";
        }
        setSortConfig({ key, direction });

        const sortedData = [...filteredSchools].sort((a, b) => {
            if (a[key] < b[key]) {
                return direction === "ascending" ? -1 : 1;
            }
            if (a[key] > b[key]) {
                return direction === "ascending" ? 1 : -1;
            }
            return 0;
        });
        setFilteredSchools(sortedData);
    };

    // Handle view details
    const handleViewDetails = (school) => {
        setSelectedSchool(school);
        setViewDialogOpen(true);
    };

    // Handle approve/deny actions
    const handleAction = (school, action) => {
        setSelectedSchool(school);
        setActionType(action);
        setActionDialogOpen(true);
    };

    // Confirm action (approve/deny) - FIXED VERSION
    const confirmAction = async () => {
        try {
            setActionLoading(true);

            // API call for approve/deny
            const apiUrl = actionType === 'approve'
                ? `/api/superadmin/schools/${selectedSchool.id}/approve`
                : `/api/superadmin/schools/${selectedSchool.id}/deny`;

            const response = await axiosInstance.put(apiUrl);

            if (response.data.success) {
                // FIXED: Update both schools and filteredSchools immediately
                const newStatus = actionType === 'approve' ? 'approved' : 'denied';

                const updatedSchools = schools.map(school =>
                    school.id === selectedSchool.id
                        ? { ...school, status: newStatus }
                        : school
                );

                setSchools(updatedSchools);

                // FIXED: Apply filters with updated data to refresh filtered results immediately
                applyFilters(updatedSchools, searchTerm, statusFilter, typeFilter);

                // FIXED: Update selectedSchool for dialog if it's still open
                if (selectedSchool) {
                    setSelectedSchool({ ...selectedSchool, status: newStatus });
                }

                setActionDialogOpen(false);
                setSnackbar({
                    open: true,
                    message: `School ${actionType === 'approve' ? 'approved' : 'denied'} successfully`,
                    severity: "success",
                });
            }
        } catch (error) {
            console.error(`Error ${actionType}ing school:`, error);
            setSnackbar({
                open: true,
                message: error.response?.data?.message || `Error ${actionType}ing school`,
                severity: "error",
            });
        } finally {
            setActionLoading(false);
        }
    };

    // Pagination
    const paginatedSchools = useMemo(() => {
        const startIndex = page * rowsPerPage;
        return filteredSchools.slice(startIndex, startIndex + rowsPerPage);
    }, [filteredSchools, page, rowsPerPage]);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    // Get status counts
    const statusCounts = useMemo(() => {
        return {
            total: schools.length,
            pending: schools.filter(s => s.status === 'pending').length,
            approved: schools.filter(s => s.status === 'approved').length,
            denied: schools.filter(s => s.status === 'denied').length,
        };
    }, [schools]);

    // Handle snackbar close
    const handleCloseSnackbar = () => {
        setSnackbar(prev => ({ ...prev, open: false }));
    };

    useEffect(() => {
        fetchSchools();
    }, []);

    if (loading) {
        return (
            <Card sx={{ borderRadius: "16px", p: 4, textAlign: "center" }}>
                <CircularProgress sx={{ mb: 2 }} />
                <Typography>Loading school records...</Typography>
            </Card>
        );
    }

    return (
        <>
            <Card
                sx={{
                    borderRadius: "16px",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                    overflow: "hidden",
                    backgroundColor: "#fff",
                    maxWidth: "100%",
                    position: "relative",
                }}
            >
                <CardHeader
                    title={
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: { xs: "flex-start", sm: "center" },
                                width: "100%",
                                flexWrap: "wrap",
                                gap: 2,
                            }}
                        >
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: { xs: "flex-start", sm: "center" },
                                    width: "100%",
                                    gap: 2,
                                }}
                            >
                                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                    {/* Circular gradient icon matching your app theme */}
                                    <Box
                                        sx={{
                                            width: 48,
                                            height: 48,
                                            borderRadius: "50%",
                                            background: "linear-gradient(135deg, #f06d24, #d43a82)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            color: "white",
                                            boxShadow: "0 4px 12px rgba(139, 92, 246, 0.3)",
                                        }}
                                    >
                                        <SchoolIcon sx={{ fontSize: "24px" }} />
                                    </Box>

                                    <Box>
                                        <Typography
                                            variant="h5"
                                            fontWeight={600}
                                            color="#374151"
                                            sx={{ mb: 0.5 }}
                                        >
                                            School Records
                                        </Typography>

                                        {/* Status chips */}
                                        <Box sx={{ display: "flex", gap: 1 }}>
                                            <Chip
                                                label={`Total: ${statusCounts.total}`}
                                                size="small"
                                                sx={{
                                                    bgcolor: "#f1f5f9",
                                                    color: "#64748b",
                                                    fontWeight: 500,
                                                    fontSize: "0.75rem",
                                                    height: "20px"
                                                }}
                                            />
                                            <Chip
                                                label={`Pending: ${statusCounts.pending}`}
                                                size="small"
                                                sx={{
                                                    bgcolor: "#fef3c7",
                                                    color: "#d97706",
                                                    fontWeight: 500,
                                                    fontSize: "0.75rem",
                                                    height: "20px"
                                                }}
                                            />
                                            <Chip
                                                label={`Approved: ${statusCounts.approved}`}
                                                size="small"
                                                sx={{
                                                    bgcolor: "#dcfce7",
                                                    color: "#166534",
                                                    fontWeight: 500,
                                                    fontSize: "0.75rem",
                                                    height: "20px"
                                                }}
                                            />
                                            <Chip
                                                label={`Denied: ${statusCounts.denied}`}
                                                size="small"
                                                sx={{
                                                    bgcolor: "#fef2f2",
                                                    color: "#dc2626",
                                                    fontWeight: 500,
                                                    fontSize: "0.75rem",
                                                    height: "20px"
                                                }}
                                            />
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    }
                    subheader={
                        <Typography variant="body2" sx={{ color: "#64748b", mt: 1, ml: 7 }}>
                            Review and manage school registrations
                        </Typography>
                    }
                    action={
                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                            <IconButton
                                onClick={handleRefresh}
                                disabled={refreshing}
                                sx={{
                                    color: "#64748b",
                                    "&:hover": { backgroundColor: "rgba(100, 116, 139, 0.08)" },
                                }}
                            >
                                {refreshing ? <CircularProgress size={20} /> : <RefreshIcon />}
                            </IconButton>
                        </Box>
                    }
                    sx={{
                        padding: { xs: "24px", sm: "24px 32px" },
                        borderBottom: "1px solid #f1f5f9",
                    }}
                />

                {/* Filters - UPDATED WITH NEW GRID SYNTAX */}
                <Box sx={{ p: 2, borderBottom: "1px solid #f1f5f9" }}>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <TextField
                                placeholder="Search schools..."
                                variant="outlined"
                                size="small"
                                value={searchTerm}
                                onChange={handleSearch}
                                fullWidth
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon fontSize="small" sx={{ color: "#94a3b8" }} />
                                        </InputAdornment>
                                    ),
                                    sx: {
                                        borderRadius: "10px",
                                        height: "40px",
                                    },
                                }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 3, md: 2 }}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Status</InputLabel>
                                <Select
                                    value={statusFilter}
                                    onChange={handleStatusFilterChange}
                                    label="Status"
                                    sx={{ borderRadius: "10px" }}
                                >
                                    <MenuItem value="All">All Status</MenuItem>
                                    <MenuItem value="Pending">Pending</MenuItem>
                                    <MenuItem value="Approved">Approved</MenuItem>
                                    <MenuItem value="Denied">Denied</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 3, md: 2 }}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Type</InputLabel>
                                <Select
                                    value={typeFilter}
                                    onChange={handleTypeFilterChange}
                                    label="Type"
                                    sx={{ borderRadius: "10px" }}
                                >
                                    <MenuItem value="All">All Types</MenuItem>
                                    <MenuItem value="Government">Government</MenuItem>
                                    <MenuItem value="Private">Private</MenuItem>
                                    <MenuItem value="International">International</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </Box>

                <CardContent sx={{ padding: "0", "&:last-child": { paddingBottom: 0 } }}>
                    <TableContainer sx={{ overflowX: "auto" }}>
                        <Table>
                            <TableHead sx={{ backgroundColor: "#f8fafc" }}>
                                <TableRow>
                                    <TableCell
                                        align="center"
                                        sx={{
                                            fontWeight: 600,
                                            color: "#64748b",
                                            fontSize: "13px",
                                            py: 2,
                                            width: "60px",
                                            borderRight: "1px solid #e2e8f0",
                                        }}
                                    >
                                        S.NO
                                    </TableCell>
                                    <TableCell
                                        sx={{
                                            fontWeight: 600,
                                            color: "#64748b",
                                            fontSize: "13px",
                                            py: 2,
                                            minWidth: "250px",
                                            borderRight: "1px solid #e2e8f0",
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                cursor: "pointer",
                                            }}
                                            onClick={() => requestSort("schoolName")}
                                        >
                                            SCHOOL DETAILS
                                            {sortConfig.key === "schoolName" &&
                                                (sortConfig.direction === "ascending" ? (
                                                    <ArrowUpwardIcon fontSize="small" sx={{ ml: 0.5 }} />
                                                ) : (
                                                    <ArrowDownwardIcon fontSize="small" sx={{ ml: 0.5 }} />
                                                ))}
                                        </Box>
                                    </TableCell>
                                    {!isMobile && (
                                        <TableCell
                                            align="center"
                                            sx={{
                                                fontWeight: 600,
                                                color: "#64748b",
                                                fontSize: "13px",
                                                py: 2,
                                                minWidth: "150px",
                                                borderRight: "1px solid #e2e8f0",
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    cursor: "pointer",
                                                }}
                                                onClick={() => requestSort("schoolType")}
                                            >
                                                TYPE
                                                {sortConfig.key === "schoolType" &&
                                                    (sortConfig.direction === "ascending" ? (
                                                        <ArrowUpwardIcon fontSize="small" sx={{ ml: 0.5 }} />
                                                    ) : (
                                                        <ArrowDownwardIcon fontSize="small" sx={{ ml: 0.5 }} />
                                                    ))}
                                            </Box>
                                        </TableCell>
                                    )}
                                    <TableCell
                                        align="center"
                                        sx={{
                                            fontWeight: 600,
                                            color: "#64748b",
                                            fontSize: "13px",
                                            py: 2,
                                            minWidth: "120px",
                                            borderRight: "1px solid #e2e8f0",
                                        }}
                                    >
                                        STATUS
                                    </TableCell>
                                    <TableCell
                                        align="center"
                                        sx={{
                                            fontWeight: 600,
                                            color: "#64748b",
                                            fontSize: "13px",
                                            py: 2,
                                            minWidth: "120px",
                                            borderRight: "1px solid #e2e8f0",
                                        }}
                                    >
                                        REGISTRATION DATE
                                    </TableCell>
                                    <TableCell
                                        align="center"
                                        sx={{
                                            fontWeight: 600,
                                            color: "#64748b",
                                            fontSize: "13px",
                                            py: 2,
                                            width: "160px",
                                        }}
                                    >
                                        ACTIONS
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {paginatedSchools.map((school, index) => (
                                    <TableRow
                                        key={school.id}
                                        hover
                                        sx={{
                                            transition: "all 0.2s ease",
                                            "&:hover": {
                                                background: "#fef2f2 !important",
                                            },
                                            "&::after": {
                                                content: '""',
                                                position: "absolute",
                                                bottom: 0,
                                                left: "24px",
                                                right: "24px",
                                                height: "1px",
                                                backgroundColor: "#f1f5f9",
                                            },
                                            "&:last-child::after": {
                                                display: "none",
                                            },
                                        }}
                                    >
                                        <TableCell
                                            align="center"
                                            sx={{
                                                py: 2,
                                                pl: 3,
                                                borderRight: "1px solid #e2e8f0",
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    width: "36px",
                                                    height: "36px",
                                                    borderRadius: "8px",
                                                    background: "#f1f5f9",
                                                    color: "#64748b",
                                                    fontWeight: 600,
                                                    fontSize: "14px",
                                                    mx: "auto",
                                                }}
                                            >
                                                {index + 1 + page * rowsPerPage}
                                            </Box>
                                        </TableCell>
                                        <TableCell
                                            sx={{
                                                py: 2,
                                                borderRight: "1px solid #e2e8f0",
                                            }}
                                        >
                                            <Box display="flex" alignItems="center" gap={2}>
                                                {school.logo ? (
                                                    <Avatar
                                                        src={`data:${school.logoDetails?.contentType};base64,${school.logo}`}
                                                        sx={{
                                                            width: 50,
                                                            height: 50,
                                                            borderRadius: "12px",
                                                        }}
                                                    />
                                                ) : (
                                                    <Avatar
                                                        sx={{
                                                            width: 50,
                                                            height: 50,
                                                            borderRadius: "12px",
                                                            bgcolor: "#e3f2fd",
                                                            color: "#1976d2",
                                                        }}
                                                    >
                                                        <SchoolIcon />
                                                    </Avatar>
                                                )}
                                                <Box>
                                                    <Typography
                                                        variant="body2"
                                                        fontWeight={600}
                                                        color="#334155"
                                                        sx={{ fontSize: "14px" }}
                                                    >
                                                        {school.schoolName}
                                                    </Typography>
                                                    {/* <Typography
                                                        variant="caption"
                                                        color="#64748b"
                                                        sx={{ fontSize: "12px" }}
                                                    >
                                                        ID: {school.schoolId}
                                                    </Typography> */}
                                                    {/* <br /> */}
                                                    <Typography
                                                        variant="caption"
                                                        color="#64748b"
                                                        sx={{ fontSize: "12px" }}
                                                    >
                                                        Reg: {school.schoolRegNumber}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        {!isMobile && (
                                            <TableCell
                                                align="center"
                                                sx={{
                                                    py: 2,
                                                    borderRight: "1px solid #e2e8f0",
                                                }}
                                            >
                                                <Chip
                                                    label={school.schoolType}
                                                    size="small"
                                                    sx={{
                                                        backgroundColor: "#f1f5f9",
                                                        color: "#334155",
                                                        fontWeight: 500,
                                                        fontSize: "12px",
                                                    }}
                                                />
                                            </TableCell>
                                        )}
                                        <TableCell
                                            align="center"
                                            sx={{
                                                py: 2,
                                                borderRight: "1px solid #e2e8f0",
                                            }}
                                        >
                                            <StatusChip
                                                status={school.status}
                                                label={school.status.toUpperCase()}
                                                size="small"
                                                icon={
                                                    school.status === "approved" ? (
                                                        <CheckCircleIcon sx={{ fontSize: "16px" }} />
                                                    ) : school.status === "denied" ? (
                                                        <CancelIcon sx={{ fontSize: "16px" }} />
                                                    ) : (
                                                        <PendingIcon sx={{ fontSize: "16px" }} />
                                                    )
                                                }
                                            />
                                        </TableCell>
                                        <TableCell
                                            align="center"
                                            sx={{
                                                py: 2,
                                                borderRight: "1px solid #e2e8f0",
                                                fontSize: "13px",
                                                color: "#334155",
                                            }}
                                        >
                                            {format(new Date(school.dateCreated), "dd/MM/yyyy")}
                                        </TableCell>
                                        <TableCell align="center" sx={{ py: 2 }}>
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    justifyContent: "center",
                                                    gap: 1,
                                                }}
                                            >
                                                <Tooltip title="View Details" arrow>
                                                    <ActionButton
                                                        variant="view"
                                                        size="small"
                                                        onClick={() => handleViewDetails(school)}
                                                    >
                                                        <VisibilityOutlinedIcon sx={{ fontSize: "18px" }} />
                                                    </ActionButton>
                                                </Tooltip>

                                                {/* FIXED: Show approve/deny for all schools, not just pending */}
                                                {school.status !== "approved" && (
                                                    <Tooltip title="Approve School" arrow>
                                                        <ActionButton
                                                            variant="approve"
                                                            size="small"
                                                            onClick={() => handleAction(school, "approve")}
                                                            disabled={actionLoading}
                                                        >
                                                            <CheckCircleIcon sx={{ fontSize: "18px" }} />
                                                        </ActionButton>
                                                    </Tooltip>
                                                )}
                                                {school.status !== "denied" && (
                                                    <Tooltip title="Deny School" arrow>
                                                        <ActionButton
                                                            variant="deny"
                                                            size="small"
                                                            onClick={() => handleAction(school, "deny")}
                                                            disabled={actionLoading}
                                                        >
                                                            <CancelIcon sx={{ fontSize: "18px" }} />
                                                        </ActionButton>
                                                    </Tooltip>
                                                )}
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Pagination */}
                    {filteredSchools.length > 0 && (
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                px: 3,
                                py: 2,
                                borderTop: "1px solid #e2e8f0",
                            }}
                        >
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                                <Typography variant="body2" sx={{ color: "#64748b", mr: 2 }}>
                                    Rows per page:
                                </Typography>
                                <Select
                                    value={rowsPerPage}
                                    onChange={handleChangeRowsPerPage}
                                    size="small"
                                    sx={{
                                        height: "32px",
                                        minWidth: "80px",
                                        fontSize: "14px",
                                        "& .MuiSelect-select": { py: 0.5 },
                                        borderRadius: "6px",
                                    }}
                                >
                                    {[5, 10, 25, 50].map((option) => (
                                        <MenuItem
                                            key={option}
                                            value={option}
                                            sx={{ fontSize: "14px" }}
                                        >
                                            {option}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </Box>

                            <Box sx={{ display: "flex", alignItems: "center" }}>
                                <Typography variant="body2" sx={{ color: "#64748b", mr: 2 }}>
                                    {page * rowsPerPage + 1}-
                                    {Math.min((page + 1) * rowsPerPage, filteredSchools.length)} of{" "}
                                    {filteredSchools.length}
                                </Typography>
                                <IconButton
                                    disabled={page === 0}
                                    onClick={(e) => handleChangePage(e, page - 1)}
                                    size="small"
                                    sx={{
                                        color: page === 0 ? "#cbd5e1" : "#64748b",
                                        "&:hover": {
                                            backgroundColor: page === 0 ? "transparent" : "#f1f5f9",
                                        },
                                        mr: 1,
                                    }}
                                >
                                    <ChevronLeftIcon />
                                </IconButton>
                                <IconButton
                                    disabled={page >= Math.ceil(filteredSchools.length / rowsPerPage) - 1}
                                    onClick={(e) => handleChangePage(e, page + 1)}
                                    size="small"
                                    sx={{
                                        color:
                                            page >= Math.ceil(filteredSchools.length / rowsPerPage) - 1
                                                ? "#cbd5e1"
                                                : "#64748b",
                                        "&:hover": {
                                            backgroundColor:
                                                page >= Math.ceil(filteredSchools.length / rowsPerPage) - 1
                                                    ? "transparent"
                                                    : "#f1f5f9",
                                        },
                                    }}
                                >
                                    <ChevronRightIcon />
                                </IconButton>
                            </Box>
                        </Box>
                    )}

                    {filteredSchools.length === 0 && (
                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                py: 8,
                            }}
                        >
                            <SchoolIcon sx={{ fontSize: 64, color: "#94a3b8", mb: 2 }} />
                            <Typography variant="h6" sx={{ color: "#64748b", fontWeight: 600 }}>
                                No schools found
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#94a3b8", mt: 1 }}>
                                Try adjusting your search or filter criteria
                            </Typography>
                        </Box>
                    )}
                </CardContent>
            </Card>

            {/* View School Details Dialog - UPDATED WITH NEW GRID SYNTAX */}
            <Dialog
                open={viewDialogOpen}
                onClose={() => setViewDialogOpen(false)}
                TransitionComponent={Zoom}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: "20px",
                        p: 2,
                        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                    },
                }}
            >
                {selectedSchool && (
                    <>
                        <DialogTitle
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                pb: 2,
                            }}
                        >
                            <Typography variant="h6" fontWeight={700} color="#334155">
                                School Details
                            </Typography>
                            <IconButton
                                onClick={() => setViewDialogOpen(false)}
                                sx={{ color: "#64748b" }}
                            >
                                <CloseIcon />
                            </IconButton>
                        </DialogTitle>

                        <DialogContent>
                            <Grid container spacing={3}>
                                {/* School Logo and Basic Info */}
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Paper
                                        sx={{
                                            p: 3,
                                            borderRadius: "16px",
                                            background: cardColors[0],
                                            textAlign: "center",
                                            height: "100%",
                                            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.04)", // subtle soft shadow
                                            transition: "transform 0.2s ease, box-shadow 0.2s ease",
                                            "&:hover": {
                                                transform: "translateY(-2px)", // gentle lift on hover
                                                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.06)",
                                            },
                                        }}
                                    >
                                        {selectedSchool.logo ? (
                                            <Avatar
                                                src={`data:${selectedSchool.logoDetails?.contentType};base64,${selectedSchool.logo}`}
                                                sx={{
                                                    width: 120,
                                                    height: 120,
                                                    mx: "auto",
                                                    mb: 2,
                                                    borderRadius: "16px",
                                                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)", // soft logo depth
                                                }}
                                            />
                                        ) : (
                                            <Avatar
                                                sx={{
                                                    width: 120,
                                                    height: 120,
                                                    mx: "auto",
                                                    mb: 2,
                                                    borderRadius: "16px",
                                                    bgcolor: "#e3f2fd",
                                                    color: "#1976d2",
                                                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                                                }}
                                            >
                                                <SchoolIcon sx={{ fontSize: 60 }} />
                                            </Avatar>
                                        )}

                                        <Typography variant="h6" fontWeight={700} color="#334155" gutterBottom>
                                            {selectedSchool.schoolName}
                                        </Typography>

                                        <StatusChip
                                            status={selectedSchool.status}
                                            label={selectedSchool.status.toUpperCase()}
                                            size="medium"
                                        />
                                    </Paper>
                                </Grid>

                                {/* School Information */}
                                <Grid size={{ xs: 12, md: 8 }}>
                                    <Grid container spacing={2}>
                                        {[
                                            // {
                                            //     icon: <BusinessIcon />,
                                            //     label: "School ID",
                                            //     value: selectedSchool.schoolId,
                                            // },
                                            {
                                                icon: <SchoolIcon />,
                                                label: "Registration Number",
                                                value: selectedSchool.schoolRegNumber,
                                            },
                                            {
                                                icon: <SchoolIcon />,
                                                label: "School Type",
                                                value: selectedSchool.schoolType,
                                            },
                                            {
                                                icon: <AdminPanelSettingsIcon />,
                                                label: "Admin Name",
                                                value: selectedSchool.adminName,
                                            },
                                            {
                                                icon: <EmailIcon />,
                                                label: "Admin Email",
                                                value: selectedSchool.adminEmail,
                                            },
                                            {
                                                icon: <PhoneIcon />,
                                                label: "Admin Contact",
                                                value: selectedSchool.adminContactNumber,
                                            },
                                        ].map((item, index) => (
                                            <Grid size={{ xs: 12, sm: 6 }} key={index}>
                                                <Paper
                                                    sx={{
                                                        p: 2.5,
                                                        borderRadius: "16px",
                                                        background: cardColors[index % cardColors.length],
                                                        boxShadow: "0 2px 6px rgba(0, 0, 0, 0.04)", // subtle soft shadow
                                                        transition: "transform 0.2s ease, box-shadow 0.2s ease",
                                                        "&:hover": {
                                                            transform: "translateY(-2px)", // slight lift effect
                                                            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.06)",
                                                        },
                                                    }}
                                                >
                                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                                                        <Box sx={{ color: "#64748b" }}>{item.icon}</Box>
                                                        <Box>
                                                            <Typography variant="caption" color="#64748b" fontWeight={500}>
                                                                {item.label}
                                                            </Typography>
                                                            <Typography
                                                                variant="body2"
                                                                fontWeight={600}
                                                                color="#334155"
                                                                sx={{ wordBreak: "break-word" }}
                                                            >
                                                                {item.value}
                                                            </Typography>
                                                        </Box>
                                                    </Box>
                                                </Paper>
                                            </Grid>
                                        ))}
                                    </Grid>
                                </Grid>

                                {/* Address Information */}
                                <Grid size={{ xs: 12 }}>
                                    <Paper
                                        sx={{
                                            p: 3,
                                            borderRadius: "16px",
                                            background: cardColors[2],
                                            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.04)", // light, natural depth
                                            transition: "transform 0.2s ease, box-shadow 0.2s ease",
                                            "&:hover": {
                                                transform: "translateY(-2px)",
                                                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.06)",
                                            },
                                        }}
                                    >
                                        <Typography
                                            variant="h6"
                                            fontWeight={600}
                                            color="#334155"
                                            gutterBottom
                                            sx={{ display: "flex", alignItems: "center" }}
                                        >
                                            <LocationOnIcon sx={{ mr: 1, color: "#64748b" }} />
                                            School Address
                                        </Typography>

                                        <Divider sx={{ mb: 2, borderColor: "rgba(226, 232, 240, 0.6)" }} />

                                        <Grid container spacing={2}>
                                            <Grid xs={12} sm={6}>
                                                <Typography variant="body2" color="#64748b">
                                                    <strong>Building & Street:</strong>{" "}
                                                    {selectedSchool.address.buildingNumber}, {selectedSchool.address.street}
                                                </Typography>
                                            </Grid>
                                            <Grid xs={12} sm={6}>
                                                <Typography variant="body2" color="#64748b">
                                                    <strong>City/Mandal:</strong> {selectedSchool.address.cityOrMandal}
                                                </Typography>
                                            </Grid>
                                            <Grid xs={12} sm={6}>
                                                <Typography variant="body2" color="#64748b">
                                                    <strong>District:</strong> {selectedSchool.address.district}
                                                </Typography>
                                            </Grid>
                                            <Grid xs={12} sm={6}>
                                                <Typography variant="body2" color="#64748b">
                                                    <strong>State:</strong> {selectedSchool.address.state}
                                                </Typography>
                                            </Grid>
                                            <Grid xs={12} sm={6}>
                                                <Typography variant="body2" color="#64748b">
                                                    <strong>Country:</strong> {selectedSchool.address.country}
                                                </Typography>
                                            </Grid>
                                            <Grid xs={12} sm={6}>
                                                <Typography variant="body2" color="#64748b">
                                                    <strong>Pincode:</strong> {selectedSchool.address.pincode}
                                                </Typography>
                                            </Grid>
                                        </Grid>
                                    </Paper>
                                </Grid>

                                {/* Contact Information */}
                                <Grid size={{ xs: 12 }}>
                                    <Paper
                                        sx={{
                                            p: 3,
                                            borderRadius: "16px",
                                            background: cardColors[1],
                                            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.04)",
                                            transition: "transform 0.2s ease, box-shadow 0.2s ease",
                                            "&:hover": {
                                                transform: "translateY(-2px)",
                                                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.06)",
                                            },
                                        }}
                                    >
                                        <Typography
                                            variant="h6"
                                            fontWeight={600}
                                            color="#334155"
                                            gutterBottom
                                            sx={{ display: "flex", alignItems: "center" }}
                                        >
                                            <PhoneIcon sx={{ mr: 1, color: "#64748b" }} />
                                            Contact Information
                                        </Typography>

                                        <Divider sx={{ mb: 2, borderColor: "rgba(226, 232, 240, 0.6)" }} />

                                        <Grid container spacing={2}>
                                            <Grid xs={12} sm={6}>
                                                <Typography variant="body2" color="#64748b">
                                                    <strong>School Contact:</strong> {selectedSchool.schoolContactNumber}
                                                </Typography>
                                            </Grid>
                                            <Grid xs={12} sm={6}>
                                                <Typography variant="body2" color="#64748b">
                                                    <strong>School Landline:</strong> {selectedSchool.schoolLandline}
                                                </Typography>
                                            </Grid>
                                        </Grid>
                                    </Paper>

                                </Grid>
                            </Grid>
                        </DialogContent>

                        <DialogActions sx={{ p: 3, gap: 2, justifyContent: "flex-end" }}>
                            {/* Close Button - Outlined */}
                            <Button
                                variant="outlined"
                                onClick={() => setViewDialogOpen(false)}
                                sx={{
                                    borderRadius: "25px",
                                    textTransform: "none",
                                    fontWeight: 600,
                                    px: 3,
                                    height: 45,
                                    minWidth: 120,
                                    borderColor: "#64748b", // subtle professional color
                                    color: "#64748b",
                                    "&:hover": {
                                        borderColor: "#334155",
                                        backgroundColor: "rgba(100, 116, 139, 0.08)",
                                    },
                                }}
                            >
                                Close
                            </Button>

                            {/* Approve Button - Gradient / Primary */}
                            {selectedSchool.status !== "approved" && (
                                <GradientButton
                                    onClick={() => {
                                        setViewDialogOpen(false);
                                        handleAction(selectedSchool, "approve");
                                    }}
                                    startIcon={<CheckCircleIcon />}
                                    sx={{
                                        borderRadius: "25px",
                                        textTransform: "none",
                                        fontWeight: 600,
                                        px: 3,
                                        height: 45,
                                        minWidth: 140,
                                    }}
                                >
                                    Approve School
                                </GradientButton>
                            )}

                            {/* Deny Button - Filled Red */}
                            {selectedSchool.status !== "denied" && (
                                <Button
                                    variant="contained"
                                    color="error"
                                    onClick={() => {
                                        setViewDialogOpen(false);
                                        handleAction(selectedSchool, "deny");
                                    }}
                                    startIcon={<CancelIcon />}
                                    sx={{
                                        borderRadius: "25px",
                                        textTransform: "none",
                                        fontWeight: 600,
                                        px: 3,
                                        height: 45,
                                        minWidth: 140,
                                    }}
                                >
                                    Deny School
                                </Button>
                            )}
                        </DialogActions>

                    </>
                )}
            </Dialog>

            {/* Action Confirmation Dialog */}
            <Dialog
                open={actionDialogOpen}
                onClose={() => setActionDialogOpen(false)}
                TransitionComponent={Zoom}
                maxWidth="xs"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: "20px",
                        p: 2,
                        textAlign: "center",
                    },
                }}
            >
                <DialogTitle sx={{ pb: 1 }}>
                    <Avatar
                        sx={{
                            width: 64,
                            height: 64,
                            mx: "auto",
                            mb: 2,
                            bgcolor: actionType === "approve" ? "#e8f5e9" : "#ffebee",
                            color: actionType === "approve" ? "#4caf50" : "#f44336",
                        }}
                    >
                        {actionType === "approve" ? (
                            <CheckCircleIcon fontSize="large" />
                        ) : (
                            <CancelIcon fontSize="large" />
                        )}
                    </Avatar>
                    <Typography variant="h6" fontWeight={600}>
                        {actionType === "approve" ? "Approve School" : "Deny School"}
                    </Typography>
                </DialogTitle>

                <DialogContent>
                    <Typography variant="body2" color="#64748b">
                        Are you sure you want to {actionType} the registration for{" "}
                        <strong>{selectedSchool?.schoolName}</strong>?
                    </Typography>
                </DialogContent>

                <DialogActions sx={{ justifyContent: "center", gap: 2, pb: 2 }}>
                    <Button
                        variant="outlined"
                        onClick={() => setActionDialogOpen(false)}
                        disabled={actionLoading}
                        sx={{
                            borderRadius: "10px",
                            textTransform: "none",
                            fontWeight: 600,
                        }}
                    >
                        Cancel
                    </Button>
                    {actionType === "approve" ? (
                        <GradientButton
                            onClick={confirmAction}
                            startIcon={<CheckCircleIcon />}
                            disabled={actionLoading}
                        >
                            {actionLoading ? <CircularProgress size={20} sx={{ mr: 1 }} /> : null}
                            {actionLoading ? "Approving..." : "Approve"}
                        </GradientButton>
                    ) : (
                        <Button
                            variant="contained"
                            color="error"
                            onClick={confirmAction}
                            startIcon={<CancelIcon />}
                            disabled={actionLoading}
                            sx={{
                                borderRadius: "25px",
                                textTransform: "none",
                                fontWeight: 600,
                            }}
                        >
                            {actionLoading ? <CircularProgress size={20} sx={{ mr: 1 }} /> : null}
                            {actionLoading ? "Processing..." : "Deny"}
                        </Button>
                    )}
                </DialogActions>
            </Dialog>

            {/* Snackbar for notifications */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbar.severity}
                    sx={{ width: "100%" }}
                    variant="filled"
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </>
    );
};

export default SchoolRecordsTable;
