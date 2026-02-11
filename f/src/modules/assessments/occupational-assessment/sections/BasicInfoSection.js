// // src/components/sections/BasicInfoSection.jsx
// import React from 'react';
// import {
//     Grid,
//     TextField,
//     Box,
//     Typography,
//     Card,
//     CardContent,
//     Chip
// } from '@mui/material';
// import {
//     PersonOutline,
//     CalendarToday,
//     MedicalInformation,
//     VerifiedUser
// } from '@mui/icons-material';
// import { styled } from '@mui/material/styles';
// import { useUser } from '../../../../contexts/UserContext'; // Adjust path as needed

// const StyledCard = styled(Card)(({ theme }) => ({
//     borderRadius: '16px',
//     background: 'linear-gradient(145deg, #ffffff 0%, #f7fafc 100%)',
//     border: '1px solid rgba(0,0,0,0.05)',
//     transition: 'all 0.3s ease-in-out',
//     position: 'relative',
//     overflow: 'hidden',
//     '&::before': {
//         content: '""',
//         position: 'absolute',
//         top: 0,
//         left: 0,
//         right: 0,
//         bottom: 0,
//         background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%)',
//         pointerEvents: 'none',
//         opacity: 0.5,
//     },
//     '&:hover': {
//         boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
//         transform: 'translateY(-2px)',
//     }
// }));

// const IconWrapper = styled(Box)(({ theme }) => ({
//     width: '48px',
//     height: '48px',
//     borderRadius: '12px',
//     background: 'linear-gradient(135deg, #c7d2fe 0%, #ddd6fe 100%)',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: theme.spacing(3),
//     position: 'relative',
//     overflow: 'hidden',
//     '&::before': {
//         content: '""',
//         position: 'absolute',
//         top: 0,
//         left: 0,
//         right: 0,
//         bottom: 0,
//         background: 'linear-gradient(45deg, rgba(255,255,255,0.2) 0%, transparent 50%)',
//         pointerEvents: 'none',
//     }
// }));

// const StatusChip = styled(Chip)(({ theme }) => ({
//     backgroundColor: 'rgba(59, 130, 246, 0.1)',
//     color: '#2563eb',
//     border: '1px solid rgba(59, 130, 246, 0.2)',
//     fontWeight: '600',
//     '& .MuiChip-label': {
//         fontSize: '0.875rem',
//     }
// }));

// const BasicInfoSection = ({ formData, updateFormData }) => {
//     const { selectedUser } = useUser();
//     const selectedChildName = selectedUser?.fullname || "Unknown";
//     const selectedChildRegistrationNumber = selectedUser?.registrationNo || "N/A";

//     const handleChange = (field, value) => {
//         updateFormData('basicInfo', {
//             ...formData,
//             [field]: value
//         });
//     };

//     return (
//         <Box sx={{
//             background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
//             p: 4,
//             borderRadius: 3
//         }}>
//             <StyledCard>
//                 <CardContent sx={{ p: 4 }}>
//                     <Box display="flex" alignItems="center" mb={4}>
//                         <IconWrapper>
//                             <MedicalInformation sx={{ fontSize: 28, color: '#4a5568' }} />
//                         </IconWrapper>
//                         <Box flex={1}>
//                             <Typography variant="h5" fontWeight="600" color="#2d3748" sx={{ mb: 1 }}>
//                                 Child Information & Assessment Details
//                             </Typography>
//                             <StatusChip
//                                 label="Essential Clinical Information"
//                                 variant="outlined"
//                             />
//                         </Box>
//                     </Box>

//                     <Grid container spacing={4}>
//                         {/* Patient Name */}
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <Box display="flex" alignItems="center" gap={2} mb={2}>
//                                 <PersonOutline sx={{ fontSize: 20, color: '#4a5568' }} />
//                                 <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
//                                     Child Name
//                                 </Typography>
//                             </Box>
//                             <TextField
//                                 fullWidth
//                                 label="Child Full Name"
//                                 value={selectedChildName}
//                                 disabled
//                                 sx={{
//                                     '& .MuiOutlinedInput-root': {
//                                         borderRadius: '12px',
//                                         backgroundColor: 'rgba(243, 244, 246, 0.8)',
//                                         color: '#4a5568',
//                                     },
//                                     '& .MuiInputLabel-root': {
//                                         fontWeight: '500',
//                                         color: '#6b7280'
//                                     }
//                                 }}
//                             />
//                         </Grid>

//                         {/* Registration Number */}
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <Box display="flex" alignItems="center" gap={2} mb={2}>
//                                 <PersonOutline sx={{ fontSize: 20, color: '#4a5568' }} />
//                                 <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
//                                     Registration Number
//                                 </Typography>
//                             </Box>
//                             <TextField
//                                 fullWidth
//                                 label="Child Registration Number"
//                                 value={selectedChildRegistrationNumber}
//                                 disabled
//                                 sx={{
//                                     '& .MuiOutlinedInput-root': {
//                                         borderRadius: '12px',
//                                         backgroundColor: 'rgba(243, 244, 246, 0.8)',
//                                         color: '#4a5568',
//                                     },
//                                     '& .MuiInputLabel-root': {
//                                         fontWeight: '500',
//                                         color: '#6b7280'
//                                     }
//                                 }}
//                             />
//                         </Grid>

//                         {/* Assessment Date & Time */}
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <Box display="flex" alignItems="center" gap={2} mb={2}>
//                                 <CalendarToday sx={{ fontSize: 20, color: '#4a5568' }} />
//                                 <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
//                                     Assessment Date & Time
//                                 </Typography>
//                             </Box>
//                             <TextField
//                                 fullWidth
//                                 label="Clinical Assessment Date & Time"
//                                 type="datetime-local"
//                                 value={formData.assessmentDate || ''}
//                                 onChange={(e) => handleChange('assessmentDate', e.target.value)}
//                                 required
//                                 InputLabelProps={{
//                                     shrink: true,
//                                 }}
//                                 sx={{
//                                     '& .MuiOutlinedInput-root': {
//                                         borderRadius: '12px',
//                                         backgroundColor: 'rgba(255,255,255,0.8)',
//                                     },
//                                     '& .MuiInputLabel-root': {
//                                         fontWeight: '500',
//                                         color: '#4a5568'
//                                     }
//                                 }}
//                             />
//                         </Grid>

//                         {/* Clinical Practitioner */}
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <Box display="flex" alignItems="center" gap={2} mb={2}>
//                                 <VerifiedUser sx={{ fontSize: 20, color: '#4a5568' }} />
//                                 <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
//                                     Clinical Practitioner
//                                 </Typography>
//                             </Box>
//                             <TextField
//                                 fullWidth
//                                 label="Occupational Therapist"
//                                 value="Dr. ABCD, OTR/L"
//                                 disabled
//                                 sx={{
//                                     '& .MuiOutlinedInput-root': {
//                                         borderRadius: '12px',
//                                         backgroundColor: 'rgba(243, 244, 246, 0.8)',
//                                         color: '#4a5568',
//                                     },
//                                     '& .MuiInputLabel-root': {
//                                         fontWeight: '500',
//                                         color: '#6b7280'
//                                     }
//                                 }}
//                             />
//                         </Grid>
//                     </Grid>
//                 </CardContent>
//             </StyledCard>

//             <Box sx={{ mt: 4, p: 3, backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: 3 }}>
//                 <Box display="flex" alignItems="center" justifyContent="center" gap={2} mb={2}>
//                     <MedicalInformation sx={{ fontSize: 28, color: '#4a5568' }} />
//                     <Typography variant="h6" fontWeight="600" color="#2d3748">
//                         Clinical Documentation Protocol
//                     </Typography>
//                 </Box>
//                 <Typography variant="body2" color="#4a5568" sx={{ textAlign: 'center', lineHeight: 1.6 }}>
//                     Accurate child identification and assessment timing records to meet professional occupational therapy standards and special education regulatory requirements.
//                 </Typography>
//             </Box>

//         </Box>
//     );
// };

// export default BasicInfoSection;






// src/components/sections/BasicInfoSection.jsx
import React from 'react';
import {
    Grid,
    TextField,
    Box,
    Typography,
    Card,
    CardContent,
    Chip
} from '@mui/material';
import {
    PersonOutline,
    CalendarToday,
    MedicalInformation,
    VerifiedUser
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useUser } from '../../../../contexts/UserContext';
import { useAuth } from '../../../../contexts/AuthContext';

const StyledCard = styled(Card)(({ theme }) => ({
    borderRadius: '16px',
    background: 'linear-gradient(145deg, #ffffff 0%, #f7fafc 100%)',
    border: '1px solid rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease-in-out',
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%)',
        pointerEvents: 'none',
        opacity: 0.5,
    },
    '&:hover': {
        boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
        transform: 'translateY(-2px)',
    }
}));

const IconWrapper = styled(Box)(({ theme }) => ({
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #c7d2fe 0%, #ddd6fe 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing(3),
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(45deg, rgba(255,255,255,0.2) 0%, transparent 50%)',
        pointerEvents: 'none',
    }
}));

const StatusChip = styled(Chip)(({ theme }) => ({
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    color: '#2563eb',
    border: '1px solid rgba(59, 130, 246, 0.2)',
    fontWeight: '600',
    '& .MuiChip-label': {
        fontSize: '0.875rem',
    }
}));

const BasicInfoSection = ({ formData, updateFormData }) => {
    const { selectedUser } = useUser();
    const { user, profileData } = useAuth();


    const selectedChildName = selectedUser?.fullname || "Unknown";
    const selectedChildRegistrationNumber = selectedUser?.registrationNo || "N/A";

    // ✅ Get practitioner info from useAuth
    const practitionerName = profileData?.fullName || "Unknown Practitioner";
    const practitionerId = profileData?.id || "N/A";

    // ✅ Format practitioner display text
    const practitionerDisplay = `${practitionerName}`;

    const handleChange = (field, value) => {
        updateFormData('basicInfo', {
            ...formData,
            [field]: value
        });
    };

    return (
        <Box sx={{
            background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
            p: 4,
            borderRadius: 3
        }}>
            <StyledCard>
                <CardContent sx={{ p: 4 }}>
                    <Box display="flex" alignItems="center" mb={4}>
                        <IconWrapper>
                            <MedicalInformation sx={{ fontSize: 28, color: '#4a5568' }} />
                        </IconWrapper>
                        <Box flex={1}>
                            <Typography variant="h5" fontWeight="600" color="#2d3748" sx={{ mb: 1 }}>
                                Child Information & Assessment Details
                            </Typography>
                            <StatusChip
                                label="Essential Clinical Information"
                                variant="outlined"
                            />
                        </Box>
                    </Box>

                    <Grid container spacing={4}>
                        {/* Patient Name */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box display="flex" alignItems="center" gap={2} mb={2}>
                                <PersonOutline sx={{ fontSize: 20, color: '#4a5568' }} />
                                <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
                                    Child Name
                                </Typography>
                            </Box>
                            <TextField
                                fullWidth
                                label="Child Full Name"
                                value={selectedChildName}
                                disabled
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '12px',
                                        backgroundColor: 'rgba(243, 244, 246, 0.8)',
                                        color: '#4a5568',
                                    },
                                    '& .MuiInputLabel-root': {
                                        fontWeight: '500',
                                        color: '#6b7280'
                                    }
                                }}
                            />
                        </Grid>

                        {/* Registration Number */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box display="flex" alignItems="center" gap={2} mb={2}>
                                <PersonOutline sx={{ fontSize: 20, color: '#4a5568' }} />
                                <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
                                    Registration Number
                                </Typography>
                            </Box>
                            <TextField
                                fullWidth
                                label="Child Registration Number"
                                value={selectedChildRegistrationNumber}
                                disabled
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '12px',
                                        backgroundColor: 'rgba(243, 244, 246, 0.8)',
                                        color: '#4a5568',
                                    },
                                    '& .MuiInputLabel-root': {
                                        fontWeight: '500',
                                        color: '#6b7280'
                                    }
                                }}
                            />
                        </Grid>

                        {/* Assessment Date & Time */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box display="flex" alignItems="center" gap={2} mb={2}>
                                <CalendarToday sx={{ fontSize: 20, color: '#4a5568' }} />
                                <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
                                    Assessment Date & Time
                                </Typography>
                            </Box>
                            <TextField
                                fullWidth
                                label="Clinical Assessment Date & Time"
                                type="datetime-local"
                                value={formData.assessmentDate || ''}
                                onChange={(e) => handleChange('assessmentDate', e.target.value)}
                                required
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '12px',
                                        backgroundColor: 'rgba(255,255,255,0.8)',
                                    },
                                    '& .MuiInputLabel-root': {
                                        fontWeight: '500',
                                        color: '#4a5568'
                                    }
                                }}
                            />
                        </Grid>

                        {/* Clinical Practitioner - ✅ Updated to use useAuth data */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box display="flex" alignItems="center" gap={2} mb={2}>
                                <VerifiedUser sx={{ fontSize: 20, color: '#4a5568' }} />
                                <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
                                    Clinical Practitioner
                                </Typography>
                            </Box>
                            <TextField
                                fullWidth
                                label="Occupational Therapist"
                                value={practitionerDisplay}
                                disabled
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '12px',
                                        backgroundColor: 'rgba(243, 244, 246, 0.8)',
                                        color: '#4a5568',
                                    },
                                    '& .MuiInputLabel-root': {
                                        fontWeight: '500',
                                        color: '#6b7280'
                                    }
                                }}
                            />
                        </Grid>
                    </Grid>
                </CardContent>
            </StyledCard>

            <Box sx={{ mt: 4, p: 3, backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: 3 }}>
                <Box display="flex" alignItems="center" justifyContent="center" gap={2} mb={2}>
                    <MedicalInformation sx={{ fontSize: 28, color: '#4a5568' }} />
                    <Typography variant="h6" fontWeight="600" color="#2d3748">
                        Clinical Documentation Protocol
                    </Typography>
                </Box>
                <Typography variant="body2" color="#4a5568" sx={{ textAlign: 'center', lineHeight: 1.6 }}>
                    Accurate child identification and assessment timing records to meet professional occupational therapy standards and special education regulatory requirements.
                </Typography>
            </Box>
        </Box>
    );
};

export default BasicInfoSection;

