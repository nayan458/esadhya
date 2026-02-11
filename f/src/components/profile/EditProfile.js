import React, { useState } from 'react';
import {
    Box,
    Container,
    Paper,
    Typography,
    TextField,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Button,
    Avatar,
    Stack,
    IconButton,
    ThemeProvider,
    createTheme,
} from '@mui/material';
// import { Camera, Clock } from 'lucide-react';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

// Create a custom theme with modern typography and styling
const theme = createTheme({
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h6: {
            fontSize: '1.1rem',
            fontWeight: 600,
            letterSpacing: '0.0075em',
        },
        body2: {
            fontSize: '0.875rem',
            lineHeight: 1.5,
        },
    },
    components: {
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: '8px',
                        fontSize: '0.875rem',
                        backgroundColor: '#FAFAFA',
                        transition: 'all 0.2s ease-in-out',
                        '&:hover': {
                            backgroundColor: '#F5F5F5',
                        },
                        '&.Mui-focused': {
                            backgroundColor: '#FFFFFF',
                        },
                    },
                },
            },
        },
        MuiSelect: {
            styleOverrides: {
                root: {
                    borderRadius: '8px',
                    fontSize: '0.875rem',
                    backgroundColor: '#FAFAFA',
                    '&:hover': {
                        backgroundColor: '#F5F5F5',
                    },
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: '8px',
                    textTransform: 'none',
                    fontSize: '0.875rem',
                    padding: '8px 20px',
                    boxShadow: 'none',
                },
                contained: {
                    backgroundColor: '#1A73E8',
                    '&:hover': {
                        backgroundColor: '#1557B0',
                        boxShadow: 'none',
                    },
                },
            },
        },
    },
});

function EditProfile() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        role: '',
        email: '',
        country: '',
        timezone: 'Indochina Time (Bangkok) — GMT+07:00',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    return (
        <ThemeProvider theme={theme}>
            <Container maxWidth="md" sx={{ py: 6 }}>
                <Paper
                    elevation={0}
                    sx={{
                        p: { xs: 3, md: 4 },
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'rgba(0, 0, 0, 0.06)',
                    }}
                >
                    <Typography variant="h6" sx={{ mb: 1, color: '#1F2937' }}>
                        Personal info
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 4, color: 'text.secondary' }}>
                        Customize how your profile information will appear to the networks.
                    </Typography>

                    <form onSubmit={handleSubmit}>
                        <Box sx={{ mb: 4, position: 'relative', display: 'inline-block' }}>
                            <Avatar
                                src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400"
                                sx={{
                                    width: 88,
                                    height: 88,
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                                }}
                            />
                            <IconButton
                                sx={{
                                    position: 'absolute',
                                    bottom: -4,
                                    right: -4,
                                    backgroundColor: 'white',
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                    width: 32,
                                    height: 32,
                                    '&:hover': {
                                        backgroundColor: '#f8f9fa',
                                        transform: 'scale(1.05)',
                                    },
                                    transition: 'all 0.2s ease-in-out',
                                }}
                            >
                                <CameraAltIcon size={16} />
                            </IconButton>
                        </Box>

                        <Stack spacing={2.5}>
                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                                <TextField
                                    fullWidth
                                    label="First name"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    size="small"
                                />
                                <TextField
                                    fullWidth
                                    label="Last name"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    size="small"
                                />
                            </Stack>

                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                                <TextField
                                    fullWidth
                                    label="Role"
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    size="small"
                                    placeholder="e.g. Software Engineer"
                                />
                                <TextField
                                    fullWidth
                                    label="Email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    size="small"
                                    placeholder="you@example.com"
                                    InputProps={{
                                        startAdornment: (
                                            <Box
                                                component="span"
                                                sx={{
                                                    color: 'text.secondary',
                                                    mr: 1,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                }}
                                            >
                                                ✉
                                            </Box>
                                        ),
                                    }}
                                />
                            </Stack>

                            <FormControl fullWidth size="small">
                                <InputLabel>Country</InputLabel>
                                <Select
                                    name="country"
                                    value={formData.country}
                                    label="Country"
                                    onChange={handleChange}
                                >
                                    <MenuItem value="Thailand">Thailand</MenuItem>
                                    <MenuItem value="United States">United States</MenuItem>
                                    <MenuItem value="United Kingdom">United Kingdom</MenuItem>
                                    <MenuItem value="Japan">Japan</MenuItem>
                                </Select>
                            </FormControl>

                            <FormControl fullWidth size="small">
                                <InputLabel>Timezone</InputLabel>
                                <Select
                                    name="timezone"
                                    value={formData.timezone}
                                    label="Timezone"
                                    onChange={handleChange}
                                    startAdornment={
                                        <AccessTimeIcon
                                            size={16}
                                            style={{
                                                marginRight: '8px',
                                                color: 'rgba(0, 0, 0, 0.54)',
                                            }}
                                        />
                                    }
                                >
                                    <MenuItem value="Indochina Time (Bangkok) — GMT+07:00">
                                        Indochina Time (Bangkok) — GMT+07:00
                                    </MenuItem>
                                    <MenuItem value="Pacific Time — GMT-08:00">
                                        Pacific Time — GMT-08:00
                                    </MenuItem>
                                    <MenuItem value="Eastern Time — GMT-05:00">
                                        Eastern Time — GMT-05:00
                                    </MenuItem>
                                </Select>
                            </FormControl>

                            <Stack
                                direction="row"
                                spacing={2}
                                justifyContent="flex-end"
                                sx={{ mt: 2 }}
                            >
                                <Button
                                    variant="outlined"
                                    color="inherit"
                                    sx={{
                                        borderColor: 'rgba(0, 0, 0, 0.12)',
                                        color: 'text.secondary',
                                        '&:hover': {
                                            borderColor: 'rgba(0, 0, 0, 0.24)',
                                            backgroundColor: 'rgba(0, 0, 0, 0.04)',
                                        },
                                    }}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="contained"
                                    type="submit"
                                >
                                    Save
                                </Button>
                            </Stack>
                        </Stack>
                    </form>
                </Paper>
            </Container>
        </ThemeProvider>
    );
}

export default EditProfile;