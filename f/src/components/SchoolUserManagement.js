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
    Zoom,
    Grid,
    Snackbar,
    Alert,
    CircularProgress,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Switch,
    FormControlLabel,
    Autocomplete,
} from "@mui/material";
import { format } from "date-fns";

// Icons
import SearchIcon from "@mui/icons-material/Search";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import CloseIcon from "@mui/icons-material/Close";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import PendingIcon from "@mui/icons-material/Pending";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import RefreshIcon from "@mui/icons-material/Refresh";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { styled } from "@mui/system";

import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import SchoolIcon from "@mui/icons-material/School";
import GroupIcon from "@mui/icons-material/Group";

import PendingActionsIcon from "@mui/icons-material/PendingActions";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";

import LocationOnIcon from "@mui/icons-material/LocationOn";
import BorderColorIcon from "@mui/icons-material/BorderColor";

import ToggleOnIcon from "@mui/icons-material/ToggleOn";
import ToggleOffIcon from "@mui/icons-material/ToggleOff";

import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import axiosInstance from "../services/axiosInterceptor";
import { useAuth } from "../contexts/AuthContext";

// import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";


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
    ...(status === "active" && {
        backgroundColor: "#dcfce7",
        color: "#166534",
    }),
    ...(status === "inactive" && {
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
    ...(variant === "edit" && {
        color: "#FF8C00",
        backgroundColor: "#FFF3E0",
        boxShadow: "0 2px 6px rgba(255, 140, 0, 0.15)",
        "&:hover": {
            backgroundColor: "#FFE0B2",
            transform: "translateY(-2px)",
            boxShadow: "0 4px 10px rgba(255, 140, 0, 0.25)",
        },
    }),
    ...(variant === "delete" && {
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

// const SchoolUserManagement = ({ schoolRegNumber = "REG123" }) => {
const SchoolUserManagement = () => {

    const { profileData } = useAuth();
    const schoolRegNumber = profileData?.schoolRegNumber;
    const schoolId = profileData?.id;

    console.log(profileData, "AAAAAAAAAA");


    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    // State management
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [availableRoles, setAvailableRoles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
    const [selectedUser, setSelectedUser] = useState(null);
    const [viewDialogOpen, setViewDialogOpen] = useState(false);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [statusConfirmDialogOpen, setStatusConfirmDialogOpen] = useState(false); // ✅ NEW
    const [pendingStatusChange, setPendingStatusChange] = useState(null); // ✅ NEW
    const [editingRoles, setEditingRoles] = useState([]);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [refreshing, setRefreshing] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);

    // ✅ NEW: State for deactivation reason
    const [deactivationReason, setDeactivationReason] = useState("");
    const [reasonError, setReasonError] = useState("");

    // Snackbar state
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    // Fetch users data
    // const fetchUsers = async () => {
    //     try {

    //         if (!schoolRegNumber) return;

    //         setLoading(true);

    //         const response = await axiosInstance.get(
    //             `/api/user/school/${schoolRegNumber}`
    //         );

    //         if (response.data["http-status"] === "OK" && response.data.data) {
    //             const userData = response.data.data.map(user => ({
    //                 id: user.id,
    //                 fullName: user.fullName || user.full_name,
    //                 username: user.username,
    //                 email: user.email,
    //                 contactNumber: user.contactNumber || user.contact_number,
    //                 gender: user.gender,
    //                 dateOfBirth: user.dateOfBirth || user.date_of_birth,
    //                 occupation: user.occupation,
    //                 roles: user.roles || [],
    //                 schoolSelected: user.schoolSelected || user.school_selected,
    //                 schoolRegNumber: user.schoolRegNumber || user.school_reg_number,
    //                 country: user.country,
    //                 state: user.state,
    //                 district: user.district,
    //                 cityOrMandal: user.cityOrMandal || user.city_or_mandal,
    //                 street: user.street,
    //                 houseNumber: user.houseNumber || user.house_number,
    //                 address: user.address,
    //                 signatureBase64: user.signatureBase64 || user.signature_base64,
    //                 signatureFilename: user.signatureFilename || user.signature_filename,
    //                 signatureFileSize: user.signatureFileSize || user.signature_file_size,
    //                 status: user.userActiveStatus || user.user_active_status ? "active" : "pending",
    //                 registrationDate: user.registrationDate || user.registration_date,
    //             }));

    //             setUsers(userData);
    //             setFilteredUsers(userData);
    //         }
    //     } catch (error) {
    //         console.error("Error fetching users:", error);
    //         setSnackbar({
    //             open: true,
    //             message: "Error fetching user data",
    //             severity: "error",
    //         });
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    // Fetch users data
    const fetchUsers = async () => {
        try {
            // ✅ Use schoolId instead of schoolRegNumber
            if (!schoolId) {
                console.error("School ID not found");
                return;
            }

            setLoading(true);

            // ✅ Fetch by schoolId (MongoDB ObjectId)
            const response = await axiosInstance.get(
                `/api/user/school/id/${schoolId}`
            );

            if (response.data["http-status"] === "OK" && response.data.data) {
                const userData = response.data.data.map(user => ({
                    id: user.id,
                    fullName: user.fullName || user.full_name,
                    username: user.username,
                    email: user.email,
                    contactNumber: user.contactNumber || user.contact_number,
                    gender: user.gender,
                    dateOfBirth: user.dateOfBirth || user.date_of_birth,
                    occupation: user.occupation,
                    roles: user.roles || [],
                    schoolSelected: user.schoolSelected || user.school_selected,
                    schoolRegNumber: user.schoolRegNumber || user.school_reg_number,
                    country: user.country,
                    state: user.state,
                    district: user.district,
                    cityOrMandal: user.cityOrMandal || user.city_or_mandal,
                    street: user.street,
                    houseNumber: user.houseNumber || user.house_number,
                    address: user.address,
                    signatureBase64: user.signatureBase64 || user.signature_base64,
                    signatureFilename: user.signatureFilename || user.signature_filename,
                    signatureFileSize: user.signatureFileSize || user.signature_file_size,
                    status: user.userActiveStatus || user.user_active_status ? "active" : "pending",
                    registrationDate: user.registrationDate || user.registration_date,
                }));

                setUsers(userData);
                setFilteredUsers(userData);
            }
        } catch (error) {
            console.error("Error fetching users:", error);
            setSnackbar({
                open: true,
                message: "Error fetching user data",
                severity: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    // Fetch roles
    const fetchRoles = async () => {
        try {
            const response = await axiosInstance.get('/api/user/roles');

            if (response.data["http-status"] === "OK" && response.data.data) {
                setAvailableRoles(response.data.data.map(role => ({
                    label: role.roleName,
                    value: role.roleCode
                })));
            }
        } catch (error) {
            console.error('Error loading roles:', error);
        }
    };

    // Handle refresh
    const handleRefresh = async () => {
        setRefreshing(true);
        await fetchUsers();
        setRefreshing(false);
        setSnackbar({
            open: true,
            message: "User records refreshed successfully",
            severity: "success",
        });
    };

    // Apply filters and sorting
    const applyFilters = (
        usersData = users,
        term = searchTerm,
        status = statusFilter
    ) => {
        let result = [...usersData];

        if (term.trim() !== "") {
            result = result.filter(
                (user) =>
                    user.fullName.toLowerCase().includes(term.toLowerCase()) ||
                    user.email.toLowerCase().includes(term.toLowerCase()) ||
                    user.username.toLowerCase().includes(term.toLowerCase())
            );
        }

        if (status !== "All") {
            result = result.filter((user) => user.status === status.toLowerCase());
        }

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

        setFilteredUsers(result);
    };

    // Handle search
    const handleSearch = (e) => {
        const term = e.target.value;
        setSearchTerm(term);
        setPage(0);
        applyFilters(users, term, statusFilter);
    };

    // Handle filter changes
    const handleStatusFilterChange = (event) => {
        const status = event.target.value;
        setStatusFilter(status);
        setPage(0);
        applyFilters(users, searchTerm, status);
    };

    // Handle sorting
    const requestSort = (key) => {
        let direction = "ascending";
        if (sortConfig.key === key && sortConfig.direction === "ascending") {
            direction = "descending";
        }
        setSortConfig({ key, direction });

        const sortedData = [...filteredUsers].sort((a, b) => {
            if (a[key] < b[key]) {
                return direction === "ascending" ? -1 : 1;
            }
            if (a[key] > b[key]) {
                return direction === "ascending" ? 1 : -1;
            }
            return 0;
        });
        setFilteredUsers(sortedData);
    };

    // Handle view details
    const handleViewDetails = (user) => {
        setSelectedUser(user);
        setViewDialogOpen(true);
    };

    // Handle edit roles
    const handleEditRoles = (user) => {
        setSelectedUser(user);
        setEditingRoles(
            user.roles.map(roleCode => {
                const role = availableRoles.find(r => r.value === roleCode);
                return role || { label: roleCode, value: roleCode };
            })
        );
        setEditDialogOpen(true);
    };

    // ✅ UPDATED: Open confirmation dialog when switch is clicked
    const handleStatusToggleClick = (user) => {
        setPendingStatusChange(user);
        setStatusConfirmDialogOpen(true);
    };
    // ✅ UPDATED: Actual status toggle with confirmation and reason
    const handleStatusToggle = async () => {
        if (!pendingStatusChange) return;

        const userId = pendingStatusChange.id;
        const currentStatus = pendingStatusChange.status;
        const isActivating = currentStatus !== 'active';

        // Validate deactivation reason if deactivating
        if (!isActivating && (!deactivationReason || deactivationReason.trim().length < 10)) {
            setReasonError("Deactivation reason must be at least 10 characters");
            return;
        }

        try {
            setActionLoading(true);

            // Build API URL with reason parameter for deactivation
            let url = `/api/user/update-user-status/${userId}?isActive=${isActivating}`;
            if (!isActivating && deactivationReason) {
                url += `&deactivationReason=${encodeURIComponent(deactivationReason.trim())}`;
            }

            const response = await axiosInstance.put(url);

            if (response.data["http-status"] === "OK" && response.data.data) {
                const newStatus = isActivating ? 'active' : 'pending';

                const updatedUsers = users.map(user =>
                    user.id === userId
                        ? { ...user, status: newStatus }
                        : user
                );

                setUsers(updatedUsers);
                applyFilters(updatedUsers, searchTerm, statusFilter);

                setSnackbar({
                    open: true,
                    message: response.data.message || `User ${isActivating ? 'activated' : 'deactivated'} successfully`,
                    severity: "success",
                });
            }
        } catch (error) {
            console.error('Error updating user status:', error);
            setSnackbar({
                open: true,
                message: error.response?.data?.message || 'Error updating user status',
                severity: "error",
            });
        } finally {
            setActionLoading(false);
            setStatusConfirmDialogOpen(false);
            setPendingStatusChange(null);
            setDeactivationReason("");
            setReasonError("");
        }
    };

    // ✅ UPDATED: Cancel status change and clear reason
    const handleCancelStatusChange = () => {
        setStatusConfirmDialogOpen(false);
        setPendingStatusChange(null);
        setDeactivationReason("");
        setReasonError("");
    };

    // ✅ NEW: Handle reason change with validation
    const handleReasonChange = (e) => {
        const value = e.target.value;
        setDeactivationReason(value);

        if (value.trim().length < 10) {
            setReasonError("Deactivation reason must be at least 10 characters");
        } else if (value.trim().length > 500) {
            setReasonError("Deactivation reason cannot exceed 500 characters");
        } else {
            setReasonError("");
        }
    };

    // Handle role update
    const handleRoleUpdate = async () => {
        try {
            setActionLoading(true);
            const roleValues = editingRoles.map(role => role.value);

            const response = await axiosInstance.put(
                `/api/user/update-user-roles/${selectedUser.id}`,
                roleValues
            );

            if (response.data["http-status"] === "OK") {
                const updatedUsers = users.map(user =>
                    user.id === selectedUser.id
                        ? { ...user, roles: roleValues }
                        : user
                );

                setUsers(updatedUsers);
                applyFilters(updatedUsers, searchTerm, statusFilter);

                setEditDialogOpen(false);
                setSnackbar({
                    open: true,
                    message: 'User roles updated successfully',
                    severity: "success",
                });
            }
        } catch (error) {
            console.error('Error updating user roles:', error);
            setSnackbar({
                open: true,
                message: 'Error updating user roles',
                severity: "error",
            });
        } finally {
            setActionLoading(false);
        }
    };

    // Handle delete user
    const handleDeleteUser = async () => {
        try {
            setActionLoading(true);
            const response = await axiosInstance.delete(`/api/user/delete-user/${selectedUser.id}`);

            if (response.data["http-status"] === "OK") {
                const updatedUsers = users.filter(user => user.id !== selectedUser.id);
                setUsers(updatedUsers);
                applyFilters(updatedUsers, searchTerm, statusFilter);

                setDeleteDialogOpen(false);
                setSnackbar({
                    open: true,
                    message: 'User deleted successfully',
                    severity: "success",
                });
            }
        } catch (error) {
            console.error('Error deleting user:', error);
            setSnackbar({
                open: true,
                message: 'Error deleting user',
                severity: "error",
            });
        } finally {
            setActionLoading(false);
        }
    };

    // Pagination
    const paginatedUsers = useMemo(() => {
        const startIndex = page * rowsPerPage;
        return filteredUsers.slice(startIndex, startIndex + rowsPerPage);
    }, [filteredUsers, page, rowsPerPage]);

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
            total: users.length,
            pending: users.filter(u => u.status === 'pending').length,
            active: users.filter(u => u.status === 'active').length,
        };
    }, [users]);

    // Handle snackbar close
    const handleCloseSnackbar = () => {
        setSnackbar(prev => ({ ...prev, open: false }));
    };

    // Get role chips
    const getRoleChips = (roles) => {
        return roles.map(roleCode => {
            const role = availableRoles.find(r => r.value === roleCode);
            return (
                <Chip
                    key={roleCode}
                    label={role ? role.label : roleCode}
                    size="small"
                    variant="outlined"
                    sx={{
                        margin: '2px',
                        fontSize: '0.75rem',
                        backgroundColor: "#f1f5f9",
                        borderColor: "#e2e8f0"
                    }}
                />
            );
        });
    };

    // useEffect(() => {
    //     fetchUsers();
    //     fetchRoles();
    // }, [schoolRegNumber]);

    useEffect(() => {
        fetchUsers();
        fetchRoles();
    }, [schoolId]);


    useEffect(() => {
        applyFilters();
    }, [users, searchTerm, statusFilter]);

    // if (!schoolRegNumber) {
    //     return <div>Loading school data...</div>;
    // }

    if (!schoolId) {
        return <div>Loading school data...</div>;
    }

    if (loading) {
        return (
            <Card sx={{ borderRadius: "16px", p: 4, textAlign: "center" }}>
                <CircularProgress sx={{ mb: 2 }} />
                <Typography>Loading user records...</Typography>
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
                                    {/* Circular gradient icon matching your exact colors */}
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
                                            boxShadow: "0 4px 12px rgba(99, 102, 241, 0.3)",
                                        }}
                                    >
                                        <GroupIcon sx={{ fontSize: "24px" }} />
                                    </Box>

                                    <Box>
                                        <Typography
                                            variant="h5"
                                            fontWeight={600}
                                            color="#374151"
                                            sx={{ mb: 0.5 }}
                                        >
                                            User Management
                                        </Typography>

                                        {/* Status chips matching your exact style */}
                                        <Box sx={{ display: "flex", gap: 1 }}>
                                            <Chip
                                                label={`Total: ${statusCounts.total}`}
                                                size="small"
                                                sx={{
                                                    bgcolor: "#f3f4f6",
                                                    color: "#6b7280",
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
                                                    color: "#f59e0b",
                                                    fontWeight: 500,
                                                    fontSize: "0.75rem",
                                                    height: "20px"
                                                }}
                                            />
                                            <Chip
                                                label={`Active: ${statusCounts.active}`}
                                                size="small"
                                                sx={{
                                                    bgcolor: "#d1fae5",
                                                    color: "#10b981",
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
                        <Typography variant="body2" sx={{ color: "#6b7280", mt: 1, ml: 7 }}>
                            Manage users for School Registration. The users will be filtered by school access permissions.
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
                <Box sx={{ p: 2, borderBottom: "1px solid #f1f5f9" }}>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <TextField
                                placeholder="Search users..."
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
                                    <MenuItem value="Active">Active</MenuItem>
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
                                            onClick={() => requestSort("fullName")}
                                        >
                                            USER DETAILS
                                            {sortConfig.key === "fullName" &&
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
                                            ROLES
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
                                {paginatedUsers.map((user, index) => (
                                    <TableRow
                                        key={user.id}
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
                                                <Avatar
                                                    sx={{
                                                        width: 50,
                                                        height: 50,
                                                        borderRadius: "12px",
                                                        bgcolor: "#e3f2fd",
                                                        color: "#64748b",
                                                    }}
                                                >
                                                    {user.fullName.charAt(0).toUpperCase()}
                                                </Avatar>
                                                <Box>
                                                    <Typography
                                                        variant="body2"
                                                        fontWeight={600}
                                                        color="#334155"
                                                        sx={{ fontSize: "14px" }}
                                                    >
                                                        {user.fullName}
                                                    </Typography>
                                                    <Typography
                                                        variant="caption"
                                                        color="#64748b"
                                                        sx={{ fontSize: "12px" }}
                                                    >
                                                        @{user.username}
                                                    </Typography>
                                                    <br />
                                                    <Typography
                                                        variant="caption"
                                                        color="#64748b"
                                                        sx={{ fontSize: "12px" }}
                                                    >
                                                        {user.email}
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
                                                <Box display="flex" flexWrap="wrap" gap={0.5} justifyContent="center">
                                                    {getRoleChips(user.roles)}
                                                </Box>
                                            </TableCell>
                                        )}
                                        <TableCell
                                            align="center"
                                            sx={{
                                                py: 2,
                                                borderRight: "1px solid #e2e8f0",
                                            }}
                                        >
                                            <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
                                                <StatusChip
                                                    status={user.status}
                                                    label={user.status.toUpperCase()}
                                                    size="small"
                                                    icon={
                                                        user.status === "active" ? (
                                                            <CheckCircleIcon sx={{ fontSize: "16px" }} />
                                                        ) : (
                                                            <PendingIcon sx={{ fontSize: "16px" }} />
                                                        )
                                                    }
                                                />
                                                {/* ✅ UPDATED: Switch now opens confirmation dialog */}
                                                <Tooltip title="Toggle Status" arrow>
                                                    <Switch
                                                        checked={user.status === 'active'}
                                                        onChange={() => handleStatusToggleClick(user)}
                                                        disabled={actionLoading}
                                                        size="small"
                                                        sx={{
                                                            ml: 1,
                                                            "& .MuiSwitch-switchBase.Mui-checked": {
                                                                color: "#4caf50",
                                                            },
                                                            "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                                                                backgroundColor: "#4caf50",
                                                            },
                                                        }}
                                                    />
                                                </Tooltip>
                                            </Box>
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
                                            {user.registrationDate ? format(new Date(user.registrationDate), "dd/MM/yyyy") : "N/A"}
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
                                                        onClick={() => handleViewDetails(user)}
                                                    >
                                                        <VisibilityOutlinedIcon sx={{ fontSize: "18px" }} />
                                                    </ActionButton>
                                                </Tooltip>

                                                <Tooltip title="Manage User Roles" arrow>
                                                    <ActionButton
                                                        variant="edit"
                                                        size="small"
                                                        onClick={() => handleEditRoles(user)}
                                                        disabled={actionLoading}
                                                    >
                                                        <AdminPanelSettingsIcon sx={{ fontSize: "18px" }} />
                                                    </ActionButton>
                                                </Tooltip>

                                                {/* <Tooltip title="Delete User" arrow>
                                                    <ActionButton
                                                        variant="delete"
                                                        size="small"
                                                        onClick={() => {
                                                            setSelectedUser(user);
                                                            setDeleteDialogOpen(true);
                                                        }}
                                                        disabled={actionLoading}
                                                    >
                                                        <DeleteIcon sx={{ fontSize: "18px" }} />
                                                    </ActionButton>
                                                </Tooltip> */}
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Pagination */}
                    {filteredUsers.length > 0 && (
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
                                    {Math.min((page + 1) * rowsPerPage, filteredUsers.length)} of{" "}
                                    {filteredUsers.length}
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
                                    disabled={page >= Math.ceil(filteredUsers.length / rowsPerPage) - 1}
                                    onClick={(e) => handleChangePage(e, page + 1)}
                                    size="small"
                                    sx={{
                                        color:
                                            page >= Math.ceil(filteredUsers.length / rowsPerPage) - 1
                                                ? "#cbd5e1"
                                                : "#64748b",
                                        "&:hover": {
                                            backgroundColor:
                                                page >= Math.ceil(filteredUsers.length / rowsPerPage) - 1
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

                    {filteredUsers.length === 0 && (
                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                py: 8,
                            }}
                        >
                            <PersonIcon sx={{ fontSize: 64, color: "#94a3b8", mb: 2 }} />
                            <Typography variant="h6" sx={{ color: "#64748b", fontWeight: 600 }}>
                                No users found
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#94a3b8", mt: 1 }}>
                                Try adjusting your search or filter criteria
                            </Typography>
                        </Box>
                    )}
                </CardContent>
            </Card>

            <Dialog
                open={statusConfirmDialogOpen}
                onClose={handleCancelStatusChange}
                TransitionComponent={Zoom}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: "20px",
                        p: 2,
                    },
                }}
            >
                <DialogTitle sx={{ pb: 1, textAlign: "center" }}>
                    <Avatar
                        sx={{
                            width: 64,
                            height: 64,
                            mx: "auto",
                            mb: 2,
                            bgcolor: pendingStatusChange?.status === 'active' ? "#fff4e6" : "#e7f7ef",
                            color: pendingStatusChange?.status === 'active' ? "#ff9800" : "#4caf50",
                        }}
                    >
                        {pendingStatusChange?.status === 'active' ? (
                            <ToggleOffIcon fontSize="large" />
                        ) : (
                            <ToggleOnIcon fontSize="large" />
                        )}
                    </Avatar>
                    <Typography variant="h6" fontWeight={600}>
                        {pendingStatusChange?.status === 'active' ? 'Deactivate User' : 'Activate User'}
                    </Typography>
                </DialogTitle>
                <DialogContent>
                    <Typography variant="body2" color="#334155" sx={{ mb: 2, textAlign: "center" }}>
                        Are you sure you want to{" "}
                        <strong>
                            {pendingStatusChange?.status === 'active' ? 'deactivate' : 'activate'}
                        </strong>{" "}
                        the following user?
                    </Typography>

                    {/* User Details Card */}
                    <Paper
                        sx={{
                            p: 2.5,
                            borderRadius: "12px",
                            background: "linear-gradient(135deg, #fef6e4, #ffffff)",
                            border: "1px solid #e2e8f0",
                            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.04)", // subtle soft shadow
                            transition: "transform 0.2s ease, box-shadow 0.2s ease",
                            mb: 2,
                            "&:hover": {
                                transform: "translateY(-2px)", // gentle lift
                                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.06)",
                            },
                        }}
                    >
                        <Box display="flex" alignItems="center" gap={2}>
                            <Avatar
                                sx={{
                                    width: 44,
                                    height: 44,
                                    borderRadius: "10px",
                                    bgcolor: "#e3f2fd",
                                    color: "#1976d2",
                                    fontWeight: 600,
                                    fontSize: "1.1rem",
                                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                                }}
                            >
                                {pendingStatusChange?.fullName?.charAt(0).toUpperCase()}
                            </Avatar>

                            <Box sx={{ flex: 1, textAlign: "left" }}>
                                <Typography
                                    variant="body2"
                                    fontWeight={600}
                                    color="#334155"
                                    sx={{ lineHeight: 1.3 }}
                                >
                                    {pendingStatusChange?.fullName || "Unknown User"}
                                </Typography>
                                <Typography variant="caption" color="#64748b">
                                    {pendingStatusChange?.email || "No email available"}
                                </Typography>
                            </Box>
                        </Box>
                    </Paper>

                    {/* ✅ NEW: Deactivation Reason Input (only for deactivation) */}
                    {pendingStatusChange?.status === 'active' && (
                        <Box sx={{ mb: 2 }}>
                            <TextField
                                fullWidth
                                multiline
                                rows={4}
                                label="Reason for Deactivation *"
                                placeholder="Please provide a detailed reason for deactivating this user account (minimum 10 characters)..."
                                value={deactivationReason}
                                onChange={handleReasonChange}
                                error={!!reasonError}
                                helperText={
                                    reasonError ||
                                    `${deactivationReason.length}/500 characters (minimum 10 required)`
                                }
                                disabled={actionLoading}
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: "12px",
                                    },
                                }}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <WarningAmberIcon sx={{ color: "#ff9800" }} />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Box>
                    )}

                    {/* Email Notification Badge */}
                    <Box
                        sx={{
                            p: 2,
                            borderRadius: "10px",
                            background: pendingStatusChange?.status === 'active' ? "#fff4e6" : "#e7f7ef",
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 1,
                        }}
                    >
                        <EmailIcon sx={{ fontSize: "20px", color: "#64748b", mt: 0.3 }} />
                        <Typography variant="caption" color="#64748b" sx={{ textAlign: "left" }}>
                            {pendingStatusChange?.status === 'active'
                                ? 'A deactivation notification email will be sent to the user with the reason you provide above.'
                                : 'An activation notification email will be sent to the user with login instructions and account details.'}
                        </Typography>
                    </Box>
                </DialogContent>
                <DialogActions sx={{ justifyContent: "center", gap: 2, pb: 2 }}>
                    <Button
                        variant="outlined"
                        onClick={handleCancelStatusChange}
                        disabled={actionLoading}
                        sx={{
                            borderRadius: "10px",
                            textTransform: "none",
                            fontWeight: 600,
                            px: 3,
                        }}
                    >
                        Cancel
                    </Button>
                    <GradientButton
                        onClick={handleStatusToggle}
                        disabled={
                            actionLoading ||
                            (pendingStatusChange?.status === 'active' &&
                                (!deactivationReason || deactivationReason.trim().length < 10))
                        }
                        startIcon={
                            actionLoading ? (
                                <CircularProgress size={16} sx={{ color: "white" }} />
                            ) : pendingStatusChange?.status === 'active' ? (
                                <ToggleOffIcon />
                            ) : (
                                <ToggleOnIcon />
                            )
                        }
                    >
                        {actionLoading
                            ? 'Processing...'
                            : pendingStatusChange?.status === 'active'
                                ? 'Deactivate & Send Email'
                                : 'Activate & Send Email'}
                    </GradientButton>
                </DialogActions>
            </Dialog>

            {/* View User Details Dialog */}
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
                {selectedUser && (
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
                                User Details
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
                                {/* User Avatar and Basic Info */}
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
                                        <Avatar
                                            sx={{
                                                width: 120,
                                                height: 120,
                                                mx: "auto",
                                                mb: 2,
                                                borderRadius: "16px",
                                                bgcolor: "#e3f2fd",
                                                color: "#64748b",
                                                fontSize: "3rem",
                                                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)", // soft depth
                                            }}
                                        >
                                            {selectedUser.fullName?.charAt(0).toUpperCase()}
                                        </Avatar>

                                        <Typography
                                            variant="h6"
                                            fontWeight={700}
                                            color="#334155"
                                            gutterBottom
                                        >
                                            {selectedUser.fullName}
                                        </Typography>

                                        <StatusChip
                                            status={selectedUser.status}
                                            label={selectedUser.status.toUpperCase()}
                                            size="medium"
                                        />
                                    </Paper>

                                </Grid>

                                {/* User Information */}
                                <Grid size={{ xs: 12, md: 8 }}>
                                    <Grid container spacing={2}>
                                        {[
                                            {
                                                icon: <PersonIcon />,
                                                label: "Username",
                                                value: selectedUser.username,
                                            },
                                            {
                                                icon: <EmailIcon />,
                                                label: "Email",
                                                value: selectedUser.email,
                                            },
                                            {
                                                icon: <PhoneIcon />,
                                                label: "Contact",
                                                value: selectedUser.contactNumber,
                                            },
                                            {
                                                icon: <AdminPanelSettingsIcon />,
                                                label: "Occupation",
                                                value: selectedUser.occupation,
                                            },
                                            {
                                                icon: <PersonIcon />,
                                                label: "Gender",
                                                value: selectedUser.gender,
                                            },
                                            {
                                                icon: <PersonIcon />,
                                                label: "Date of Birth",
                                                value: selectedUser.dateOfBirth,
                                            },
                                        ].map((item, index) => (
                                            <Grid size={{ xs: 12, sm: 6 }} key={index}>
                                                <Paper
                                                    sx={{
                                                        p: 2.5,
                                                        borderRadius: "12px",
                                                        background: cardColors[index % cardColors.length],
                                                        border: "1px solid rgba(226, 232, 240, 0.6)",
                                                        boxShadow: "0 2px 6px rgba(0, 0, 0, 0.04)", // soft subtle depth
                                                        transition: "transform 0.2s ease, box-shadow 0.2s ease",
                                                        "&:hover": {
                                                            transform: "translateY(-2px)", // slight lift on hover
                                                            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.06)",
                                                        },
                                                    }}
                                                >
                                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                                                        <Box
                                                            sx={{
                                                                color: "",

                                                                color: "#64748b",
                                                                bgcolor: "rgba(25, 118, 210, 0.08)",
                                                                p: 1,
                                                                borderRadius: "10px",
                                                                display: "flex",
                                                                alignItems: "center",
                                                                justifyContent: "center",
                                                                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                                                            }}
                                                        >
                                                            {item.icon}
                                                        </Box>

                                                        <Box>
                                                            <Typography
                                                                variant="caption"
                                                                color="#64748b"
                                                                fontWeight={500}
                                                            >
                                                                {item.label}
                                                            </Typography>

                                                            <Typography
                                                                variant="body2"
                                                                fontWeight={600}
                                                                color="#334155"
                                                                sx={{ wordBreak: "break-word", mt: 0.3 }}
                                                            >
                                                                {item.value || "N/A"}
                                                            </Typography>
                                                        </Box>
                                                    </Box>
                                                </Paper>

                                            </Grid>
                                        ))}
                                    </Grid>
                                </Grid>

                                {/* Roles */}
                                <Grid size={{ xs: 12 }}>
                                    <Paper
                                        sx={{
                                            p: 3,
                                            borderRadius: "16px",
                                            background: cardColors[2],
                                            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.04)", // subtle soft shadow
                                            transition: "transform 0.2s ease, box-shadow 0.2s ease",
                                            "&:hover": {
                                                transform: "translateY(-2px)", // gentle lift on hover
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
                                            <AdminPanelSettingsIcon sx={{ mr: 1.2, color: "#64748b" }} />
                                            Assigned Roles
                                        </Typography>

                                        <Divider sx={{ mb: 2 }} />

                                        <Box
                                            display="flex"
                                            flexWrap="wrap"
                                            gap={1}
                                            sx={{
                                                mt: 1,
                                            }}
                                        >
                                            {getRoleChips(selectedUser.roles)}
                                        </Box>
                                    </Paper>

                                </Grid>

                                {/* Address Information */}
                                {(selectedUser.address || selectedUser.street) && (
                                    <Grid size={{ xs: 12 }}>
                                        <Paper
                                            sx={{
                                                p: 3,
                                                borderRadius: "16px",
                                                background: cardColors[3],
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
                                                <LocationOnIcon sx={{ mr: 1.2, color: "#64748b" }} />
                                                Address Information
                                            </Typography>

                                            <Divider sx={{ mb: 2 }} />

                                            <Grid container spacing={2}>
                                                <Grid xs={12} sm={6}>
                                                    <Typography variant="body2" color="#64748b">
                                                        <strong>Street:</strong> {selectedUser.street || "N/A"}
                                                    </Typography>
                                                </Grid>

                                                <Grid xs={12} sm={6}>
                                                    <Typography variant="body2" color="#64748b">
                                                        <strong>City/Mandal:</strong> {selectedUser.cityOrMandal || "N/A"}
                                                    </Typography>
                                                </Grid>

                                                <Grid xs={12} sm={6}>
                                                    <Typography variant="body2" color="#64748b">
                                                        <strong>District:</strong> {selectedUser.district || "N/A"}
                                                    </Typography>
                                                </Grid>

                                                <Grid xs={12} sm={6}>
                                                    <Typography variant="body2" color="#64748b">
                                                        <strong>State:</strong> {selectedUser.state || "N/A"}
                                                    </Typography>
                                                </Grid>

                                                <Grid xs={12} sm={6}>
                                                    <Typography variant="body2" color="#64748b">
                                                        <strong>Country:</strong> {selectedUser.country || "N/A"}
                                                    </Typography>
                                                </Grid>

                                                {selectedUser.address && (
                                                    <Grid xs={12}>
                                                        <Typography variant="body2" color="#64748b">
                                                            <strong>Additional Info:</strong> {selectedUser.address}
                                                        </Typography>
                                                    </Grid>
                                                )}
                                            </Grid>
                                        </Paper>
                                    </Grid>
                                )}

                                {/* Signature */}
                                {selectedUser.signatureBase64 && (
                                    <Grid size={{ xs: 12 }}>
                                        <Paper
                                            sx={{
                                                p: 3,
                                                borderRadius: "16px",
                                                background: cardColors[1],
                                                textAlign: "center",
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
                                                sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
                                            >
                                                <BorderColorIcon sx={{ mr: 1, color: "#64748b" }} />
                                                Signature
                                            </Typography>

                                            <Divider sx={{ mb: 2 }} />

                                            {selectedUser.signatureBase64 ? (
                                                <Box
                                                    component="img"
                                                    src={selectedUser.signatureBase64}
                                                    alt="User Signature"
                                                    sx={{
                                                        maxWidth: "300px",
                                                        maxHeight: "150px",
                                                        border: "1px solid #e2e8f0",
                                                        borderRadius: "8px",
                                                        p: 1,
                                                        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                                                        background: "#fff",
                                                    }}
                                                />
                                            ) : (
                                                <Typography variant="body2" color="#94a3b8">
                                                    No signature uploaded
                                                </Typography>
                                            )}
                                        </Paper>

                                    </Grid>
                                )}
                            </Grid>
                        </DialogContent>

                        <DialogActions sx={{ p: 3, gap: 2 }}>
                            <Button
                                variant="outlined"
                                onClick={() => setViewDialogOpen(false)}
                                sx={{
                                    borderRadius: "10px",
                                    textTransform: "none",
                                    fontWeight: 600,
                                    px: 3,
                                }}
                            >
                                Close
                            </Button>
                            <GradientButton
                                onClick={() => {
                                    setViewDialogOpen(false);
                                    handleEditRoles(selectedUser);
                                }}
                                startIcon={<EditIcon />}
                            >
                                Edit Roles
                            </GradientButton>
                        </DialogActions>
                    </>
                )}
            </Dialog>

            {/* Edit Roles Dialog */}
            <Dialog
                open={editDialogOpen}
                onClose={() => setEditDialogOpen(false)}
                TransitionComponent={Zoom}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: "20px",
                        p: 2,
                        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                    },
                }}
            >
                <DialogTitle
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        pb: 2,
                    }}
                >
                    <Typography variant="h6" fontWeight={700} color="#334155">
                        Edit User Roles - {selectedUser?.fullName}
                    </Typography>
                    <IconButton
                        onClick={() => setEditDialogOpen(false)}
                        sx={{ color: "#64748b" }}
                    >
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 2 }}>
                        <Autocomplete
                            multiple
                            options={availableRoles}
                            getOptionLabel={(option) => option.label}
                            value={editingRoles}
                            onChange={(event, newValue) => setEditingRoles(newValue)}
                            renderTags={(value, getTagProps) =>
                                value.map((option, index) => (
                                    <Chip
                                        variant="outlined"
                                        label={option.label}
                                        {...getTagProps({ index })}
                                        key={option.value}
                                        sx={{
                                            background: "linear-gradient(135deg, #f06d24, #d43a82)",
                                            color: "white",
                                            "& .MuiChip-deleteIcon": {
                                                color: "white",
                                            },
                                        }}
                                    />
                                ))
                            }
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Select Roles"
                                    placeholder="Choose roles for this user"
                                    sx={{
                                        "& .MuiOutlinedInput-root": {
                                            borderRadius: "12px",
                                        },
                                    }}
                                />
                            )}
                        />
                    </Box>
                </DialogContent>
                <DialogActions sx={{ p: 3, gap: 2 }}>
                    <Button
                        variant="outlined"
                        onClick={() => setEditDialogOpen(false)}
                        sx={{
                            borderRadius: "10px",
                            textTransform: "none",
                            fontWeight: 600,
                            px: 3,
                        }}
                    >
                        Cancel
                    </Button>
                    <GradientButton
                        onClick={handleRoleUpdate}
                        disabled={actionLoading}
                        startIcon={actionLoading ? <CircularProgress size={16} /> : <CheckCircleIcon />}
                    >
                        {actionLoading ? 'Updating...' : 'Update Roles'}
                    </GradientButton>
                </DialogActions>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog
                open={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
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
                            bgcolor: "#ffebee",
                            color: "#f44336",
                        }}
                    >
                        <DeleteIcon fontSize="large" />
                    </Avatar>
                    <Typography variant="h6" fontWeight={600}>
                        Delete User
                    </Typography>
                </DialogTitle>
                <DialogContent>
                    <Typography variant="body2" color="#64748b">
                        Are you sure you want to delete{" "}
                        <strong>{selectedUser?.fullName}</strong>? This action cannot be undone.
                    </Typography>
                </DialogContent>
                <DialogActions sx={{ justifyContent: "center", gap: 2, pb: 2 }}>
                    <Button
                        variant="outlined"
                        onClick={() => setDeleteDialogOpen(false)}
                        disabled={actionLoading}
                        sx={{
                            borderRadius: "10px",
                            textTransform: "none",
                            fontWeight: 600,
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        color="error"
                        onClick={handleDeleteUser}
                        startIcon={actionLoading ? <CircularProgress size={16} /> : <DeleteIcon />}
                        disabled={actionLoading}
                        sx={{
                            borderRadius: "25px",
                            textTransform: "none",
                            fontWeight: 600,
                        }}
                    >
                        {actionLoading ? "Deleting..." : "Delete"}
                    </Button>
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

export default SchoolUserManagement;
