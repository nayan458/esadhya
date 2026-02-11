import { Box } from '@mui/material';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Appbar from '../../layouts/appbar/Appbar';
import Footer from '../../layouts/footer/Footer';
import Navbar from '../../layouts/navbar/Navbar';
import Carousel from '../../components/carousel/Carousel';
import Hero from '../../layouts/hero/Hero';
import Features from '../../layouts/features/Features';
import About from '../../layouts/about/About';
import CTA from '../../layouts/cta/CTA';
import ModernCarousel from '../../layouts/moderncarousel/ModernCarousel';

const HomePage = ({ children }) => {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <Appbar />
            <Hero />
            {/* <ModernCarousel /> */}
            <Features />
            <About />
            {/* <Carousel /> */}
            <Box component="main" sx={{ flexGrow: 1 }}>
                {children}
            </Box>
            <Footer />
        </Box>
    );
};

export default HomePage;