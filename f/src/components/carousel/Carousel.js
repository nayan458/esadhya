import React, { useState, useEffect } from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const Carousel = () => {
  const itemData = [
    {
      img: "https://scholarships.gov.in/public/assets2425/images/banner/Banner4.png",
      title: "Basketball",
      author: "@tjdragotta",
    },
    {
      img: "https://scholarships.gov.in/public/assets2425/images/banner/banner3.png",
      title: "Breakfast",
      author: "@bkristastucchio",
      featured: true,
    },
    // {
    //   img: "https://vibha.org/wp-content/uploads/2010/05/shristi_1.jpg",
    //   title: "Coffee",
    //   author: "@nolanissac",
    // },
  ];

  function srcset(image) {
    return {
      src: `${image}?w=1920&h=1080&fit=crop&auto=format`,
      srcSet: `${image}?w=1920&h=1080&fit=crop&auto=format&dpr=2 2x`,
    };
  }

  const slides = itemData.map((item) => ({
    background: srcset(item.img).src,
  }));

  const stats = [
    { label: "MYGOV SAATHIS", value: "5,54,72,804" },
    { label: "SUBMISSIONS IN TASKS", value: "16.91+ Lakh" },
    { label: "COMMENTS IN DISCUSSIONS", value: "55.67+ Lakh" },
    { label: "VOTES IN POLLS", value: "37.58+ Lakh" },
    { label: "PARTICIPATION IN QUIZ", value: "288.17+ Lakh" },
    { label: "PLEDGES TAKEN", value: "236.56+ Lakh" },
  ];

  const theme = useTheme();
  const [direction, setDirection] = useState("vertical");
  const [aspectRatio, setAspectRatio] = useState("33.33%");
  const [paginationPosition, setPaginationPosition] = useState({
    right: "15px",
    top: "50%",
  });
  const [paginationDirection, setPaginationDirection] = useState("column");
  const [showNavigation, setShowNavigation] = useState(true);

  // Media queries for responsive design
  const isXsScreen = useMediaQuery(theme.breakpoints.down("sm")); // mobile
  const isSmScreen = useMediaQuery(theme.breakpoints.between("sm", "md")); // tablet
  const isMdScreen = useMediaQuery(theme.breakpoints.up("md")); // desktop

  useEffect(() => {
    // Adjust carousel settings based on screen size
    if (isXsScreen) {
      setDirection("horizontal");
      setAspectRatio("75%"); // Taller for mobile
      setPaginationPosition({ bottom: "10px", left: "50%" });
      setPaginationDirection("row");
      setShowNavigation(false);
    } else if (isSmScreen) {
      setDirection("horizontal");
      setAspectRatio("56.25%"); // 16:9 aspect ratio for tablets
      setPaginationPosition({ bottom: "10px", left: "50%" });
      setPaginationDirection("row");
      setShowNavigation(true);
    } else {
      setDirection("vertical"); // Original vertical for desktop
      setAspectRatio("33.33%");
      setPaginationPosition({ right: "15px", top: "50%" });
      setPaginationDirection("column");
      setShowNavigation(true);
    }
  }, [isXsScreen, isSmScreen, isMdScreen]);

  return (
    <Box width="100%">
      <Box
        sx={{
          position: "relative",
          width: "100%",
          paddingTop: aspectRatio,
          overflow: "hidden",
        }}
      >
        <Swiper
          direction={direction}
          pagination={{
            clickable: true,
            renderBullet: (index, className) => {
              return `<span class="${className}" style="
        width: ${isXsScreen ? "10px" : "15px"};
        height: ${isXsScreen ? "10px" : "15px"};
        border-radius: 50%;
        border: 2px solid #fff;
        background: rgba(0,0,0,0.4);
        display: block;
        margin: ${isXsScreen ? "0 3px" : "5px"};
      "></span>`;
            },
          }}
          modules={[Pagination, Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: "100%",
            height: "50%",
          }}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <Box
                sx={{
                  //   mt: -14,
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  overflow: "hidden",
                }}
              >
                <img
                  src={slide.background}
                  alt={`slide-${index}`}
                  style={{
                    width: "100%",
                    height: "80%",
                    objectFit: "fill",
                  }}
                />
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>

        <style>
          {`
          .swiper-pagination {
            ${Object.entries(paginationPosition)
              .map(([key, value]) => `${key}: ${value};`)
              .join("\n")}
            transform: ${
              paginationDirection === "column"
                ? "translateY(-50%)"
                : "translateX(-50%)"
            };
            display: flex;
            flex-direction: ${paginationDirection};
            gap: ${paginationDirection === "column" ? "10px" : "5px"};
          }
          .swiper-pagination-bullet-active {
            background: #f06d24 !important;
            border-color: #f06d24 !important;
          }
        //   .swiper-button-next, .swiper-button-prev {
        //     color: #ffffff;
        //     background-color: rgba(0, 0, 0, 0.3);
        //     width: ${isXsScreen ? "30px" : "40px"};
        //     height: ${isXsScreen ? "30px" : "40px"};
        //     border-radius: 50%;
        //     display: ${showNavigation ? "flex" : "none"};
        //     justify-content: center;
        //     align-items: center;
        //   }
        //   .swiper-button-next:after, .swiper-button-prev:after {
        //     font-size: ${isXsScreen ? "15px" : "20px"};
        //     font-weight: bold;
        //   }
        //   @media (max-width: ${theme.breakpoints.values.sm}px) {
        //     .swiper-button-next, .swiper-button-prev {
        //       display: none;
        //     }
        //   }
          `}
        </style>
      </Box>

      {/* Stats Bar - Now fully responsive */}
      {/* <Box
                sx={{
                    width: '100%',
                    bgcolor: '#f7f7f7',
                    py: { xs: 1, sm: 1.5, md: 2 },
                    px: { xs: 1, sm: 2, md: 6 },
                    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
                }}
            >
                <Grid container spacing={{ xs: 1, sm: 2 }} justifyContent="center" alignItems="center">
                    {stats.map((item, index) => (
                        <Grid item xs={6} sm={4} md={2} key={index} textAlign="center">
                            <Typography
                                variant="subtitle2"
                                sx={{
                                    fontWeight: 600,
                                    fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.875rem' }
                                }}
                            >
                                {item.label}
                            </Typography>
                            <Typography
                                variant="h6"
                                color="primary"
                                sx={{
                                    fontSize: { xs: '0.9rem', sm: '1rem', md: '1.25rem' },
                                    whiteSpace: { xs: 'normal', md: 'nowrap' }
                                }}
                            >
                                {item.value}
                            </Typography>
                        </Grid>
                    ))}
                </Grid>
            </Box> */}
    </Box>
  );
};

export default Carousel;
