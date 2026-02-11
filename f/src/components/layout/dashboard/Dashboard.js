import React, { useState, useEffect } from 'react';
import { Box, Typography, Paper, Grid, Card, CardContent, Chip, Container } from '@mui/material';
import { styled } from '@mui/material/styles';
import WavingHandIcon from '@mui/icons-material/WavingHand';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SecurityIcon from '@mui/icons-material/Security';
import AppsIcon from '@mui/icons-material/Apps';
import { useAuth } from '../../../contexts/AuthContext';


const GradientText = styled('span')(({ theme }) => ({
    background: 'linear-gradient(90deg, #00f260, #0575e6, #ff3cac, #ff5e62)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: 'bold',
}));


const StyledCard = styled(Card)(({ theme }) => ({
    borderRadius: 16,
    background: '#ffffff',
    border: '1px solid #e8e8e8',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
    transition: 'all 0.3s ease',
    position: 'relative',
    overflow: 'visible',
}));


// Add keyframe animations
const globalStyles = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  @keyframes shimmer {
    0% {
      background-position: -1000px 0;
    }
    100% {
      background-position: 1000px 0;
    }
  }
`;


const Dashboard = () => {
    const { user, profileData } = useAuth();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // Inject global styles
        const styleSheet = document.createElement('style');
        styleSheet.textContent = globalStyles;
        document.head.appendChild(styleSheet);

        // Trigger animations
        setMounted(true);

        return () => {
            document.head.removeChild(styleSheet);
        };
    }, []);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 16) return 'Good Afternoon';
        return 'Good Evening';
    };

    const getUserRoles = () => {
        try {
            const token = sessionStorage.getItem('accessToken');
            if (token) {
                const decoded = JSON.parse(atob(token.split('.')[1]));
                return decoded.role || [];
            }
        } catch (error) {
            console.error('Error decoding token:', error);
        }
        return [];
    };

    const getRoleBasedTips = (roles) => {
        if (roles.includes('SUPER_ADMIN')) {
            return [
                'Manage all <strong>schools</strong> and approve school registrations',
                'Review and approve <strong>module access requests</strong> from schools',
                'Monitor <strong>system-wide usage</strong> and manage global settings',
                'Access <strong>all administrative functions</strong> across the platform',
            ];
        }

        if (roles.includes('ADMIN') || roles.includes('SCHOOL_ADMIN')) {
            return [
                'Use <strong>User Management</strong> to manage school staff and educators',
                'Generate <strong>passcodes</strong> for new users to register accounts',
                'Manage <strong>module assignments</strong> to control feature access',
                'Monitor school operations through the <strong>sidebar menu</strong>',
            ];
        }

        if (roles.includes('SPECIAL_EDUCATOR')) {
            return [
                'Use the <strong>sidebar menu</strong> to navigate to different modules',
                'Select a <strong>child profile</strong> to access assessment and IEP modules',
                'Complete <strong>assessments</strong> for assigned children',
                'Create and manage <strong>IEP plans</strong> for individualized education',
            ];
        }

        if (roles.includes('TEACHER')) {
            return [
                'Select a <strong>child profile</strong> to view assigned students',
                'Access <strong>assessment tools</strong> available for your role',
                'Review <strong>IEP goals</strong> and track student progress',
                'Collaborate with special educators through the platform',
            ];
        }

        if (roles.includes('CLINICAL_PSYCHOLOGIST') || roles.includes('MEDICAL_OFFICER')) {
            return [
                'Select a <strong>child profile</strong> to access clinical assessments',
                'Conduct <strong>diagnostic evaluations</strong> using available tools',
                'Review and update <strong>assessment reports</strong>',
                'Collaborate with the educational team through the platform',
            ];
        }

        if (roles.includes('OCCUPATIONAL_THERAPIST')) {
            return [
                'Select a <strong>child profile</strong> to access therapy modules',
                'Conduct <strong>occupational assessments</strong> and interventions',
                'Track <strong>sensory and motor development</strong> progress',
                'Create therapy plans tailored to individual needs',
            ];
        }

        if (roles.includes('SPEECH_THERAPIST')) {
            return [
                'Select a <strong>child profile</strong> to access speech therapy modules',
                'Conduct <strong>speech and language assessments</strong>',
                'Design <strong>communication intervention</strong> plans',
                'Monitor progress and adjust therapy strategies',
            ];
        }

        if (roles.includes('SUPERVISOR')) {
            return [
                'Monitor <strong>team performance</strong> and student progress',
                'Review <strong>assessment reports</strong> from your team',
                'Oversee <strong>IEP implementation</strong> and quality',
                'Access administrative functions through the sidebar menu',
            ];
        }

        if (roles.includes('PARENTS')) {
            return [
                'View your child\'s <strong>profile and progress</strong>',
                'Access <strong>assessment results</strong> and reports',
                'Review <strong>IEP goals</strong> and educational plans',
                'Stay updated on your child\'s educational journey',
            ];
        }

        return [
            'Use the <strong>sidebar menu</strong> to navigate available modules',
            'Check the <strong>notification bell</strong> for important updates',
            'Click your <strong>profile avatar</strong> to edit profile or logout',
            'Contact your administrator for access to additional features',
        ];
    };

    const userRoles = getUserRoles();
    const userName = profileData?.displayName || profileData?.fullName || user?.username || 'Guest';
    const userModules = JSON.parse(sessionStorage.getItem('userModules') || '[]');
    const roleTips = getRoleBasedTips(userRoles);

    return (
        <Container
            maxWidth={false}
            disableGutters
            sx={{ width: '100%', py: 0 }}
        >
            {/* Welcome Header */}
            <Paper
                elevation={0}
                sx={{
                    p: 6,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, rgba(255, 133, 51, 0.07), rgba(211, 61, 151, 0.05))',
                    backdropFilter: 'blur(14px)',
                    border: '4px solid rgba(255, 255, 255, 0.9)',
                    mb: 4,
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
                    animation: mounted ? 'fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: '-100%',
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
                        animation: mounted ? 'shimmer 2s ease-in-out 0.5s' : 'none',
                    },
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <WavingHandIcon
                        sx={{
                            fontSize: 48,
                            color: '#e6696a',
                            animation: mounted ? 'scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s both' : 'none',
                            '&:hover': {
                                animation: 'float 2s ease-in-out infinite',
                            },
                        }}
                    />
                    <Box
                        sx={{
                            animation: mounted ? 'slideInRight 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both' : 'none',
                        }}
                    >
                        <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                            {getGreeting()},{" "}
                            <Box
                                component="span"
                                sx={{
                                    background: 'linear-gradient(135deg, #ff8533, #d33d97)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    display: 'inline',
                                }}
                            >
                                {userName} !!
                            </Box>
                        </Typography>

                        <Typography
                            variant="subtitle2"
                            color="grey.800"
                            sx={{
                                fontWeight: 400,
                                opacity: 0.85,
                                fontSize: '1.5rem',
                                fontFamily: `'Cedarville Cursive', cursive`,
                            }}
                        >
                            Welcome to <GradientText>e-Saadhya</GradientText> Dashboard
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mt: 3 }}>
                    {userRoles.map((role, index) => (
                        <Chip
                            key={index}
                            label={role.replace(/_/g, ' ')}
                            sx={{
                                background: 'linear-gradient(135deg, #ff8533, #d33d97)',
                                color: '#fff',
                                fontWeight: 600,
                                borderRadius: 20,
                                px: 2,
                                py: 0.5,
                                fontSize: '0.9rem',
                                border: 'none',
                                boxShadow: '0 4px 12px rgba(255, 133, 51, 0.3)',
                                animation: mounted
                                    ? `scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.5 + index * 0.1}s both`
                                    : 'none',
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                '&:hover': {
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0 6px 16px rgba(255, 133, 51, 0.4)',
                                },
                            }}
                        />
                    ))}
                </Box>
            </Paper>

            {/* Info Cards */}
            <Grid container spacing={2.5}>
                {/* Profile Status Card */}
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Box
                        sx={{
                            animation: mounted ? 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both' : 'none',
                        }}
                    >
                        <StyledCard
                            sx={{
                                '&:hover': {
                                    transform: 'translateY(-8px)',
                                    boxShadow: '0 12px 24px rgba(255, 133, 51, 0.15)',
                                    transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                },
                            }}
                        >
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: -15,
                                    right: 20,
                                    width: 50,
                                    height: 50,
                                    borderRadius: 4,
                                    background: 'linear-gradient(135deg, #ff8533, #d33d97)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    zIndex: 1,
                                    animation: mounted ? 'scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s both' : 'none',
                                    transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                    '&:hover': {
                                        transform: 'rotate(10deg) scale(1.1)',
                                    },
                                }}
                            >
                                <AccountCircleIcon sx={{ fontSize: 30, color: '#fff' }} />
                            </Box>

                            <CardContent sx={{ p: 3, pt: 2 }}>
                                <Typography
                                    variant="overline"
                                    sx={{
                                        color: '#8B93A6',
                                        fontWeight: 600,
                                        fontSize: '1.2rem',
                                        letterSpacing: 0.8,
                                        display: 'block',
                                        mb: 2.5,
                                    }}
                                >
                                    Profile Status
                                </Typography>

                                <Typography
                                    variant="h4"
                                    sx={{
                                        color: profileData ? '#27ae60' : '#f39c12',
                                        fontWeight: 700,
                                        mb: 0.5,
                                        fontSize: '1.75rem',
                                    }}
                                >
                                    {profileData ? 'Complete' : 'Incomplete'}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: '#8B93A6',
                                        fontSize: '1rem',
                                        lineHeight: 1.5,
                                    }}
                                >
                                    {profileData ? 'All information is up to date.' : 'Please complete your profile.'}
                                </Typography>
                            </CardContent>
                        </StyledCard>
                    </Box>
                </Grid>

                {/* Access Level Card */}
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Box
                        sx={{
                            animation: mounted ? 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.5s both' : 'none',
                        }}
                    >
                        <StyledCard
                            sx={{
                                '&:hover': {
                                    transform: 'translateY(-8px)',
                                    boxShadow: '0 12px 24px rgba(211, 61, 151, 0.15)',
                                    transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                },
                            }}
                        >
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: -15,
                                    right: 20,
                                    width: 50,
                                    height: 50,
                                    borderRadius: 4,
                                    background: 'linear-gradient(135deg, #d33d97, #ff8533)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    zIndex: 1,
                                    animation: mounted ? 'scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.7s both' : 'none',
                                    transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                    '&:hover': {
                                        transform: 'rotate(-10deg) scale(1.1)',
                                    },
                                }}
                            >
                                <SecurityIcon sx={{ fontSize: 30, color: '#fff' }} />
                            </Box>

                            <CardContent sx={{ p: 3, pt: 2 }}>
                                <Typography
                                    variant="overline"
                                    sx={{
                                        color: '#8B93A6',
                                        fontWeight: 600,
                                        fontSize: '1.2rem',
                                        letterSpacing: 0.8,
                                        display: 'block',
                                        mb: 2.5,
                                    }}
                                >
                                    Access Level
                                </Typography>

                                <Typography
                                    variant="h4"
                                    sx={{
                                        color: '#e6696a',
                                        fontWeight: 700,
                                        mb: 0.5,
                                        fontSize: '1.75rem',
                                    }}
                                >
                                    {userRoles.length}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: '#8B93A6',
                                        fontSize: '1rem',
                                        lineHeight: 1.5,
                                    }}
                                >
                                    {userRoles.length !== 1 ? 'Roles' : 'Role'} assigned
                                </Typography>
                            </CardContent>
                        </StyledCard>
                    </Box>
                </Grid>

                {/* Available Modules Card */}
                <Grid size={{ xs: 12, sm: 12, md: 4 }}>
                    <Box
                        sx={{
                            animation: mounted ? 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.6s both' : 'none',
                        }}
                    >
                        <StyledCard
                            sx={{
                                '&:hover': {
                                    transform: 'translateY(-8px)',
                                    boxShadow: '0 12px 24px rgba(255, 133, 51, 0.15)',
                                    transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                },
                            }}
                        >
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: -15,
                                    right: 20,
                                    width: 50,
                                    height: 50,
                                    borderRadius: 4,
                                    background: 'linear-gradient(135deg, #ff8533, #d33d97)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    zIndex: 1,
                                    animation: mounted ? 'scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.8s both' : 'none',
                                    transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                    '&:hover': {
                                        transform: 'rotate(10deg) scale(1.1)',
                                    },
                                }}
                            >
                                <AppsIcon sx={{ fontSize: 30, color: '#fff' }} />
                            </Box>

                            <CardContent sx={{ p: 3, pt: 2 }}>
                                <Typography
                                    variant="overline"
                                    sx={{
                                        color: '#8B93A6',
                                        fontWeight: 600,
                                        fontSize: '1.2rem',
                                        letterSpacing: 0.8,
                                        display: 'block',
                                        mb: 2.5,
                                    }}
                                >
                                    Available Modules
                                </Typography>

                                <Typography
                                    variant="h4"
                                    sx={{
                                        color: '#e6696a',
                                        fontWeight: 700,
                                        mb: 0.5,
                                        fontSize: '1.75rem',
                                    }}
                                >
                                    {userModules.length}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: '#8B93A6',
                                        fontSize: '1rem',
                                        lineHeight: 1.5,
                                    }}
                                >
                                    {userModules.length !== 1 ? 'Modules' : 'Module'} accessible
                                </Typography>
                            </CardContent>
                        </StyledCard>
                    </Box>
                </Grid>
            </Grid>

            {/* Quick Tips */}
            <Paper
                elevation={0}
                sx={{
                    p: 3,
                    mt: 2.5,
                    borderRadius: 3,
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(14px)',
                    border: '4px solid rgba(255, 255, 255, 0.9)',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
                    position: 'relative',
                    overflow: 'hidden',
                    animation: mounted ? 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.7s both' : 'none',
                }}
            >
                <Box sx={{ position: 'relative', zIndex: 1 }}>
                    <Typography
                        variant="overline"
                        sx={{
                            color: '#8B93A6',
                            fontWeight: 600,
                            fontSize: '1.2rem',
                            letterSpacing: 0.8,
                        }}
                    >
                        Quick Tips for Your Role
                    </Typography>

                    <Box component="ul" sx={{ pl: 2.5, mt: 1, '& li': { mb: 1 } }}>
                        {roleTips.map((tip, index) => (
                            <Typography
                                key={index}
                                component="li"
                                variant="body2"
                                sx={{
                                    color: '#34495e',
                                    lineHeight: 1.6,
                                    fontWeight: 500,
                                    animation: mounted
                                        ? `slideInRight 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.9 + index * 0.1}s both`
                                        : 'none',
                                    '&::marker': {
                                        color: '#e6696a',
                                    },
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        transform: 'translateX(5px)',
                                        color: '#2c3e50',
                                    },
                                }}
                                dangerouslySetInnerHTML={{ __html: tip }}
                            />
                        ))}
                    </Box>
                </Box>
            </Paper>
        </Container>
    );
};

export default Dashboard;
