import React from 'react';
import { Card, CardContent, Box, Typography, Button } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { useNavigate } from 'react-router-dom';

export const EmptyClassState = ({ onSetupClick }) => {
    const navigate = useNavigate();

    const handleNavigate = (e) => {
        e.preventDefault();
        // if (onSetupClick) {
        //     onSetupClick();
        // } else {
        //     navigate('/dashboard', { replace: true });
        // }
        navigate('/dashboard', { replace: true });
    };

    return (
        <Card
            sx={{
                borderRadius: '16px',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                overflow: 'hidden',
                backgroundColor: '#fff',
                maxWidth: '800px',
                margin: '0 auto',
                mt: 4
            }}
        >
            <CardContent sx={{ p: { xs: 4, sm: 6 }, textAlign: 'center' }}>
                {/* Icon Container */}
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        mb: 3
                    }}
                >
                    <Box
                        sx={{
                            width: 80,
                            height: 80,
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            '&::before': {
                                content: '""',
                                position: 'absolute',
                                width: '100%',
                                height: '100%',
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                opacity: 0.2,
                                filter: 'blur(10px)',
                            }
                        }}
                    >
                        <WarningAmberIcon sx={{ fontSize: 50, color: '#fff' }} />
                    </Box>
                </Box>

                {/* Title */}
                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 700,
                        color: '#1a202c',
                        mb: 2,
                        fontSize: { xs: '1.5rem', sm: '2rem' }
                    }}
                >
                    Classes Not Configured
                </Typography>

                {/* Description */}
                <Typography
                    variant="body1"
                    sx={{
                        color: '#64748b',
                        mb: 1,
                        fontSize: { xs: '0.95rem', sm: '1.05rem' },
                        lineHeight: 1.7,
                        maxWidth: '600px',
                        margin: '0 auto'
                    }}
                >
                    Before you can register students, the school administrator needs to set up groups,
                    classes, and sections in the system.
                </Typography>

                <Typography
                    variant="body2"
                    sx={{
                        color: '#94a3b8',
                        mb: 4,
                        fontSize: { xs: '0.85rem', sm: '0.95rem' },
                        fontStyle: 'italic'
                    }}
                >
                    This ensures students are properly organized by their academic levels.
                </Typography>

                {/* Divider */}
                <Box
                    sx={{
                        width: 60,
                        height: 4,
                        background: 'linear-gradient(90deg, #f06d24, #d43a82)',
                        borderRadius: 2,
                        margin: '0 auto',
                        mb: 4
                    }}
                />

                {/* Instructions */}
                <Box
                    sx={{
                        backgroundColor: '#f8fafc',
                        borderRadius: '12px',
                        p: 3,
                        mb: 4,
                        textAlign: 'left',
                        border: '1px solid #e2e8f0'
                    }}
                >
                    <Typography
                        variant="subtitle1"
                        sx={{
                            fontWeight: 600,
                            color: '#334155',
                            mb: 2,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1
                        }}
                    >
                        <SchoolIcon sx={{ fontSize: 20, color: '#f06d24' }} />
                        What needs to be done:
                    </Typography>
                    <Box component="ul" sx={{ pl: 3, m: 0, color: '#64748b' }}>
                        <li style={{ marginBottom: '8px' }}>
                            <Typography variant="body2">
                                Create class groups (e.g., Primary, Secondary, Pre-Primary)
                            </Typography>
                        </li>
                        <li style={{ marginBottom: '8px' }}>
                            <Typography variant="body2">
                                Add classes within each group (e.g., Nursery, LKG, UKG)
                            </Typography>
                        </li>
                        <li>
                            <Typography variant="body2">
                                Define sections for each class (e.g., Section A, Section B)
                            </Typography>
                        </li>
                    </Box>
                </Box>

                {/* Action Button */}
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Button
                        variant="contained"
                        type="button"
                        onClick={handleNavigate}
                        sx={{
                            background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                            color: '#fff',
                            px: 4,
                            py: 1.5,
                            borderRadius: '10px',
                            textTransform: 'none',
                            fontSize: '1rem',
                            fontWeight: 500,
                            boxShadow: '0 4px 15px rgba(240, 109, 36, 0.4)',
                            transition: 'all 0.3s ease-in-out',
                            '&:hover': {
                                background: 'linear-gradient(135deg, #e85d1a, #c22d70)',
                                boxShadow: '0 6px 20px rgba(240, 109, 36, 0.6)',
                                transform: 'translateY(-2px)',
                            },
                            '&:active': {
                                transform: 'translateY(0px)',
                                boxShadow: '0 3px 10px rgba(240, 109, 36, 0.4)',
                            }
                        }}
                    >
                        Go back to Dashboard
                    </Button>
                </Box>

                {/* Help Text */}
                <Typography
                    variant="caption"
                    sx={{
                        display: 'block',
                        mt: 3,
                        color: '#94a3b8',
                        fontSize: '0.85rem'
                    }}
                >
                    Need help? Contact your school administrator or IT support team.
                </Typography>
            </CardContent>
        </Card>
    );
};
