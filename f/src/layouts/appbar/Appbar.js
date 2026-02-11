import React, { useState, useEffect } from 'react';
import {
    AppBar,
    Box,
    Menu,
    IconButton,
    Divider,
    Button,
    Container,
    Drawer,
    List,
    ListItem,
    ListItemText,
    useMediaQuery,
    useTheme,
} from '@mui/material';
import {
    ExpandMore,
    Search,
    Menu as MenuIcon,
    Close as CloseIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SchoolIcon from '@mui/icons-material/School';
import Emblem from '../../assets/images/landing-page/emblem.png';
import {
    LogoBar,
    GradientText,
    MenuText,
    StyledIconButton,
    StyledAvatar,
    GradientHoverButton,
} from '../../styles/StyledComponents';

const Appbar = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const navigate = useNavigate();

    const [anchorEl, setAnchorEl] = useState(null);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const open = Boolean(anchorEl);

    const menuItems = ['Our Team', 'Careers', 'Contact Us', 'Help Desk/Feedback', 'Terms & Conditions'];

    const handleAvatarClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const toggleDrawer = () => {
        setDrawerOpen(!drawerOpen);
    };

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    return (
        <AppBar
            position="sticky"
            elevation={10}
            sx={{
                background: '#fff',
                borderBottom: '1px solid #eee',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
            }}
        >
            <Container maxWidth="xl">
                <LogoBar>
                    <Box display="flex" alignItems="center">
                        <img
                            src={Emblem}
                            alt="India Emblem"
                            height={isMobile ? 35 : 45}
                            style={{ display: 'block' }}
                        />
                        <Divider
                            orientation="vertical"
                            flexItem
                            sx={{
                                mx: 1,
                                borderColor: '#eee',
                                borderRightWidth: 3,
                            }}
                        />
                        <GradientText sx={{ ml: 0.5 }}>e-Saadhya</GradientText>
                    </Box>

                    <Box
                        display="flex"
                        alignItems="center"
                        sx={{ display: { xs: 'none', md: 'flex' } }}
                    >
                        {menuItems.map((item) => (
                            <MenuText key={item}>
                                {item} <ExpandMore fontSize="small" sx={{ ml: 0.5 }} />
                            </MenuText>
                        ))}
                        <StyledIconButton>
                            <Search />
                        </StyledIconButton>
                        <StyledAvatar onClick={handleAvatarClick} />
                    </Box>

                    <Box
                        display="flex"
                        alignItems="center"
                        sx={{ display: { xs: 'flex', md: 'none' } }}
                    >
                        <StyledIconButton>
                            <Search />
                        </StyledIconButton>
                        <StyledAvatar onClick={handleAvatarClick} sx={{ mx: 1 }} />
                        <StyledIconButton onClick={toggleDrawer}>
                            <MenuIcon />
                        </StyledIconButton>
                    </Box>

                    <Menu
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                        PaperProps={{
                            elevation: 4,
                            sx: {
                                px: 2.5,
                                py: 1.5,
                                borderRadius: 3,
                                backgroundColor: "#faebed",
                                backdropFilter: 'blur(20px)',
                                boxShadow: '0 4px 30px rgba(0,0,0,0.15)',
                                width: { xs: '220px', sm: '240px' }
                            },
                        }}
                        anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'right',
                        }}
                        transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                        }}
                    >
                        <Box
                            sx={{
                                display: "flex",
                                gap: 1.5,
                                justifyContent: "center",
                                alignItems: "stretch",
                                flexDirection: "column",
                                width: "100%"
                            }}
                        >
                            <Button
                                fullWidth
                                size="small"
                                variant="contained"
                                onClick={() => {
                                    handleClose();
                                    navigate('/login');
                                }}
                                startIcon={<LoginIcon />}
                                sx={{
                                    textTransform: 'none',
                                    fontWeight: 'bold',
                                    borderRadius: 25,
                                    padding: '8px 24px',
                                    fontSize: '14px',
                                    justifyContent: 'flex-start',
                                    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                    color: '#fff',
                                    boxShadow: '0px 3px 10px rgba(0, 0, 0, 0.1)',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
                                        boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.2)',
                                    }
                                }}
                            >
                                Login
                            </Button>

                            <GradientHoverButton
                                fullWidth
                                size="small"
                                variant="outlined"
                                onClick={() => {
                                    handleClose();
                                    navigate('/register');
                                }}
                                startIcon={<PersonAddIcon />}
                            >
                                Register User
                            </GradientHoverButton>

                            <GradientHoverButton
                                fullWidth
                                size="small"
                                variant="outlined"
                                onClick={() => {
                                    handleClose();
                                    navigate('/school-register');
                                }}
                                startIcon={<SchoolIcon />}
                            >
                                School Register
                            </GradientHoverButton>
                        </Box>
                    </Menu>

                    {/* <Menu
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                        PaperProps={{
                            elevation: 4,
                            sx: {
                                px: 2,
                                py: 1.5,
                                borderRadius: 3,
                                backgroundColor: "#faebed",
                                backdropFilter: 'blur(20px)',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                width: { xs: '220px', sm: '240px' }
                            },
                        }}
                        anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'right',
                        }}
                        transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                        }}
                    >
                        <Box
                            display="flex"
                            gap={1.5}
                            justifyContent="center"
                            alignItems="stretch"
                            flexDirection="column"
                            width="100%"
                        >
                            <Button
                                fullWidth
                                size="small"
                                variant="contained"
                                onClick={() => {
                                    handleClose();
                                    navigate('/login');
                                }}
                                startIcon={<LoginIcon />}
                                sx={{
                                    textTransform: 'none',
                                    fontWeight: 'bold',
                                    borderRadius: 5,
                                    px: 3,
                                    py: 1,
                                    fontSize: '14px',
                                    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                    color: '#fff',
                                    boxShadow: '0px 3px 10px rgba(0, 0, 0, 0.1)',
                                    justifyContent: 'flex-start',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
                                    },
                                }}
                            >
                                Login
                            </Button>
                            <Button
                                fullWidth
                                size="small"
                                variant="contained"
                                onClick={() => {
                                    handleClose();
                                    navigate('/register');
                                }}
                                startIcon={<PersonAddIcon />}
                                sx={{
                                    textTransform: 'none',
                                    fontWeight: 'bold',
                                    borderRadius: 5,
                                    px: 3,
                                    py: 1,
                                    fontSize: '14px',
                                    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                    color: '#fff',
                                    boxShadow: '0px 3px 10px rgba(0, 0, 0, 0.1)',
                                    justifyContent: 'flex-start',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
                                    },
                                }}
                            >
                                Register User
                            </Button>
                            <Button
                                fullWidth
                                size="small"
                                variant="contained"
                                onClick={() => {
                                    handleClose();
                                    navigate('/school-register');
                                }}
                                startIcon={<SchoolIcon />}
                                sx={{
                                    textTransform: 'none',
                                    fontWeight: 'bold',
                                    borderRadius: 5,
                                    px: 3,
                                    py: 1,
                                    fontSize: '14px',
                                    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                    color: '#fff',
                                    boxShadow: '0px 3px 10px rgba(0, 0, 0, 0.1)',
                                    justifyContent: 'flex-start',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
                                    },
                                }}
                            >
                                School Register
                            </Button>
                        </Box>
                    </Menu> */}

                    <Drawer
                        anchor="right"
                        open={drawerOpen}
                        onClose={toggleDrawer}
                        PaperProps={{
                            sx: {
                                width: { xs: '80%', sm: '380px' },
                                borderTopLeftRadius: 24,
                                borderBottomLeftRadius: 24,
                                background: 'rgba(255, 255, 255, 0.98)',
                                backdropFilter: 'blur(10px)',
                                boxShadow: '-5px 0 30px rgba(0, 0, 0, 0.08)',
                                padding: '24px 0',
                                height: '100%',
                                overflow: 'auto'
                            }
                        }}
                    >
                        <Box sx={{ padding: '0 24px' }}>
                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                                <IconButton
                                    onClick={toggleDrawer}
                                    sx={{
                                        color: '#555',
                                        '&:hover': {
                                            color: '#111',
                                            backgroundColor: 'rgba(0, 0, 0, 0.04)'
                                        },
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    <CloseIcon fontSize="small" />
                                </IconButton>
                            </Box>

                            <Divider sx={{ mb: 3 }} />

                            <List sx={{ mb: 3 }}>
                                {menuItems.map((item) => (
                                    <ListItem
                                        key={item}
                                        onClick={toggleDrawer}
                                        sx={{
                                            borderRadius: 2,
                                            mb: 1,
                                            transition: 'all 0.2s ease',
                                            '&:hover': {
                                                backgroundColor: 'rgba(0, 0, 0, 0.03)',
                                                transform: 'translateX(4px)'
                                            }
                                        }}
                                    >
                                        <ListItemText
                                            primary={item}
                                            primaryTypographyProps={{
                                                sx: {
                                                    fontWeight: 500,
                                                    fontSize: '16px',
                                                    color: '#333',
                                                    letterSpacing: '-0.01em'
                                                }
                                            }}
                                        />
                                    </ListItem>
                                ))}
                            </List>

                            <Divider sx={{ my: 3 }} />

                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    onClick={() => {
                                        toggleDrawer();
                                        navigate('/login');
                                    }}
                                    startIcon={<LoginIcon />}
                                    sx={{
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        borderRadius: 3,
                                        py: 1.5,
                                        fontSize: '16px',
                                        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                        color: '#fff',
                                        boxShadow: '0 8px 20px rgba(212, 58, 130, 0.25)',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            background: 'linear-gradient(135deg, #e55b1d, #c13576)',
                                            boxShadow: '0 10px 25px rgba(212, 58, 130, 0.35)',
                                            transform: 'translateY(-2px)'
                                        },
                                    }}
                                >
                                    Login
                                </Button>

                                <Button
                                    fullWidth
                                    variant="outlined"
                                    onClick={() => {
                                        toggleDrawer();
                                        navigate('/register');
                                    }}
                                    startIcon={<PersonAddIcon />}
                                    sx={{
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        borderRadius: 3,
                                        py: 1.5,
                                        fontSize: '16px',
                                        borderColor: 'rgb(226, 85, 83, 0.5)',
                                        color: '#e25553',
                                        backgroundColor: 'transparent',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            backgroundColor: 'rgba(212, 58, 130, 0.05)',
                                            borderColor: '#d43a82',
                                            transform: 'translateY(-2px)',
                                            boxShadow: '0 6px 15px rgba(212, 58, 130, 0.1)',
                                        },
                                    }}
                                >
                                    Register
                                </Button>

                                <Button
                                    fullWidth
                                    variant="outlined"
                                    onClick={() => {
                                        toggleDrawer();
                                        navigate('/school-register');
                                    }}
                                    startIcon={<SchoolIcon />}
                                    sx={{
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        borderRadius: 3,
                                        py: 1.5,
                                        fontSize: '16px',
                                        borderColor: 'rgb(226, 85, 83, 0.5)',
                                        color: '#e25553',
                                        backgroundColor: 'transparent',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            backgroundColor: 'rgba(212, 58, 130, 0.05)',
                                            borderColor: '#d43a82',
                                            transform: 'translateY(-2px)',
                                            boxShadow: '0 6px 15px rgba(212, 58, 130, 0.1)',
                                        },
                                    }}
                                >
                                    School Register
                                </Button>
                            </Box>

                        </Box>
                    </Drawer>

                </LogoBar>
            </Container>
        </AppBar>
    );
};

export default Appbar;