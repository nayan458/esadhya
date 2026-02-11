import React from 'react';
import {
    Box,
    Paper,
    Avatar,
    Typography,
    Divider,
    Chip,
    Card,
    CardContent,
    IconButton,
    styled,
    Container
} from '@mui/material';
import Grid from '@mui/material/Grid';
import {
    Email,
    Phone,
    LocationOn,
    School,
    Work,
    CalendarToday,
    Edit,
    Person,
    Badge as BadgeIcon,
    Business,
    Home,
    Public,
    Cake,
    PhoneInTalk,
    Fingerprint,
    CheckCircle,
    Cancel
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';


const SOFT_GRADIENT = 'linear-gradient(135deg, #ff8533, #d33d97)';


// Styled Components
const GradientPaper = styled(Paper)(({ theme }) => ({
    background: '#ffffff',
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
    position: 'relative',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '240px',
        background: SOFT_GRADIENT,
        zIndex: 0
    }
}));


const GradientText = styled(Typography)({
    background: SOFT_GRADIENT,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: 700,
    letterSpacing: '-0.5px'
});


const ViewProfile = () => {


    const navigate = useNavigate();
    const { user, profileData, getRoleDisplayName } = useAuth();


    const handleEditClick = () => {
        navigate('/dashboard/edit-profile');
    };


    const isSchoolAdmin = profileData?.roles?.includes('SCHOOL_ADMIN') ||
        profileData?.adminName !== undefined;


    const displayName = isSchoolAdmin
        ? profileData?.adminName
        : profileData?.fullName || user?.username;


    const profileImage = isSchoolAdmin
        ? (profileData?.adminProfilePicBase64?.startsWith('data:')
            ? profileData?.adminProfilePicBase64
            : `data:${profileData?.adminProfilePicContentType || 'image/png'};base64,${profileData?.adminProfilePicBase64}`)
        : profileData?.profilePicBase64;


    const roles = profileData?.roles || user?.roles || [];


    //  Reusable Section Component
    const InfoSection = ({ title, data }) => (
        <>
            <GradientText
                variant="h5"
                gutterBottom
                sx={{
                    mb: 3,
                    fontSize: '1.75rem',
                    fontWeight: 700,
                    letterSpacing: 0.5,
                }}
            >
                {title}
            </GradientText>
            <Grid container spacing={3} sx={{ mb: 5 }}>
                {data.map((col, i) => (
                    <Grid key={i} size={{ xs: 12, md: 6 }}>
                        <Box
                            sx={{
                                p: 3,
                                borderRadius: '20px',
                                background: 'rgba(255, 255, 255, 0.65)',
                                backdropFilter: 'blur(12px)',
                                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.05)',
                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                                '&:hover': {
                                    transform: 'scale(1.025)',
                                    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.1)',
                                },
                            }}
                        >
                            <CardContent sx={{ p: 0 }}>
                                {col.items.map((item, idx) => (
                                    <Box
                                        key={idx}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            mb: idx !== col.items.length - 1 ? 2.5 : 0,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: 40,
                                                height: 40,
                                                borderRadius: '12px',
                                                background: 'linear-gradient(135deg, #ff7a2f, #d93d9a)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                mr: 2,
                                                flexShrink: 0,
                                            }}
                                        >
                                            <item.icon sx={{ color: '#fff', fontSize: 22 }} />
                                        </Box>
                                        <Box>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{ fontWeight: 500 }}
                                            >
                                                {item.label}
                                            </Typography>
                                            <Typography
                                                variant="subtitle1"
                                                sx={{
                                                    fontWeight: 600,
                                                    color: 'text.primary',
                                                    lineHeight: 1.4,
                                                }}
                                            >
                                                {item.value || 'N/A'}
                                            </Typography>
                                        </Box>
                                    </Box>
                                ))}
                            </CardContent>
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </>
    );


    return (
        <Container maxWidth={false} disableGutters sx={{ width: '100%', py: 0 }}>
            <GradientPaper elevation={0}>
                {/* Header Section */}
                <Box sx={{ position: 'relative', zIndex: 1, pt: 5, px: { xs: 3, md: 5 }, pb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', flexWrap: 'wrap', gap: 3 }}>
                        <Avatar
                            src={
                                isSchoolAdmin
                                    ? (profileData?.adminProfilePicBase64?.startsWith('data:')
                                        ? profileData?.adminProfilePicBase64
                                        : profileData?.adminProfilePicBase64
                                            ? `data:${profileData?.adminProfilePicContentType || 'image/png'};base64,${profileData?.adminProfilePicBase64}`
                                            : null)
                                    : (profileData?.profilePicBase64?.startsWith('data:')
                                        ? profileData?.profilePicBase64
                                        : profileData?.profilePicBase64
                                            ? `data:image/png;base64,${profileData?.profilePicBase64}`
                                            : null)
                            }
                            sx={{
                                width: { xs: 130, md: 160 },
                                height: { xs: 130, md: 160 },
                                border: '5px solid rgba(255, 255, 255, 0.95)',
                                boxShadow: '0 12px 40px rgba(0, 0, 0, 0.25)',
                                flexShrink: 0
                            }}
                        >
                            <Person sx={{ fontSize: 80, color: '#fff' }} />
                        </Avatar>


                        <Box sx={{ flex: 1, minWidth: { xs: '100%', sm: 300 } }}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                                <Box sx={{ flex: 1 }}>
                                    <Typography
                                        variant="h3"
                                        fontWeight="bold"
                                        sx={{
                                            color: '#fff',
                                            mb: 0.5,
                                            fontSize: { xs: '1.75rem', md: '2.5rem' },
                                            letterSpacing: '-0.5px'
                                        }}
                                    >
                                        {displayName}
                                    </Typography>
                                    <Typography
                                        variant="h6"
                                        sx={{
                                            color: 'rgba(255, 255, 255, 0.85)',
                                            fontWeight: 400,
                                            fontSize: { xs: '1rem', md: '1.25rem' }
                                        }}
                                    >
                                        @{profileData?.username || user?.username}
                                    </Typography>
                                </Box>
                                <IconButton
                                    onClick={handleEditClick}
                                    sx={{
                                        bgcolor: 'rgba(255, 255, 255, 0.2)',
                                        color: '#fff',
                                        width: 56,
                                        height: 56,
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255, 255, 255, 0.3)',
                                        '&:hover': {
                                            bgcolor: 'rgba(255, 255, 255, 0.3)',
                                            transform: 'scale(1.05)'
                                        },
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    <Edit sx={{ fontSize: 24 }} />
                                </IconButton>
                            </Box>


                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 2 }}>
                                {roles.map((role, index) => (
                                    <Chip
                                        key={index}
                                        label={getRoleDisplayName(role)}
                                        icon={<BadgeIcon sx={{ color: '#fff !important', fontSize: 18 }} />}
                                        sx={{
                                            bgcolor: 'rgba(255, 255, 255, 0.2)',
                                            color: '#fff',
                                            fontWeight: 500,
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            fontSize: '0.875rem',
                                            height: 38,
                                            px: 1,
                                            '& .MuiChip-icon': {
                                                ml: 1
                                            }
                                        }}
                                    />
                                ))}
                            </Box>


                            <Chip
                                icon={profileData?.userActiveStatus || profileData?.schoolActiveStatus ?
                                    <CheckCircle sx={{ color: '#4CAF50 !important' }} /> :
                                    <Cancel sx={{ color: '#f44336 !important' }} />}
                                label={profileData?.userActiveStatus || profileData?.schoolActiveStatus ? 'Active Account' : 'Inactive Account'}
                                sx={{
                                    bgcolor: 'rgba(255, 255, 255, 0.2)',
                                    color: '#fff',
                                    fontWeight: 500,
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255, 255, 255, 0.3)',
                                    height: 38
                                }}
                            />
                        </Box>
                    </Box>
                </Box>


                {/* Details Section */}
                <Box sx={{ bgcolor: '#fafafa', px: { xs: 3, md: 5 }, py: 5, position: 'relative', zIndex: 1 }}>
                    {isSchoolAdmin ? (
                        <>
                            {/* Administrator Information */}
                            <InfoSection
                                title="Administrator Information"
                                data={[
                                    {
                                        items: [
                                            { icon: Person, label: 'Admin Name', value: profileData?.adminName },
                                            { icon: BadgeIcon, label: 'Admin Passcode', value: profileData?.adminPasscode },
                                            { icon: Person, label: 'Username', value: profileData?.username },
                                        ],
                                    },
                                    {
                                        items: [
                                            { icon: Email, label: 'Admin Email', value: profileData?.adminEmail },
                                            { icon: Phone, label: 'Admin Contact', value: profileData?.adminContactNumber },
                                            {
                                                icon: CalendarToday,
                                                label: 'Date of Creation',
                                                value: profileData?.dateOfCreation
                                                    ? new Date(profileData.dateOfCreation).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric',
                                                    })
                                                    : 'N/A',
                                            },
                                        ],
                                    },
                                ]}
                            />

                            <Divider sx={{ my: 5, borderColor: 'rgba(0,0,0,0.08)' }} />
                            {/* School Information */}
                            <InfoSection
                                title="School Information"
                                data={[
                                    {
                                        items: [
                                            { icon: School, label: 'School Name', value: profileData?.schoolName },
                                            { icon: Business, label: 'School Type', value: profileData?.schoolType },
                                            { icon: Fingerprint, label: 'School ID', value: profileData?.schoolId },
                                        ],
                                    },
                                    {
                                        items: [
                                            { icon: BadgeIcon, label: 'Registration Number', value: profileData?.schoolRegNumber },
                                            { icon: Phone, label: 'School Contact', value: profileData?.schoolContactNumber },
                                            { icon: PhoneInTalk, label: 'Landline', value: profileData?.schoolLandline },
                                        ],
                                    },
                                ]}
                            />


                            {/* School Address */}
                            <Divider sx={{ my: 5, borderColor: 'rgba(0,0,0,0.08)' }} />
                            <InfoSection
                                title="School Address"
                                data={[
                                    {
                                        items: [
                                            { icon: Home, label: 'Building Number', value: profileData?.schoolBuildingNumber },
                                            { icon: LocationOn, label: 'Street', value: profileData?.schoolStreet },
                                            { icon: Business, label: 'City/Mandal', value: profileData?.schoolCityOrMandal },
                                        ],
                                    },
                                    {
                                        items: [
                                            { icon: LocationOn, label: 'District', value: profileData?.schoolDistrict },
                                            { icon: Public, label: 'State', value: profileData?.schoolState },
                                            { icon: Public, label: 'Country', value: profileData?.schoolCountry },
                                            { icon: LocationOn, label: 'Pincode', value: profileData?.schoolPincode },
                                        ],
                                    },
                                ]}
                            />


                            {/* School Logo */}
                            {profileData?.schoolLogoBase64 && (
                                <>
                                    <Divider sx={{ my: 5, borderColor: 'rgba(0,0,0,0.08)' }} />
                                    <GradientText variant="h5" gutterBottom sx={{ mb: 3, fontSize: '1.75rem', fontWeight: 700 }}>
                                        School Logo
                                    </GradientText>
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            justifyContent: 'center',
                                            p: 4,
                                            bgcolor: 'rgba(255, 255, 255, 0.65)',
                                            backdropFilter: 'blur(12px)',
                                            borderRadius: '20px',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.05)',
                                        }}
                                    >
                                        <img
                                            src={
                                                profileData.schoolLogoBase64.startsWith('data:')
                                                    ? profileData.schoolLogoBase64
                                                    : `data:${profileData.schoolLogoContentType || 'image/png'};base64,${profileData.schoolLogoBase64}`
                                            }
                                            alt="School Logo"
                                            style={{
                                                maxWidth: '300px',
                                                maxHeight: '300px',
                                                objectFit: 'contain'
                                            }}
                                        />
                                    </Box>
                                </>
                            )}
                        </>
                    ) : (
                        <>
                            {/* Personal Information */}
                            <InfoSection
                                title="Personal Information"
                                data={[
                                    {
                                        items: [
                                            { icon: Person, label: 'Full Name', value: profileData?.fullName },
                                            { icon: Person, label: 'Username', value: profileData?.username },
                                            {
                                                icon: Person,
                                                label: 'Gender',
                                                value: profileData?.gender?.charAt(0).toUpperCase() + profileData?.gender?.slice(1)
                                            },
                                        ],
                                    },
                                    {
                                        items: [
                                            {
                                                icon: Cake,
                                                label: 'Date of Birth',
                                                value: profileData?.dateOfBirth
                                                    ? new Date(profileData.dateOfBirth).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric',
                                                    })
                                                    : 'N/A',
                                            },
                                            { icon: Work, label: 'Occupation', value: profileData?.occupation },
                                            {
                                                icon: CalendarToday,
                                                label: 'Registration Date',
                                                value: profileData?.registrationDate
                                                    ? new Date(profileData.registrationDate).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric',
                                                    })
                                                    : 'N/A',
                                            },
                                        ],
                                    },
                                ]}
                            />


                            {/* Contact Information & School Association - Side by Side */}
                            <Divider sx={{ my: 5, borderColor: 'rgba(0,0,0,0.08)' }} />
                            <GradientText
                                variant="h5"
                                gutterBottom
                                sx={{
                                    mb: 3,
                                    fontSize: '1.75rem',
                                    fontWeight: 700,
                                    letterSpacing: 0.5,
                                }}
                            >
                                Contact & School Association
                            </GradientText>
                            <Grid container spacing={3} sx={{ mb: 5 }}>
                                {/* Contact Information */}
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Box
                                        sx={{
                                            p: 3,
                                            borderRadius: '20px',
                                            background: 'rgba(255, 255, 255, 0.65)',
                                            backdropFilter: 'blur(12px)',
                                            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.05)',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                                            '&:hover': {
                                                transform: 'scale(1.025)',
                                                boxShadow: '0 12px 32px rgba(0, 0, 0, 0.1)',
                                            },
                                            height: '100%'
                                        }}
                                    >
                                        <Typography
                                            variant="h6"
                                            sx={{
                                                mb: 2,
                                                fontWeight: 600,
                                                color: '#2c3e50',
                                                fontSize: '1rem'
                                            }}
                                        >
                                            Contact Information
                                        </Typography>
                                        <CardContent sx={{ p: 0 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                                <Box
                                                    sx={{
                                                        width: 40,
                                                        height: 40,
                                                        borderRadius: '12px',
                                                        background: 'linear-gradient(135deg, #ff7a2f, #d93d9a)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        mr: 2,
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    <Email sx={{ color: '#fff', fontSize: 22 }} />
                                                </Box>
                                                <Box>
                                                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                                                        Email Address
                                                    </Typography>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary', lineHeight: 1.4 }}>
                                                        {profileData?.email || 'N/A'}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                <Box
                                                    sx={{
                                                        width: 40,
                                                        height: 40,
                                                        borderRadius: '12px',
                                                        background: 'linear-gradient(135deg, #ff7a2f, #d93d9a)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        mr: 2,
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    <Phone sx={{ color: '#fff', fontSize: 22 }} />
                                                </Box>
                                                <Box>
                                                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                                                        Contact Number
                                                    </Typography>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary', lineHeight: 1.4 }}>
                                                        {profileData?.contactNumber || 'N/A'}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </CardContent>
                                    </Box>
                                </Grid>

                                {/* School Association */}
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Box
                                        sx={{
                                            p: 3,
                                            borderRadius: '20px',
                                            background: 'rgba(255, 255, 255, 0.65)',
                                            backdropFilter: 'blur(12px)',
                                            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.05)',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                                            '&:hover': {
                                                transform: 'scale(1.025)',
                                                boxShadow: '0 12px 32px rgba(0, 0, 0, 0.1)',
                                            },
                                            height: '100%'
                                        }}
                                    >
                                        <Typography
                                            variant="h6"
                                            sx={{
                                                mb: 2,
                                                fontWeight: 600,
                                                color: '#2c3e50',
                                                fontSize: '1rem'
                                            }}
                                        >
                                            School Association
                                        </Typography>
                                        <CardContent sx={{ p: 0 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                                <Box
                                                    sx={{
                                                        width: 40,
                                                        height: 40,
                                                        borderRadius: '12px',
                                                        background: 'linear-gradient(135deg, #ff7a2f, #d93d9a)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        mr: 2,
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    <School sx={{ color: '#fff', fontSize: 22 }} />
                                                </Box>
                                                <Box>
                                                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                                                        School Name
                                                    </Typography>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary', lineHeight: 1.4 }}>
                                                        {profileData?.schoolSelected || 'N/A'}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                                <Box
                                                    sx={{
                                                        width: 40,
                                                        height: 40,
                                                        borderRadius: '12px',
                                                        background: 'linear-gradient(135deg, #ff7a2f, #d93d9a)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        mr: 2,
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    <BadgeIcon sx={{ color: '#fff', fontSize: 22 }} />
                                                </Box>
                                                <Box>
                                                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                                                        Registration No.
                                                    </Typography>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary', lineHeight: 1.4 }}>
                                                        {profileData?.schoolRegNumber || 'N/A'}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                            {/* <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                <Box
                                                    sx={{
                                                        width: 40,
                                                        height: 40,
                                                        borderRadius: '12px',
                                                        background: 'linear-gradient(135deg, #ff7a2f, #d93d9a)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        mr: 2,
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    <BadgeIcon sx={{ color: '#fff', fontSize: 22 }} />
                                                </Box>
                                                <Box>
                                                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                                                        School Passcode
                                                    </Typography>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary', lineHeight: 1.4 }}>
                                                        {profileData?.schoolPasscode || 'N/A'}
                                                    </Typography>
                                                </Box>
                                            </Box> */}
                                        </CardContent>
                                    </Box>
                                </Grid>
                            </Grid>


                            {/* Address Details */}
                            <Divider sx={{ my: 5, borderColor: 'rgba(0,0,0,0.08)' }} />
                            <InfoSection
                                title="Address Details"
                                data={[
                                    {
                                        items: [
                                            { icon: Home, label: 'House Number', value: profileData?.houseNumber },
                                            { icon: LocationOn, label: 'Street', value: profileData?.street },
                                            { icon: LocationOn, label: 'Belonging', value: profileData?.belonging },
                                            { icon: Business, label: 'City/Mandal', value: profileData?.cityOrMandal },
                                        ],
                                    },
                                    {
                                        items: [
                                            { icon: LocationOn, label: 'District', value: profileData?.district },
                                            { icon: Public, label: 'State', value: profileData?.state },
                                            { icon: Public, label: 'Country', value: profileData?.country },
                                            { icon: LocationOn, label: 'Full Address', value: profileData?.address },
                                        ],
                                    },
                                ]}
                            />


                            {/* Digital Signature */}
                            {profileData?.signatureBase64 && (
                                <>
                                    <Divider sx={{ my: 5, borderColor: 'rgba(0,0,0,0.08)' }} />
                                    <GradientText variant="h5" gutterBottom sx={{ mb: 3, fontSize: '1.75rem', fontWeight: 700 }}>
                                        Digital Signature
                                    </GradientText>
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            justifyContent: 'center',
                                            p: 4,
                                            bgcolor: 'rgba(255, 255, 255, 0.65)',
                                            backdropFilter: 'blur(12px)',
                                            borderRadius: '20px',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.05)',
                                        }}
                                    >
                                        <img
                                            src={
                                                profileData.signatureBase64.startsWith('data:')
                                                    ? profileData.signatureBase64
                                                    : `data:image/png;base64,${profileData.signatureBase64}`
                                            }
                                            alt="Signature"
                                            style={{
                                                maxWidth: '400px',
                                                maxHeight: '200px',
                                                objectFit: 'contain',
                                                border: '2px solid rgba(255, 255, 255, 0.5)',
                                                borderRadius: '12px',
                                                padding: '12px',
                                                background: 'rgba(255, 255, 255, 0.8)'
                                            }}
                                        />
                                    </Box>
                                </>
                            )}
                        </>
                    )}
                </Box>
            </GradientPaper>
        </Container>
    );
};


export default ViewProfile;
