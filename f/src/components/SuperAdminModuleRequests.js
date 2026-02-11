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
    IconButton,
    InputAdornment,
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
    Grid,
    Alert,
    Snackbar,
    CircularProgress,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from "@mui/material";
import { format } from "date-fns";

// Icons
import SearchIcon from "@mui/icons-material/Search";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import SchoolIcon from "@mui/icons-material/School";
import RefreshIcon from "@mui/icons-material/Refresh";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import AssignmentIcon from "@mui/icons-material/Assignment";
import BlockIcon from "@mui/icons-material/Block";
import RestoreIcon from "@mui/icons-material/Restore";
import { styled } from "@mui/system";
import axiosInstance from "../services/axiosInterceptor";
import CloseIcon from '@mui/icons-material/Close';
import BadgeIcon from "@mui/icons-material/Badge";
import PersonIcon from "@mui/icons-material/Person";

import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

// Styled components (same as before)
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
    },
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
    ...(variant === "revoke" && {
        color: "#FF6F00",
        backgroundColor: "#FFF3E0",
        boxShadow: "0 2px 6px rgba(255, 111, 0, 0.15)",
        "&:hover": {
            backgroundColor: "#FFE0B2",
            transform: "translateY(-2px)",
            boxShadow: "0 4px 10px rgba(255, 111, 0, 0.25)",
        },
    }),
    ...(variant === "restore" && {
        color: "#9C27B0",
        backgroundColor: "#F3E5F5",
        boxShadow: "0 2px 6px rgba(156, 39, 176, 0.15)",
        "&:hover": {
            backgroundColor: "#E1BEE7",
            transform: "translateY(-2px)",
            boxShadow: "0 4px 10px rgba(156, 39, 176, 0.25)",
        },
    }),
}));

const StatusChip = styled(Chip)(({ status }) => ({
    fontSize: "12px",
    fontWeight: 600,
    height: "28px",
    borderRadius: "14px",
    ...(status === "PENDING" && {
        backgroundColor: "#fef3c7",
        color: "#d97706",
    }),
    ...(status === "APPROVED" && {
        backgroundColor: "#dcfce7",
        color: "#166534",
    }),
    ...(status === "DENIED" && {
        backgroundColor: "#fef2f2",
        color: "#dc2626",
    }),
    ...(status === "REVOKED" && {
        backgroundColor: "#fff3e0",
        color: "#f57c00",
    }),
}));

const SuperAdminModuleRequests = () => {

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    // Add these state variables at the top with your other states
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    // State management
    const [requests, setRequests] = useState([]);
    const [filteredRequests, setFilteredRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [viewDialogOpen, setViewDialogOpen] = useState(false);
    const [actionDialogOpen, setActionDialogOpen] = useState(false);
    const [actionType, setActionType] = useState(""); // "APPROVE", "DENY", "REVOKE", "REACTIVATE"
    const [actionReason, setActionReason] = useState("");
    const [processing, setProcessing] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    // Snackbar state
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    // Fetch all requests (not just pending)
    const fetchRequests = async () => {
        try {
            setLoading(true);
            const response = await axiosInstance.get(`/api/modules/all-requests?status=${statusFilter}`);

            if (response.data.success) {
                setRequests(response.data.data);
            } else {
                showSnackbar("Failed to load requests", "error");
            }
        } catch (error) {
            console.error("Error fetching requests:", error);
            showSnackbar("Error fetching requests", "error");
        } finally {
            setLoading(false);
        }
    };

    // Handle refresh
    const handleRefresh = async () => {
        setRefreshing(true);
        await fetchRequests();
        setRefreshing(false);
        showSnackbar("Requests refreshed successfully", "success");
    };

    // Apply filters
    const applyFilters = () => {

        let result = [...requests];

        // Apply search filter
        // if (searchTerm.trim() !== "") {
        //     result = result.filter(
        //         (request) =>
        //             request.schoolRegNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        //             request.moduleCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        //             request.requestedBy.toLowerCase().includes(searchTerm.toLowerCase())
        //     );
        // }

        if (searchTerm.trim() !== '') {
            result = result.filter(request =>
                request.schoolRegNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                request.moduleCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                request.requestedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (request.schoolName && request.schoolName.toLowerCase().includes(searchTerm.toLowerCase()))
            );
        }

        setFilteredRequests(result);
    };

    // Handle search
    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    // Handle filter changes
    const handleStatusFilterChange = (event) => {
        setStatusFilter(event.target.value);
    };

    // Handle view details
    const handleViewDetails = (request) => {
        setSelectedRequest(request);
        setViewDialogOpen(true);
    };

    // Handle actions
    const handleAction = (request, action) => {
        setSelectedRequest(request);
        setActionType(action);
        setActionReason("");
        setActionDialogOpen(true);
    };

    // Process action
    const handleProcessAction = async () => {
        if (!actionReason.trim()) {
            showSnackbar("Please provide a reason", "error");
            return;
        }

        try {
            setProcessing(true);
            let endpoint = "";
            let payload = {
                reason: actionReason
            };

            switch (actionType) {
                case "APPROVE":
                case "DENY":
                    endpoint = `/api/modules/approve-request/${selectedRequest.id}`;
                    payload = {
                        approvedBy: "superadmin@esaadhya.com",
                        reason: actionReason,
                        action: actionType
                    };
                    break;
                case "REVOKE":
                    endpoint = `/api/modules/revoke-access/${selectedRequest.id}`;
                    payload = {
                        revokedBy: "superadmin@esaadhya.com",
                        reason: actionReason
                    };
                    break;
                case "REACTIVATE":
                    endpoint = `/api/modules/reactivate-access/${selectedRequest.id}`;
                    payload = {
                        reactivatedBy: "superadmin@esaadhya.com",
                        reason: actionReason
                    };
                    break;
            }

            const response = await axiosInstance.post(endpoint, payload);

            if (response.data.success) {
                showSnackbar(
                    `Request ${actionType.toLowerCase()}d successfully!`,
                    "success"
                );
                setActionDialogOpen(false);
                fetchRequests(); // Reload requests
            } else {
                showSnackbar(response.data.message || "Action failed", "error");
            }
        } catch (error) {
            console.error("Error processing action:", error);
            showSnackbar("Error processing request", "error");
        } finally {
            setProcessing(false);
        }
    };

    // Show snackbar
    const showSnackbar = (message, severity = "success") => {
        setSnackbar({ open: true, message, severity });
    };

    // Format date
    const formatDate = (dateString) => {
        return format(new Date(dateString), "dd/MM/yyyy HH:mm");
    };

    // Get status counts
    const statusCounts = useMemo(() => {
        return {
            pending: requests.filter(r => r.status === 'PENDING').length,
            approved: requests.filter(r => r.status === 'APPROVED').length,
            denied: requests.filter(r => r.status === 'DENIED').length,
            revoked: requests.filter(r => r.status === 'REVOKED').length,
            total: requests.length
        };
    }, [requests]);

    // Get action button title
    const getActionTitle = () => {
        switch (actionType) {
            case "APPROVE": return "Approve Module Request";
            case "DENY": return "Deny Module Request";
            case "REVOKE": return "Revoke Module Access";
            case "REACTIVATE": return "Reactivate Module Access";
            default: return "Process Request";
        }
    };


    // Add this computed value for paginated data
    const paginatedRequests = useMemo(() => {
        const startIndex = page * rowsPerPage;
        return filteredRequests.slice(startIndex, startIndex + rowsPerPage);
    }, [filteredRequests, page, rowsPerPage]);

    // Add pagination handlers
    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0); // Reset to first page
    };

    // Reset page when filters change
    useEffect(() => {
        setPage(0);
    }, [searchTerm, statusFilter]);

    useEffect(() => {
        fetchRequests();
    }, [statusFilter]);

    useEffect(() => {
        applyFilters();
    }, [requests, searchTerm]);

    if (loading) {
        return (
            <Card sx={{ borderRadius: "16px", p: 4, textAlign: "center" }}>
                <CircularProgress sx={{ mb: 2 }} />
                <Typography>Loading module requests...</Typography>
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
                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                            {/* Circular gradient icon */}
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
                                <AdminPanelSettingsIcon sx={{ fontSize: "24px" }} />
                            </Box>

                            <Box>
                                <Typography
                                    variant="h5"
                                    fontWeight={600}
                                    color="#374151"
                                    sx={{ mb: 0.5 }}
                                >
                                    Module Access Management
                                </Typography>

                                {/* Status chips */}
                                <Box sx={{ display: "flex", gap: 1 }}>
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
                                    <Chip
                                        label={`Revoked: ${statusCounts.revoked}`}
                                        size="small"
                                        sx={{
                                            bgcolor: "#fff3e0",
                                            color: "#f57c00",
                                            fontWeight: 500,
                                            fontSize: "0.75rem",
                                            height: "20px"
                                        }}
                                    />
                                </Box>
                            </Box>
                        </Box>
                    }
                    subheader={
                        <Typography variant="body2" sx={{ color: "#6b7280", mt: 1, ml: 7 }}>
                            Complete module access management - Review, approve, and manage all school module requests
                        </Typography>
                    }
                    action={
                        <IconButton
                            onClick={handleRefresh}
                            disabled={refreshing}
                            sx={{
                                color: "#6b7280",
                                "&:hover": {
                                    backgroundColor: "rgba(107, 114, 128, 0.1)"
                                }
                            }}
                        >
                            {refreshing ? (
                                <CircularProgress size={20} sx={{ color: "#6b7280" }} />
                            ) : (
                                <RefreshIcon sx={{ fontSize: "20px" }} />
                            )}
                        </IconButton>
                    }
                    sx={{
                        padding: { xs: "24px", sm: "24px 32px" },
                        borderBottom: "1px solid #f3f4f6",
                    }}
                />

                {/* Filters */}
                <Box sx={{ p: 2, borderBottom: "1px solid #f3f4f6" }}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6} md={4}>
                            <TextField
                                placeholder="Search requests..."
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
                        <Grid item xs={12} sm={3} md={2}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Status</InputLabel>
                                <Select
                                    value={statusFilter}
                                    onChange={handleStatusFilterChange}
                                    label="Status"
                                    sx={{ borderRadius: "10px" }}
                                >
                                    <MenuItem value="ALL">All Status</MenuItem>
                                    <MenuItem value="PENDING">Pending</MenuItem>
                                    <MenuItem value="APPROVED">Approved</MenuItem>
                                    <MenuItem value="DENIED">Denied</MenuItem>
                                    <MenuItem value="REVOKED">Revoked</MenuItem>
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
                                            minWidth: "200px",
                                            borderRight: "1px solid #e2e8f0",
                                        }}
                                    >
                                        SCHOOL DETAILS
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
                                        MODULE
                                    </TableCell>
                                    <TableCell
                                        align="center"
                                        sx={{
                                            fontWeight: 600,
                                            color: "#64748b",
                                            fontSize: "13px",
                                            py: 2,
                                            minWidth: "100px",
                                            borderRight: "1px solid #e2e8f0",
                                        }}
                                    >
                                        ACTIVE STATUS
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
                                        REQUEST DATE
                                    </TableCell>
                                    <TableCell
                                        align="center"
                                        sx={{
                                            fontWeight: 600,
                                            color: "#64748b",
                                            fontSize: "13px",
                                            py: 2,
                                            width: "200px",
                                        }}
                                    >
                                        ACTIONS
                                    </TableCell>
                                </TableRow>
                            </TableHead>


                            <TableBody>

                                {/* {filteredRequests.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    alignItems: "center",
                                                    gap: 2,
                                                }}
                                            >
                                                <AssignmentIcon sx={{ fontSize: 48, color: "#94a3b8" }} />
                                                <Typography color="#64748b">No requests found</Typography>
                                            </Box>
                                        </TableCell>
                                    </TableRow> */}

                                {paginatedRequests.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                                            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                                                <AssignmentIcon sx={{ fontSize: 48, color: '#94a3b8' }} />
                                                <Typography color="#64748b">No requests found</Typography>
                                            </Box>
                                        </TableCell>
                                    </TableRow>

                                ) : (
                                    // filteredRequests.map((request, index) => (
                                    //     <TableRow
                                    //         key={request.id}
                                    //         hover
                                    //         sx={{
                                    //             transition: "all 0.2s ease",
                                    //             "&:hover": {
                                    //                 background: "#fef2f2 !important",
                                    //             },
                                    //         }}
                                    //     >

                                    paginatedRequests.map((request, index) => (
                                        <TableRow
                                            key={request.id}
                                            hover
                                            sx={{
                                                transition: 'all 0.2s ease',
                                                '&:hover': { background: '#fef2f2 !important' },
                                            }}
                                        >
                                            {/* <TableCell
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
                                                    {index + 1}
                                                </Box>
                                            </TableCell> */}

                                            {/* Serial Number - Adjusted for pagination */}
                                            <TableCell align="center" sx={{ py: 2, pl: 3, borderRight: '1px solid #e2e8f0' }}>
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        width: '36px',
                                                        height: '36px',
                                                        borderRadius: '8px',
                                                        background: '#f1f5f9',
                                                        color: '#64748b',
                                                        fontWeight: 600,
                                                        fontSize: '14px',
                                                        mx: 'auto',
                                                    }}
                                                >
                                                    {page * rowsPerPage + index + 1}
                                                </Box>
                                            </TableCell>

                                            <TableCell sx={{ py: 2, borderRight: '1px solid #e2e8f0' }}>
                                                <Box display="flex" alignItems="center" gap={2}>
                                                    <Avatar sx={{
                                                        width: 40,
                                                        height: 40,
                                                        borderRadius: '12px',
                                                        bgcolor: '#e3f2fd',
                                                        color: '#1976d2'
                                                    }}>
                                                        <SchoolIcon sx={{ fontSize: 20 }} />
                                                    </Avatar>
                                                    <Box>

                                                        <Typography
                                                            variant="body2"
                                                            fontWeight={600}
                                                            color="#334155"
                                                            sx={{
                                                                fontSize: '14px',
                                                                lineHeight: 1.4,
                                                                mb: 0.3
                                                            }}
                                                        >
                                                            {request.schoolName || 'N/A'}
                                                        </Typography>


                                                        <Typography
                                                            variant="caption"
                                                            color="#64748b"
                                                            sx={{
                                                                fontSize: '12px',
                                                                display: 'block',
                                                                lineHeight: 1.4,
                                                                mb: 0.2
                                                            }}
                                                        >
                                                            Reg: {request.schoolRegNumber}
                                                        </Typography>


                                                        <Typography
                                                            variant="caption"
                                                            // color="#94a3b8"
                                                            color="#64748b"
                                                            sx={{
                                                                fontSize: '12px',
                                                                display: 'block',
                                                                lineHeight: 1.4
                                                            }}
                                                        >
                                                            By: {request.requestedBy}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </TableCell>

                                            <TableCell
                                                align="center"
                                                sx={{
                                                    py: 2,
                                                    borderRight: "1px solid #e2e8f0",
                                                }}
                                            >
                                                <Chip
                                                    label={request.moduleCode}
                                                    size="small"
                                                    sx={{
                                                        backgroundColor: "#fef3c7",
                                                        color: "#d97706",
                                                        fontWeight: 600,
                                                    }}
                                                />
                                            </TableCell>

                                            <TableCell
                                                align="center"
                                                sx={{
                                                    py: 2,
                                                    borderRight: "1px solid #e2e8f0",
                                                }}
                                            >
                                                <StatusChip
                                                    status={request.status}
                                                    label={request.status}
                                                    size="small"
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
                                                {formatDate(request.requestedDate)}
                                            </TableCell>

                                            <TableCell align="center" sx={{ py: 2 }}>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        justifyContent: "center",
                                                        gap: 1,
                                                        flexWrap: "wrap",
                                                    }}
                                                >
                                                    <Tooltip title="View Details" arrow>
                                                        <ActionButton
                                                            variant="view"
                                                            size="small"
                                                            onClick={() => handleViewDetails(request)}
                                                        >
                                                            <VisibilityOutlinedIcon sx={{ fontSize: "18px" }} />
                                                        </ActionButton>
                                                    </Tooltip>

                                                    {request.status === "PENDING" && (
                                                        <>
                                                            <Tooltip title="Approve Request" arrow>
                                                                <ActionButton
                                                                    variant="approve"
                                                                    size="small"
                                                                    onClick={() => handleAction(request, "APPROVE")}
                                                                >
                                                                    <CheckCircleIcon sx={{ fontSize: "18px" }} />
                                                                </ActionButton>
                                                            </Tooltip>

                                                            <Tooltip title="Deny Request" arrow>
                                                                <ActionButton
                                                                    variant="deny"
                                                                    size="small"
                                                                    onClick={() => handleAction(request, "DENY")}
                                                                >
                                                                    <CancelIcon sx={{ fontSize: "18px" }} />
                                                                </ActionButton>
                                                            </Tooltip>
                                                        </>
                                                    )}

                                                    {request.status === "APPROVED" && (
                                                        <Tooltip title="Revoke Access" arrow>
                                                            <ActionButton
                                                                variant="revoke"
                                                                size="small"
                                                                onClick={() => handleAction(request, "REVOKE")}
                                                            >
                                                                <BlockIcon sx={{ fontSize: "18px" }} />
                                                            </ActionButton>
                                                        </Tooltip>
                                                    )}

                                                    {request.status === "REVOKED" && (
                                                        <Tooltip title="Reactivate Access" arrow>
                                                            <ActionButton
                                                                variant="restore"
                                                                size="small"
                                                                onClick={() => handleAction(request, "REACTIVATE")}
                                                            >
                                                                <RestoreIcon sx={{ fontSize: "18px" }} />
                                                            </ActionButton>
                                                        </Tooltip>
                                                    )}
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>



                        </Table>



                    </TableContainer>



                    {/* Modern Pagination */}
                    {filteredRequests.length > 0 && (
                        <Box
                            sx={{
                                display: 'flex',
                                flexDirection: { xs: 'column', sm: 'row' },
                                justifyContent: 'space-between',
                                alignItems: { xs: 'stretch', sm: 'center' },
                                px: 3,
                                py: 2.5,
                                borderTop: '1px solid #e2e8f0',
                                gap: 2,
                            }}
                        >
                            {/* Left Side - Rows per page */}
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 2,
                                    justifyContent: { xs: 'space-between', sm: 'flex-start' },
                                }}
                            >
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '14px', whiteSpace: 'nowrap' }}>
                                    Rows per page:
                                </Typography>
                                <Select
                                    value={rowsPerPage}
                                    onChange={handleChangeRowsPerPage}
                                    size="small"
                                    sx={{
                                        height: '36px',
                                        minWidth: '80px',
                                        fontSize: '14px',
                                        borderRadius: '8px',
                                        '& .MuiSelect-select': {
                                            py: 0.75,
                                        },
                                    }}
                                >
                                    {[5, 10, 25, 50].map((option) => (
                                        <MenuItem key={option} value={option} sx={{ fontSize: '14px' }}>
                                            {option}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </Box>

                            {/* Center - Page info */}
                            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '14px' }}>
                                    {page * rowsPerPage + 1}-{Math.min((page + 1) * rowsPerPage, filteredRequests.length)} of{' '}
                                    {filteredRequests.length}
                                </Typography>
                            </Box>

                            {/* Right Side - Navigation buttons */}
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1,
                                    justifyContent: { xs: 'center', sm: 'flex-end' },
                                }}
                            >
                                {/* First Page Button */}
                                <IconButton
                                    disabled={page === 0}
                                    onClick={(e) => handleChangePage(e, 0)}
                                    size="small"
                                    sx={{
                                        color: page === 0 ? '#cbd5e1' : '#64748b',
                                        '&:hover': {
                                            backgroundColor: page === 0 ? 'transparent' : '#f1f5f9',
                                        },
                                        width: '36px',
                                        height: '36px',
                                    }}
                                >
                                    <Tooltip title="First Page" arrow>
                                        <Box component="span" sx={{ display: 'flex', alignItems: 'center' }}>
                                            <ChevronLeftIcon fontSize="small" />
                                            <ChevronLeftIcon fontSize="small" sx={{ ml: -1.5 }} />
                                        </Box>
                                    </Tooltip>
                                </IconButton>

                                {/* Previous Page Button */}
                                <IconButton
                                    disabled={page === 0}
                                    onClick={(e) => handleChangePage(e, page - 1)}
                                    size="small"
                                    sx={{
                                        color: page === 0 ? '#cbd5e1' : '#64748b',
                                        '&:hover': {
                                            backgroundColor: page === 0 ? 'transparent' : '#f1f5f9',
                                        },
                                        width: '36px',
                                        height: '36px',
                                    }}
                                >
                                    <Tooltip title="Previous Page" arrow>
                                        <ChevronLeftIcon fontSize="small" />
                                    </Tooltip>
                                </IconButton>

                                {/* Page Numbers */}
                                <Box sx={{ display: 'flex', gap: 0.5, mx: 1 }}>
                                    {Array.from({ length: Math.ceil(filteredRequests.length / rowsPerPage) })
                                        .map((_, index) => {
                                            const totalPages = Math.ceil(filteredRequests.length / rowsPerPage);
                                            const currentPage = page;

                                            // Show first page, last page, current page, and adjacent pages
                                            if (
                                                index === 0 ||
                                                index === totalPages - 1 ||
                                                (index >= currentPage - 1 && index <= currentPage + 1)
                                            ) {
                                                return (
                                                    <IconButton
                                                        key={index}
                                                        onClick={(e) => handleChangePage(e, index)}
                                                        size="small"
                                                        sx={{
                                                            minWidth: '36px',
                                                            height: '36px',
                                                            borderRadius: '8px',
                                                            fontSize: '14px',
                                                            fontWeight: 600,
                                                            background: page === index ? 'linear-gradient(135deg, #f06d24, #d43a82)' : 'transparent',
                                                            color: page === index ? '#fff' : '#64748b',
                                                            '&:hover': {
                                                                backgroundColor: page === index ? 'linear-gradient(135deg, #e55b1d, #c13576)' : '#f1f5f9',
                                                            },
                                                        }}
                                                    >
                                                        {index + 1}
                                                    </IconButton>
                                                );
                                            } else if (index === currentPage - 2 || index === currentPage + 2) {
                                                return (
                                                    <Box key={index} sx={{ display: 'flex', alignItems: 'center', px: 1 }}>
                                                        <Typography variant="body2" sx={{ color: '#cbd5e1' }}>
                                                            ...
                                                        </Typography>
                                                    </Box>
                                                );
                                            }
                                            return null;
                                        })
                                        .filter(Boolean)}
                                </Box>

                                {/* Next Page Button */}
                                <IconButton
                                    disabled={page >= Math.ceil(filteredRequests.length / rowsPerPage) - 1}
                                    onClick={(e) => handleChangePage(e, page + 1)}
                                    size="small"
                                    sx={{
                                        color: page >= Math.ceil(filteredRequests.length / rowsPerPage) - 1 ? '#cbd5e1' : '#64748b',
                                        '&:hover': {
                                            backgroundColor:
                                                page >= Math.ceil(filteredRequests.length / rowsPerPage) - 1 ? 'transparent' : '#f1f5f9',
                                        },
                                        width: '36px',
                                        height: '36px',
                                    }}
                                >
                                    <Tooltip title="Next Page" arrow>
                                        <ChevronRightIcon fontSize="small" />
                                    </Tooltip>
                                </IconButton>

                                {/* Last Page Button */}
                                <IconButton
                                    disabled={page >= Math.ceil(filteredRequests.length / rowsPerPage) - 1}
                                    onClick={(e) => handleChangePage(e, Math.ceil(filteredRequests.length / rowsPerPage) - 1)}
                                    size="small"
                                    sx={{
                                        color: page >= Math.ceil(filteredRequests.length / rowsPerPage) - 1 ? '#cbd5e1' : '#64748b',
                                        '&:hover': {
                                            backgroundColor:
                                                page >= Math.ceil(filteredRequests.length / rowsPerPage) - 1 ? 'transparent' : '#f1f5f9',
                                        },
                                        width: '36px',
                                        height: '36px',
                                    }}
                                >
                                    <Tooltip title="Last Page" arrow>
                                        <Box component="span" sx={{ display: 'flex', alignItems: 'center' }}>
                                            <ChevronRightIcon fontSize="small" />
                                            <ChevronRightIcon fontSize="small" sx={{ ml: -1.5 }} />
                                        </Box>
                                    </Tooltip>
                                </IconButton>
                            </Box>
                        </Box>
                    )}




                </CardContent>
            </Card>

            {/* View Details Dialog - Same as before */}
            {/* Modern View Details Dialog */}
            <Dialog
                open={viewDialogOpen}
                onClose={() => setViewDialogOpen(false)}
                maxWidth="lg"
                fullWidth
                PaperProps={{
                    sx: (theme) => ({
                        borderRadius: '20px',
                        p: { xs: 2, sm: 4 },
                        mx: { xs: 2, sm: 'auto' },
                        boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                        border: '1px solid rgba(0, 0, 0, 0.05)',
                        backgroundColor: 'rgba(255,255,255,0.98)',
                        backdropFilter: 'blur(6px)',
                    }),
                }}
            >
                {selectedRequest && (
                    <>
                        <DialogTitle sx={{ pb: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <Typography
                                variant="h6"
                                component="span"
                                fontWeight={700}
                                color="#1e293b"
                                sx={{ fontSize: '1.25rem' }}
                            >
                                Module Request Details
                            </Typography>
                            <IconButton
                                size="small"
                                onClick={() => setViewDialogOpen(false)}
                                sx={{
                                    color: '#94a3b8',
                                    '&:hover': {
                                        backgroundColor: 'rgba(148, 163, 184, 0.08)',
                                    },
                                }}
                            >
                                <CloseIcon fontSize="small" />
                            </IconButton>
                        </DialogTitle>

                        <DialogContent sx={{ pt: 4, pb: 3, overflowY: 'auto' }}>
                            {/* Header with School Icon and Status */}
                            <Box
                                sx={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    mb: 5,
                                    mt: 2,
                                    textAlign: 'center',
                                }}
                            >
                                <Avatar
                                    sx={{
                                        width: 100,
                                        height: 100,
                                        mb: 2.5,
                                        borderRadius: '50%',
                                        bgcolor: 'rgba(30, 136, 229, 0.15)',
                                        color: '#1E88E5',
                                        boxShadow: '0 0 0 4px rgba(30, 136, 229, 0.15)',
                                    }}
                                >
                                    <SchoolIcon sx={{ fontSize: 48 }} />
                                </Avatar>

                                <Typography variant="h5" fontWeight={700} color="#1e293b" sx={{ fontSize: { xs: '1.3rem', sm: '1.6rem' }, mb: 1 }}>
                                    {selectedRequest.schoolName || 'School Name Not Available'}
                                </Typography>

                                <StatusChip
                                    status={selectedRequest.status}
                                    label={selectedRequest.status}
                                    size="medium"
                                    sx={{
                                        fontSize: '14px',
                                        height: '32px',
                                        px: 2,
                                    }}
                                />
                            </Box>

                            {/* <Divider sx={{ mb: 4, opacity: 0.6 }} /> */}

                            {/* SCHOOL INFORMATION SECTION */}
                            <Box sx={{ mb: 5 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: 13,
                                            textTransform: 'uppercase',
                                            letterSpacing: 1,
                                            color: '#64748B',
                                        }}
                                    >
                                        <SchoolIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                                        School Information
                                    </Typography>
                                    <Divider sx={{ flexGrow: 1 }} />
                                </Box>

                                <Box
                                    sx={{
                                        display: 'grid',
                                        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                                        gap: 3,
                                    }}
                                >
                                    {[
                                        {
                                            icon: <SchoolIcon sx={{ fontSize: 28 }} />,
                                            label: 'School Name',
                                            value: selectedRequest.schoolName || 'N/A',
                                            color: 'linear-gradient(135deg, #e0f7fa, #ffffff)',
                                        },
                                        {
                                            icon: <BadgeIcon sx={{ fontSize: 28 }} />,
                                            label: 'Registration Number',
                                            value: selectedRequest.schoolRegNumber,
                                            color: 'linear-gradient(135deg, #fce4ec, #ffffff)',
                                        },
                                        {
                                            icon: <PersonIcon sx={{ fontSize: 28 }} />,
                                            label: 'Requested By',
                                            value: selectedRequest.requestedBy,
                                            color: 'linear-gradient(135deg, #f3e5f5, #ffffff)',
                                        },
                                        {
                                            icon: <AssignmentIcon sx={{ fontSize: 28 }} />,
                                            label: 'Request Type',
                                            value: selectedRequest.requestType,
                                            color: 'linear-gradient(135deg, #e8f5e9, #ffffff)',
                                        },
                                    ].map((item, index) => (
                                        <Paper
                                            key={index}
                                            sx={{
                                                p: 3,
                                                borderRadius: '20px',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                background: item.color,
                                                border: '1px solid rgba(226, 232, 240, 0.6)',
                                                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    transform: 'translateY(-4px)',
                                                    boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
                                                },
                                            }}
                                        >
                                            <Box sx={{ color: '#4b5563', mb: 1.5 }}>{item.icon}</Box>
                                            <Typography variant="body2" color="#475569" fontWeight={500} gutterBottom>
                                                {item.label}
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                color="#0f172a"
                                                fontWeight={600}
                                                sx={{
                                                    wordWrap: 'break-word',
                                                    overflowWrap: 'anywhere',
                                                    textAlign: 'center',
                                                }}
                                            >
                                                {item.value}
                                            </Typography>
                                        </Paper>
                                    ))}
                                </Box>
                            </Box>

                            {/* MODULE INFORMATION SECTION */}
                            <Box sx={{ mb: 5 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: 13,
                                            textTransform: 'uppercase',
                                            letterSpacing: 1,
                                            color: '#64748B',
                                        }}
                                    >
                                        <AdminPanelSettingsIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                                        Module Information
                                    </Typography>
                                    <Divider sx={{ flexGrow: 1 }} />
                                </Box>

                                <Box
                                    sx={{
                                        display: 'grid',
                                        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                                        gap: 3,
                                    }}
                                >
                                    {[
                                        {
                                            icon: <AdminPanelSettingsIcon sx={{ fontSize: 28 }} />,
                                            label: 'Module Code',
                                            value: selectedRequest.moduleCode,
                                            color: 'linear-gradient(135deg, #fff3e0, #ffffff)',
                                        },
                                        {
                                            icon: <PendingActionsIcon sx={{ fontSize: 28 }} />,
                                            label: 'Current Status',
                                            value: selectedRequest.status,
                                            color: 'linear-gradient(135deg, #e3f2fd, #ffffff)',
                                        },
                                    ].map((item, index) => (
                                        <Paper
                                            key={index}
                                            sx={{
                                                p: 3,
                                                borderRadius: '20px',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                background: item.color,
                                                border: '1px solid rgba(226, 232, 240, 0.6)',
                                                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    transform: 'translateY(-4px)',
                                                    boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
                                                },
                                            }}
                                        >
                                            <Box sx={{ color: '#4b5563', mb: 1.5 }}>{item.icon}</Box>
                                            <Typography variant="body2" color="#475569" fontWeight={500} gutterBottom>
                                                {item.label}
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                color="#0f172a"
                                                fontWeight={600}
                                                sx={{
                                                    wordWrap: 'break-word',
                                                    overflowWrap: 'anywhere',
                                                    textAlign: 'center',
                                                }}
                                            >
                                                {item.value}
                                            </Typography>
                                        </Paper>
                                    ))}
                                </Box>
                            </Box>

                            {/* REQUEST TIMELINE SECTION */}
                            <Box sx={{ mb: 3 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: 13,
                                            textTransform: 'uppercase',
                                            letterSpacing: 1,
                                            color: '#64748B',
                                        }}
                                    >
                                        <PendingActionsIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                                        Request Timeline & Actions
                                    </Typography>
                                    <Divider sx={{ flexGrow: 1 }} />
                                </Box>

                                <Box
                                    sx={{
                                        display: 'grid',
                                        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                                        gap: 3,
                                    }}
                                >
                                    {[
                                        {
                                            icon: <PendingActionsIcon sx={{ fontSize: 28 }} />,
                                            label: 'Requested Date',
                                            value: formatDate(selectedRequest.requestedDate),
                                            color: 'linear-gradient(135deg, #fce4ec, #ffffff)',
                                            show: true,
                                        },
                                        {
                                            icon: <CheckCircleIcon sx={{ fontSize: 28 }} />,
                                            label: 'Reviewed Date',
                                            value: selectedRequest.reviewedDate ? formatDate(selectedRequest.reviewedDate) : 'Not Reviewed',
                                            color: 'linear-gradient(135deg, #e8f5e9, #ffffff)',
                                            show: selectedRequest.reviewedDate,
                                        },
                                        {
                                            icon: <PersonIcon sx={{ fontSize: 28 }} />,
                                            label: 'Reviewed By',
                                            value: selectedRequest.reviewedBy || 'N/A',
                                            color: 'linear-gradient(135deg, #e3f2fd, #ffffff)',
                                            show: selectedRequest.reviewedBy,
                                        },
                                    ]
                                        .filter((item) => item.show)
                                        .map((item, index) => (
                                            <Paper
                                                key={index}
                                                sx={{
                                                    p: 3,
                                                    borderRadius: '20px',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    alignItems: 'center',
                                                    background: item.color,
                                                    border: '1px solid rgba(226, 232, 240, 0.6)',
                                                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                                                    transition: 'all 0.3s ease',
                                                    '&:hover': {
                                                        transform: 'translateY(-4px)',
                                                        boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
                                                    },
                                                }}
                                            >
                                                <Box sx={{ color: '#4b5563', mb: 1.5 }}>{item.icon}</Box>
                                                <Typography variant="body2" color="#475569" fontWeight={500} gutterBottom>
                                                    {item.label}
                                                </Typography>
                                                <Typography
                                                    variant="body1"
                                                    color="#0f172a"
                                                    fontWeight={600}
                                                    sx={{
                                                        wordWrap: 'break-word',
                                                        overflowWrap: 'anywhere',
                                                        textAlign: 'center',
                                                    }}
                                                >
                                                    {item.value}
                                                </Typography>
                                            </Paper>
                                        ))}

                                    {/* Approval/Denial Reason - Full Width */}
                                    {(selectedRequest.approvalReason || selectedRequest.denialReason) && (
                                        <Paper
                                            sx={{
                                                p: 3,
                                                borderRadius: '20px',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                background: selectedRequest.approvalReason
                                                    ? 'linear-gradient(135deg, #e8f5e9, #ffffff)'
                                                    : 'linear-gradient(135deg, #ffebee, #ffffff)',
                                                border: '1px solid rgba(226, 232, 240, 0.6)',
                                                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                                                transition: 'all 0.3s ease',
                                                gridColumn: { xs: '1', sm: '1 / -1' },
                                                '&:hover': {
                                                    transform: 'translateY(-4px)',
                                                    boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
                                                },
                                            }}
                                        >
                                            <Box sx={{ color: '#4b5563', mb: 1.5 }}>
                                                {selectedRequest.approvalReason ? (
                                                    <CheckCircleIcon sx={{ fontSize: 28 }} />
                                                ) : (
                                                    <CancelIcon sx={{ fontSize: 28 }} />
                                                )}
                                            </Box>
                                            <Typography variant="body2" color="#475569" fontWeight={500} gutterBottom>
                                                {selectedRequest.approvalReason ? 'Approval Reason' : 'Denial/Revoke Reason'}
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                color="#0f172a"
                                                fontWeight={600}
                                                sx={{
                                                    wordWrap: 'break-word',
                                                    overflowWrap: 'anywhere',
                                                    textAlign: 'center',
                                                }}
                                            >
                                                {selectedRequest.approvalReason || selectedRequest.denialReason}
                                            </Typography>
                                        </Paper>
                                    )}
                                </Box>
                            </Box>
                        </DialogContent>

                        <DialogActions sx={{ px: 4, pb: 3, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 2 }}>
                            <Button
                                variant="outlined"
                                onClick={() => setViewDialogOpen(false)}
                                sx={{
                                    borderRadius: '10px',
                                    textTransform: 'none',
                                    fontWeight: 600,
                                    px: 4,
                                    py: 1.2,
                                    minWidth: 140,
                                    borderColor: '#e2e8f0',
                                    color: '#475569',
                                    boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
                                    '&:hover': {
                                        backgroundColor: '#f8fafc',
                                        borderColor: '#cbd5e1',
                                        boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
                                    },
                                }}
                            >
                                Close
                            </Button>
                        </DialogActions>
                    </>
                )}
            </Dialog>

            {/* Action Dialog */}
            <Dialog
                open={actionDialogOpen}
                onClose={() => setActionDialogOpen(false)}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: { borderRadius: "20px", p: 2 }
                }}
            >
                <DialogTitle>
                    <Typography variant="h6" fontWeight={600}>
                        {getActionTitle()}
                    </Typography>
                </DialogTitle>

                <DialogContent>
                    {selectedRequest && (
                        <Box>
                            <Alert
                                severity={
                                    actionType === "APPROVE" || actionType === "REACTIVATE" ? "success" :
                                        actionType === "DENY" || actionType === "REVOKE" ? "warning" : "info"
                                }
                                sx={{ mb: 3 }}
                            >
                                {/* <Typography variant="body2">
                                    You are about to <strong>{actionType.toLowerCase()}</strong> the module{" "}
                                    <strong>{selectedRequest.moduleCode}</strong> for school{" "}
                                    <strong>{selectedRequest.schoolRegNumber}</strong>.
                                </Typography> */}

                                <Typography variant="body2">
                                    You are about to <strong>{actionType.toLowerCase()}</strong> the module{' '}
                                    <strong>{selectedRequest.moduleCode}</strong> for school{' '}
                                    <strong>{selectedRequest.schoolName || selectedRequest.schoolRegNumber}</strong>.
                                </Typography>

                            </Alert>

                            <TextField
                                fullWidth
                                multiline
                                rows={4}
                                label={`Reason for ${actionType.toLowerCase()}ing`}
                                value={actionReason}
                                onChange={(e) => setActionReason(e.target.value)}
                                placeholder={`Please provide a detailed reason for ${actionType.toLowerCase()}ing this request...`}
                                sx={{ borderRadius: "12px" }}
                            />
                        </Box>
                    )}
                </DialogContent>

                <DialogActions sx={{ p: 3, gap: 2 }}>
                    <Button
                        variant="outlined"
                        onClick={() => setActionDialogOpen(false)}
                        disabled={processing}
                        sx={{ borderRadius: "10px" }}
                    >
                        Cancel
                    </Button>
                    <GradientButton
                        onClick={handleProcessAction}
                        disabled={processing || !actionReason.trim()}
                        startIcon={processing ? <CircularProgress size={16} /> : null}
                    >
                        {processing ? "Processing..." : `${actionType} Request`}
                    </GradientButton>
                </DialogActions>
            </Dialog>

            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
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

export default SuperAdminModuleRequests;
