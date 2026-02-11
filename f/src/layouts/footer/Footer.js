import {
    Typography,
    Box,
    Container,
    useMediaQuery,
    useTheme,
} from '@mui/material';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const languages = [
    { label: 'English', native: 'English' },
    { label: 'Hindi', native: 'हिन्दी' },
    { label: 'Assamese', native: 'অসমীয়া' },
    { label: 'Bengali', native: 'বাংলা' },
    { label: 'Gujarati', native: 'ગુજરાતી' },
    { label: 'Kannada', native: 'ಕನ್ನಡ' },
    { label: 'Malayalam', native: 'മലയാളം' },
    { label: 'Marathi', native: 'मराठी' },
    { label: 'Odia', native: 'ଓଡ଼ିଆ' },
    { label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
    { label: 'Tamil', native: 'தமிழ்' },
    { label: 'Telugu', native: 'తెలుగు' }
];

const Footer = () => {

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

    return (
        <>
            {/* Footer Main Box */}
            <Box sx={{ width: '100%', overflow: 'hidden', p: 0, marginTop: { xs: 10, sm: 20, md: 100 } }}>
                {/* Slanted top edge using SVG */}
                <Box sx={{ width: '100%', position: 'relative', top: 0 }}>
                    <svg
                        width="100%"
                        height="100"
                        viewBox="0 0 1920 100"
                        preserveAspectRatio="none"
                        style={{ display: 'block' }}
                    >
                        {/* Lighter slant (background) */}
                        <polygon
                            points="0,0 1920,80 1920,100 0,100"
                            fill="#39383B"
                        />
                        {/* Darker slant (foreground and larger) – more inclined */}
                        <polygon
                            points="0,80 1920,0 1920,100 0,100"
                            fill="#222225"
                        />
                    </svg>
                </Box>

                {/* Footer Main Content */}
                <Box
                    sx={{
                        background: "#222222",
                        color: 'white',
                        pt: { xs: 5, md: 15 },
                        pb: { xs: 5, md: 15 },
                        px: { xs: 2, sm: 4 },
                    }}
                >
                    <Container maxWidth="xl">
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: '1fr',
                                    sm: '1fr 1fr',
                                    md: '1fr 1fr 1fr',
                                    lg: '1fr 1fr 1fr 1fr'
                                },
                                gap: { xs: 4, md: 6 }
                            }}
                        >
                            {/* Quick Links */}
                            {/* <Box>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        mb: 2,
                                        fontWeight: 'bold',
                                        borderBottom: '2px solid #f06d24',
                                        pb: 1,
                                        display: 'inline-block'
                                    }}
                                >
                                    Quick Links
                                </Typography>
                                <Box component="ul" sx={{ pl: 0, listStyle: 'none' }}>
                                    {['Home', 'About Us', 'Services', 'Resources', 'Contact'].map(item => (
                                        <Box
                                            component="li"
                                            key={item}
                                            sx={{
                                                mb: 1.5,
                                                transition: 'all 0.3s',
                                                '&:hover': {
                                                    pl: 1,
                                                    color: '#f06d24'
                                                }
                                            }}
                                        >
                                            <Typography variant="body2">{item}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            </Box> */}

                            {/* Contact Info */}
                            {/* <Box>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        mb: 2,
                                        fontWeight: 'bold',
                                        borderBottom: '2px solid #c94f95',
                                        pb: 1,
                                        display: 'inline-block'
                                    }}
                                >
                                    Contact Us
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 1 }}>
                                    National Informatics Centre
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 1 }}>
                                    Ministry of Electronics & IT
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 1 }}>
                                    New Delhi, India
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 1 }}>
                                    Email: support@example.gov.in
                                </Typography>
                            </Box> */}

                            {/* Social Media */}
                            {/* <Box>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        mb: 2,
                                        fontWeight: 'bold',
                                        borderBottom: '2px solid #00f260',
                                        pb: 1,
                                        display: 'inline-block'
                                    }}
                                >
                                    Connect With Us
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                    {[
                                        { icon: <TwitterIcon />, label: 'Twitter' },
                                        { icon: <FacebookIcon />, label: 'Facebook' },
                                        { icon: <YouTubeIcon />, label: 'YouTube' },
                                        { icon: <InstagramIcon />, label: 'Instagram' },
                                        { icon: <LinkedInIcon />, label: 'LinkedIn' }
                                    ].map((item, index) => (
                                        <IconButton
                                            key={index}
                                            sx={{
                                                color: 'white',
                                                backgroundColor: 'rgba(255,255,255,0.1)',
                                                borderRadius: '50%',
                                                '&:hover': {
                                                    backgroundColor: 'rgba(255,255,255,0.2)',
                                                }
                                            }}
                                            aria-label={item.label}
                                        >
                                            {item.icon}
                                        </IconButton>
                                    ))}
                                </Box>
                            </Box> */}

                            {/* Newsletter - Only on desktop and larger tablets */}
                            {/* <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        mb: 2,
                                        fontWeight: 'bold',
                                        borderBottom: '2px solid #ff5e62',
                                        pb: 1,
                                        display: 'inline-block'
                                    }}
                                >
                                    Stay Updated
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 2 }}>
                                    Subscribe to our newsletter for the latest updates.
                                </Typography>
                                <Box sx={{ display: 'flex' }}>
                                    <InputBase
                                        placeholder="Your Email"
                                        sx={{
                                            flex: 1,
                                            backgroundColor: 'rgba(255,255,255,0.1)',
                                            borderRadius: '4px 0 0 4px',
                                            color: 'white',
                                            padding: '8px 12px',
                                        }}
                                    />
                                    <Button
                                        variant="contained"
                                        sx={{
                                            backgroundColor: '#f06d24',
                                            borderRadius: '0 4px 4px 0',
                                            '&:hover': {
                                                backgroundColor: '#e55b1d',
                                            }
                                        }}
                                    >
                                        Subscribe
                                    </Button>
                                </Box>
                            </Box> */}
                        </Box>
                    </Container>
                </Box>

                {/* Copyright Bar */}
                <Box
                    sx={{
                        background: 'linear-gradient(to right, #f97316, #ec4899)',
                        py: { xs: 1, sm: 0.5 },
                        textAlign: 'center',
                        width: '100%',
                        marginTop: 'auto',
                    }}
                >
                    <Typography
                        variant="body2"
                        color='white'
                        sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
                    >
                        Copyright © CDAC Bengaluru 2025
                    </Typography>
                </Box>
            </Box>
        </>
    );
};

export default Footer;