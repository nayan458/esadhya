import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Box,
    Avatar,
    Typography,
    Tooltip,
    IconButton,
    Chip,
    Badge,
    Skeleton,
} from '@mui/material';
import { MoreVert, VerifiedUser, School } from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import { useUser } from '../../../contexts/UserContext';
import axiosInstance from '../../../services/axiosInterceptor';

const ChildProfileTile = ({
    collapsed,
    onOpenDrawer,
    onOpenSwitcher
}) => {
    const { selectedUser, loading } = useUser();
    const [childPictureUrl, setChildPictureUrl] = useState(null);
    const [pictureLoading, setPictureLoading] = useState(false);
    const [pictureError, setPictureError] = useState(false);

    console.log(selectedUser);

    // Fetch child picture when selectedUser changes
    useEffect(() => {
        const fetchChildPicture = async () => {
            if (selectedUser?.registrationNo) {
                setPictureLoading(true);
                setPictureError(false);

                try {
                    // const response = await axiosInstance.get(
                    //     `/api/child/${selectedUser.registrationNo}/picture`,
                    //     {
                    //         responseType: 'blob', // Important: specify blob response type
                    //         headers: {
                    //             'Accept': 'image/*',
                    //         },
                    //         timeout: 10000, // 10 second timeout
                    //     }
                    // );
                    const response = await axiosInstance.get(
                        '/api/child/picture',
                        {
                            params: {
                                registrationNo: selectedUser.registrationNo
                            },
                            responseType: 'blob',
                            headers: {
                                Accept: 'image/*',
                            },
                            timeout: 10000,
                        }
                    );
                    
                    // Create object URL from blob response
                    const imageUrl = URL.createObjectURL(response.data);
                    setChildPictureUrl(imageUrl);

                } catch (error) {
                    if (error.response?.status === 404) {
                        // No picture found - this is expected, just use initials
                        console.log('No picture found for child:', selectedUser.registrationNo);
                        setChildPictureUrl(null);
                        setPictureError(false);
                    } else if (axios.isCancel(error)) {
                        // Request was cancelled
                        console.log('Request cancelled');
                    } else {
                        // Other errors
                        console.error('Error fetching child picture:', error.message);
                        setChildPictureUrl(null);
                        setPictureError(true);
                    }
                } finally {
                    setPictureLoading(false);
                }
            } else {
                // No selected user or no registration number
                setChildPictureUrl(null);
                setPictureError(false);
            }
        };

        fetchChildPicture();

        // Cleanup function to revoke object URL to prevent memory leaks
        return () => {
            if (childPictureUrl) {
                URL.revokeObjectURL(childPictureUrl);
            }
        };
    }, [selectedUser?.registrationNo]);

    // Clean up object URL when component unmounts
    useEffect(() => {
        return () => {
            if (childPictureUrl) {
                URL.revokeObjectURL(childPictureUrl);
            }
        };
    }, [childPictureUrl]);

    // Helper function to calculate age from date of birth
    const calculateAge = (dateOfBirth) => {
        if (!dateOfBirth) return null;
        const today = new Date();
        const birthDate = new Date(dateOfBirth);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    // Generate initials from fullname
    const initials = selectedUser?.fullname
        ?.split(' ')
        .map(p => p[0])
        .slice(0, 2)
        .join('') || '+';

    // Calculate age
    const childAge = selectedUser?.dateOfBirth ? calculateAge(selectedUser.dateOfBirth) : null;

    // Determine what to show in avatar
    const shouldShowPicture = childPictureUrl && !pictureError;
    const isAvatarLoading = loading || pictureLoading;

    // Loading skeleton
    if (loading) {
        return (
            <Box sx={{ mx: collapsed ? 'auto' : 1, my: 1.5, p: collapsed ? 1 : 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: collapsed ? 0 : 1.5 }}>
                    <Skeleton variant="circular" width={collapsed ? 32 : 44} height={collapsed ? 32 : 44} />
                    {!collapsed && (
                        <Box sx={{ flex: 1 }}>
                            <Skeleton variant="text" width="80%" height={20} />
                            <Skeleton variant="text" width="60%" height={16} />
                        </Box>
                    )}
                </Box>
            </Box>
        );
    }

    const TileContent = (
        <Box
            onClick={selectedUser ? onOpenDrawer : onOpenSwitcher}
            sx={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: collapsed ? 0 : 1.8,
                p: collapsed ? 1.2 : 2,
                mx: collapsed ? 'auto' : 1,
                // my: 1.5,
                mt: 1.5,
                borderRadius: 4,
                cursor: 'pointer',
                minHeight: collapsed ? 48 : 72,
                justifyContent: collapsed ? 'center' : 'flex-start',
                overflow: 'hidden',

                // Advanced background with better glass effect
                background: selectedUser
                    ? 'linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(248, 250, 252, 0.9))'
                    : 'linear-gradient(145deg, rgba(255, 255, 255, 0.6), rgba(248, 250, 252, 0.4))',
                backdropFilter: 'blur(20px) saturate(180%)',

                // Professional border
                border: selectedUser
                    ? '1.5px solid rgba(255, 94, 0, 0.15)'
                    : '1.5px dashed rgba(148, 163, 184, 0.4)',

                // Enhanced shadow
                boxShadow: selectedUser
                    ? '0 4px 20px rgba(255, 94, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05)'
                    : '0 2px 8px rgba(0, 0, 0, 0.04)',

                transition: 'all 350ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',

                // Subtle gradient overlay
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '50%',
                    background: selectedUser
                        ? 'linear-gradient(135deg, rgba(255, 94, 0, 0.03), transparent)'
                        : 'transparent',
                    pointerEvents: 'none',
                    borderRadius: '16px 16px 0 0',
                },

                '&:hover': {
                    transform: 'translateY(-3px) scale(1.02)',
                    boxShadow: selectedUser
                        ? '0 12px 35px rgba(255, 94, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.08)'
                        : '0 8px 25px rgba(0, 0, 0, 0.08)',
                    background: selectedUser
                        ? 'linear-gradient(145deg, rgba(255, 255, 255, 1), rgba(254, 252, 255, 0.98))'
                        : 'linear-gradient(145deg, rgba(255, 255, 255, 0.8), rgba(248, 250, 252, 0.6))',
                    border: selectedUser
                        ? '1.5px solid rgba(255, 94, 0, 0.25)'
                        : '1.5px dashed rgba(148, 163, 184, 0.6)',
                },

                '&:active': {
                    transform: 'translateY(-1px) scale(1.01)',
                    transition: 'all 150ms ease',
                }
            }}
        >
            {/* Professional Avatar with Picture Support */}
            {isAvatarLoading ? (
                <Skeleton
                    variant="circular"
                    width={collapsed ? 36 : 62}
                    height={collapsed ? 36 : 62}
                    sx={{
                        bgcolor: 'rgba(255, 94, 0, 0.1)',
                    }}
                />
            ) : (
                <Avatar
                    sx={{
                        width: collapsed ? 36 : 62,
                        height: collapsed ? 36 : 62,
                        borderRadius: '50%', // ✅ Force perfect circle

                        background: (shouldShowPicture || !selectedUser)
                            ? 'transparent'
                            : selectedUser
                                ? 'linear-gradient(135deg, #FF5E00, #DC148C)'
                                : 'linear-gradient(135deg, #E5E7EB, #F3F4F6)',
                        color: selectedUser ? '#fff' : '#6B7280',
                        fontWeight: 800,
                        fontSize: collapsed ? '0.875rem' : '1.125rem',
                        letterSpacing: '0.5px',
                        border: selectedUser && !shouldShowPicture ? 'none' : '2px dashed #CBD5E1',
                        transition: 'all 250ms ease',
                        boxShadow: selectedUser
                            ? '0 8px 25px rgba(255, 94, 0, 0.2), inset 0 1px 2px rgba(255, 255, 255, 0.3)'
                            : '0 2px 8px rgba(0, 0, 0, 0.06)',
                        textShadow: (selectedUser && !shouldShowPicture) ? '0 1px 2px rgba(0, 0, 0, 0.2)' : 'none',

                        ...(shouldShowPicture && {
                            border: '3px solid transparent',
                            borderRadius: '50%',
                            background: `linear-gradient(white, white) padding-box, 
                            linear-gradient(135deg, rgba(255, 94, 0, 0.6), rgba(220, 20, 140, 0.6)) border-box`,
                            boxShadow: '0 6px 18px rgba(255, 94, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.06)',
                        }),
                    }}
                    src={shouldShowPicture ? childPictureUrl : undefined}
                    alt={selectedUser?.fullname || 'Child'}
                    imgProps={{
                        onError: () => {
                            console.log('Image failed to load, showing initials');
                            setPictureError(true);
                            setChildPictureUrl(null);
                        },
                        style: {
                            objectFit: 'cover',
                            borderRadius: '50%',
                        }
                    }}
                >
                    {!shouldShowPicture && initials}
                </Avatar>
            )}

            {/* Professional Profile Information */}
            {!collapsed && (
                <Box sx={{ flex: 1, minWidth: 0, mr: 1.5 }}>
                    {/* Modern Name with Age - Clean Single Line */}
                    <Box sx={{ mb: 0.75 }}>
                        <Box sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            minWidth: 0,
                            overflow: 'hidden'
                        }}>
                            <Typography
                                variant="h6"
                                sx={{
                                    opacity: 0.98,
                                    fontSize: '1.25rem',
                                    fontFamily: `'Pacifico', cursive`,
                                    fontWeight: 500,
                                    color: selectedUser ? '#0F172A' : '#94A3B8',
                                    flex: 1,
                                    minWidth: 0,
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',

                                    ...(selectedUser && {
                                        background: 'linear-gradient(135deg, #ff8a4c 0%, #ff6cab 50%, #c14f8a 100%)',
                                        backgroundClip: 'text',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        color: 'transparent',
                                    }),

                                    transition: 'all 0.3s ease-in-out',
                                }}
                            >
                                {selectedUser?.fullname || 'Select Child'}
                            </Typography>
                        </Box>
                    </Box>

                    {/* SINGLE LINE METADATA - Registration, Class, Age */}
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.75,
                        flexWrap: 'nowrap',
                        mt: 0.5,
                        minWidth: 0
                    }}>
                        {selectedUser ? (
                            <>
                                {/* Registration Number Chip */}
                                <Chip
                                    icon={<VerifiedUser sx={{ fontSize: '14px !important' }} />}
                                    label={`REG ${selectedUser.registrationNo}`}
                                    size="small"
                                    sx={{
                                        height: 24,
                                        fontSize: '0.75rem',
                                        fontWeight: 600,
                                        background: 'linear-gradient(135deg, rgba(255, 94, 0, 0.08), rgba(220, 20, 140, 0.08))',
                                        color: '#EA580C',
                                        border: '1px solid rgba(255, 94, 0, 0.2)',
                                        borderRadius: 2,
                                        flexShrink: 0,
                                        '& .MuiChip-label': {
                                            px: 1,
                                            fontFamily: '"Inter", sans-serif',
                                            letterSpacing: '0.02em'
                                        },
                                        '& .MuiChip-icon': {
                                            color: '#EA580C',
                                            ml: 0.5
                                        }
                                    }}
                                />

                                {/* Class Chip */}
                                {/* {selectedUser.class_s && (
                                    <Chip
                                        icon={<School sx={{ fontSize: '14px !important' }} />}
                                        label={`Class ${selectedUser.class_s}`}
                                        size="small"
                                        sx={{
                                            height: 24,
                                            fontSize: '0.75rem',
                                            fontWeight: 600,
                                            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08), rgba(147, 51, 234, 0.08))',
                                            color: '#2563EB',
                                            border: '1px solid rgba(59, 130, 246, 0.2)',
                                            borderRadius: 2,
                                            flexShrink: 0,
                                            '& .MuiChip-label': {
                                                px: 1,
                                                fontFamily: '"Inter", sans-serif',
                                                letterSpacing: '0.02em'
                                            },
                                            '& .MuiChip-icon': {
                                                color: '#2563EB',
                                                ml: 0.5
                                            }
                                        }}
                                    />
                                )} */}
                            </>
                        ) : (
                            <Typography
                                variant="caption"
                                sx={{
                                    color: '#94A3B8',
                                    fontStyle: 'italic',
                                    fontSize: '0.8rem',
                                    fontFamily: '"Inter", sans-serif',
                                }}
                            >
                                Click to choose a child
                            </Typography>
                        )}
                    </Box>
                </Box>
            )}
        </Box>
    );

    // Enhanced tooltip for collapsed state
    if (collapsed) {
        return (
            <Tooltip
                title={
                    selectedUser
                        ? `${selectedUser.fullname} • Reg #${selectedUser.registrationNo}${selectedUser.class_s ? ` • Class ${selectedUser.class_s}` : ''}`
                        : 'Click to select a child'
                }
                placement="right"
                arrow
                componentsProps={{
                    tooltip: {
                        sx: {
                            bgcolor: 'rgba(15, 23, 42, 0.95)',
                            backdropFilter: 'blur(12px)',
                            fontSize: '0.8rem',
                            fontWeight: 500,
                            maxWidth: 280,
                            fontFamily: '"Inter", sans-serif',
                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                        }
                    },
                    arrow: {
                        sx: {
                            color: 'rgba(15, 23, 42, 0.95)',
                        }
                    }
                }}
            >
                <Box>{TileContent}</Box>
            </Tooltip>
        );
    }

    return TileContent;
};

export default ChildProfileTile;
