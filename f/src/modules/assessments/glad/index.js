// // import React, { useState, useEffect } from 'react'
// // import SocioDemographicDataForm from './SocioDemographicDataForm'
// // import { StackHeader } from './StackHeader'
// // import { WorksheetAssesment } from './WorksheetAssesment'
// import { Card, CardContent, Box, Container, Grid, Typography, Autocomplete, TextField, CardHeader, Button } from '@mui/material';
// // import { API_URL } from '../../Constants/api_url';
// import { API_URL } from '../../../config';
// import { createTheme, ThemeProvider } from '@mui/material/styles';
// import { CssBaseline } from '@mui/material';
// import axios from 'axios';
// import StackHeader from './pages/StackHeader';

// import * as React from 'react';
// import { styled } from '@mui/material/styles';
// import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
// import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
// import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
// import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
// import FormatBoldIcon from '@mui/icons-material/FormatBold';
// import FormatItalicIcon from '@mui/icons-material/FormatItalic';
// import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
// import FormatColorFillIcon from '@mui/icons-material/FormatColorFill';
// import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
// import Divider from '@mui/material/Divider';
// import Paper from '@mui/material/Paper';
// import ToggleButton from '@mui/material/ToggleButton';
// import ToggleButtonGroup, {
//     toggleButtonGroupClasses,
// } from '@mui/material/ToggleButtonGroup';
// import useMediaQuery from '@mui/material/useMediaQuery';
// import { useTheme } from '@mui/material/styles';
// import ComponentA from './pages/ComponentA';
// import ComponentB from './pages/ComponentB';

// const GradientToggleButton = styled(ToggleButton)(({ theme }) => ({
//     border: 'none',
//     borderRadius: 20,
//     padding: '10px 18px',
//     fontWeight: 600,
//     fontSize: '0.95rem',
//     textTransform: 'none',
//     letterSpacing: '0.5px',
//     backgroundImage: 'linear-gradient(135deg, #f06d24, #d43a82)',
//     backgroundClip: 'text',
//     WebkitBackgroundClip: 'text',
//     WebkitTextFillColor: 'transparent',
//     color: 'transparent',
//     transition: 'all 0.3s ease-in-out',

//     '&:hover': {
//         WebkitTextFillColor: '#fff',
//         color: '#fff',
//         backgroundImage: 'linear-gradient(135deg, #e55b1d, #c13576)',
//         backgroundClip: 'unset',
//         WebkitBackgroundClip: 'unset',
//         cursor: 'pointer',
//     },

//     '&.Mui-selected': {
//         backgroundImage: 'linear-gradient(135deg, #f06d24, #d43a82)',
//         WebkitTextFillColor: '#fff',
//         color: '#fff',
//         backgroundClip: 'unset',
//         WebkitBackgroundClip: 'unset',
//     },

//     '&.Mui-disabled': {
//         background: '#ccc',
//         color: '#999',
//         WebkitTextFillColor: '#999',
//         backgroundClip: 'unset',
//         WebkitBackgroundClip: 'unset',
//         cursor: 'not-allowed',
//     },
// }));

// const GradientButton = styled(Button)({
//     background: 'linear-gradient(135deg, #f06d24, #d43a82)',
//     color: '#fff',
//     fontWeight: 'bold',
//     textTransform: 'none',
//     padding: '10px 20px',
//     fontSize: '14px',
//     borderRadius: 25,
//     '&:not(.Mui-disabled):hover': {
//         background: 'linear-gradient(135deg, #e55b1d, #c13576)',
//         cursor: 'pointer',
//     },
//     '&.Mui-disabled': {
//         background: '#cccccc',
//         color: '#66666',
//         cursor: 'not-allowed',
//         pointerEvents: 'auto',
//     },
// });

// const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
//     [`& .${toggleButtonGroupClasses.grouped}`]: {
//         margin: theme.spacing(0.5),
//         border: 0,
//         borderRadius: theme.shape.borderRadius,
//         [`&.${toggleButtonGroupClasses.disabled}`]: {
//             border: 0,
//         },
//     },
// }));

// // const ComponentA = () => <div>A</div>;
// // const ComponentB = () => <div>Worksheet Assessment Table</div>;
// const ComponentC = () => <div></div>;
// const ComponentD = () => <div></div>;
// const ComponentE = () => <div></div>;
// const ComponentF = () => <div></div>;

// const Glad = () => {

//     const childId = "12345";
//     const theme = useTheme();
//     const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
//     const [section, setSection] = React.useState('socioDemographicDetails');

//     const handleSectionChange = (event, newValue) => {
//         if (newValue !== null) {
//             setSection(newValue);
//         }
//     };

//     // const sectionComponents = {
//     //     socioDemographicDetails: <SocioDemographicDataForm childId={childId} />,
//     //     worksheetAssessment: <WorksheetParent childId={childId} />,
//     // };

//     const sectionComponents = {
//         socioDemographicDetails: <ComponentA childId={childId} />,
//         worksheetAssessment: <ComponentB childId={childId} />,
//     };

//     return (
//         <Card
//             sx={{
//                 borderRadius: { xs: "12px", sm: "16px" },
//                 boxShadow: {
//                     xs: "0 2px 12px rgba(0, 0, 0, 0.08)",
//                     sm: "0 4px 20px rgba(0, 0, 0, 0.08)"
//                 },
//                 overflow: "hidden",
//                 backgroundColor: "#fff",
//                 maxWidth: "100%",
//                 position: "relative",
//                 mx: { xs: 1, sm: 0 },
//                 my: { xs: 1, sm: 0 },
//             }}
//         >
//             <CardHeader
//                 title={
//                     <Box sx={{
//                         display: "flex",
//                         flexDirection: { xs: "column", sm: "row" },
//                         alignItems: { xs: "flex-start", sm: "center" },
//                         gap: { xs: 0.5, sm: 1 },
//                         width: "100%"
//                     }}>
//                         <Typography
//                             variant="h6"
//                             fontWeight={700}
//                             fontSize={{ xs: "1.1rem", sm: "1.2rem", md: "1.3rem" }}
//                             color="#344767"
//                             letterSpacing="0.3px"
//                             sx={{ lineHeight: 1.2 }}
//                         >
//                             GLAD
//                         </Typography>
//                         <Typography
//                             variant="subtitle1"
//                             fontWeight={500}
//                             fontSize={{ xs: "0.85rem", sm: "1rem" }}
//                             color="#64748b"
//                             letterSpacing="0.1px"
//                             sx={{
//                                 lineHeight: 1.3,
//                                 mt: { xs: 0, sm: 0 }
//                             }}
//                         >
//                             (Grade Level Assessment Device)
//                         </Typography>
//                     </Box>
//                 }
//                 subheader={
//                     <Box sx={{ width: "100%" }}>
//                         {
//                             !isMobile && (
//                                 <Typography
//                                     variant="body2"
//                                     sx={{
//                                         color: "#64748b",
//                                         mt: 0.5,
//                                         mb: 1,
//                                         fontSize: "0.85rem",
//                                         lineHeight: 1.3,
//                                     }}
//                                 >
//                                     Identifies and assesses students struggling in reading, writing, or math.
//                                 </Typography>
//                             )
//                         }

//                         <StyledToggleButtonGroup
//                             value={section}
//                             exclusive
//                             onChange={handleSectionChange}
//                             size="small"
//                             aria-label="section toggle"
//                             orientation={isMobile ? "vertical" : "horizontal"}
//                             sx={{
//                                 backgroundColor: "#f8fafc",
//                                 borderRadius: 1.5,
//                                 width: "100%",
//                                 boxShadow: "inset 0 0 0 1px #e2e8f0",
//                                 display: "flex",
//                                 flexDirection: { xs: "column", sm: "row" },
//                                 "& .MuiToggleButton-root": {
//                                     flex: 1,
//                                     borderRadius: "6px !important",
//                                     border: "none",
//                                     fontWeight: 500,
//                                     color: "#334155",
//                                     fontSize: "0.8rem",
//                                     padding: "6px 10px",
//                                     minHeight: "32px",
//                                     textAlign: "center",
//                                     whiteSpace: "nowrap",
//                                     "&.Mui-selected": {
//                                         backgroundColor: "#e2e8f0",
//                                         fontWeight: 600,
//                                         color: "#1e293b",
//                                         boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
//                                     },
//                                     "&:hover": {
//                                         backgroundColor: "#f1f5f9",
//                                     },
//                                     [theme => theme.breakpoints.down('sm')]: {
//                                         margin: "2px 4px",
//                                         width: "calc(100% - 8px)",
//                                     },
//                                     [theme => theme.breakpoints.up('sm')]: {
//                                         margin: "2px 3px",
//                                     },
//                                 },
//                             }}
//                         >
//                             <GradientToggleButton value="socioDemographicDetails">
//                                 <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", px: 0.5 }}>
//                                     Socio Demographic Details
//                                 </Box>
//                             </GradientToggleButton>

//                             <GradientToggleButton value="worksheetAssessment">
//                                 <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", px: 0.5 }}>
//                                     Worksheet Assessment
//                                 </Box>
//                             </GradientToggleButton>
//                         </StyledToggleButtonGroup>
//                     </Box>

//                 }
//                 sx={{
//                     padding: { xs: "16px", sm: "20px", md: "24px" },
//                     borderBottom: "1px solid #f1f5f9",
//                     ".MuiCardHeader-action": {
//                         marginTop: 0,
//                         marginRight: 0,
//                         alignSelf: "flex-start",
//                         width: "100%",
//                     },
//                     ".MuiCardHeader-content": {
//                         mb: 0,
//                         flex: "1 1 auto",
//                     },
//                 }}
//             />

//             <CardContent>
//                 {sectionComponents[section]}
//             </CardContent>

//         </Card>
//     );
// };

// export default Glad;



import { Card, CardContent, Box, Container, Grid, Typography, Autocomplete, TextField, CardHeader, Button } from '@mui/material';
import { API_URL } from '../../../config';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import axios from 'axios';
import StackHeader from './pages/StackHeader';
import * as React from 'react';
import { styled } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import ComponentA from './pages/ComponentA';
import ComponentB from './pages/ComponentB';

const Glad = () => {
    const childId = "12345";
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    return (
        <Card
            sx={{
                borderRadius: { xs: "12px", sm: "16px" },
                boxShadow: {
                    xs: "0 2px 12px rgba(0, 0, 0, 0.08)",
                    sm: "0 4px 20px rgba(0, 0, 0, 0.08)"
                },
                overflow: "hidden",
                backgroundColor: "#fff",
                maxWidth: "100%",
                position: "relative",
                mx: { xs: 1, sm: 0 },
                my: { xs: 1, sm: 0 },
            }}
        >
            <CardHeader
                title={
                    <Box sx={{
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        alignItems: { xs: "flex-start", sm: "center" },
                        gap: { xs: 0.5, sm: 1 },
                        width: "100%"
                    }}>
                        <Typography
                            variant="h6"
                            fontWeight={700}
                            fontSize={{ xs: "1.1rem", sm: "1.2rem", md: "1.3rem" }}
                            color="#344767"
                            letterSpacing="0.3px"
                            sx={{ lineHeight: 1.2 }}
                        >
                            GLAD
                        </Typography>
                        <Typography
                            variant="subtitle1"
                            fontWeight={500}
                            fontSize={{ xs: "0.85rem", sm: "1rem" }}
                            color="#64748b"
                            letterSpacing="0.1px"
                            sx={{
                                lineHeight: 1.3,
                                mt: { xs: 0, sm: 0 }
                            }}
                        >
                            (Grade Level Assessment Device)
                        </Typography>
                    </Box>
                }
                subheader={
                    !isMobile && (
                        <Typography
                            variant="body2"
                            sx={{
                                color: "#64748b",
                                mt: 0.5,
                                fontSize: "0.85rem",
                                lineHeight: 1.3,
                            }}
                        >
                            Identifies and assesses students struggling in reading, writing, or math.
                        </Typography>
                    )
                }
                sx={{
                    padding: { xs: "16px", sm: "20px", md: "24px" },
                    borderBottom: "1px solid #f1f5f9",
                    ".MuiCardHeader-action": {
                        marginTop: 0,
                        marginRight: 0,
                        alignSelf: "flex-start",
                        width: "100%",
                    },
                    ".MuiCardHeader-content": {
                        mb: 0,
                        flex: "1 1 auto",
                    },
                }}
            />

            <CardContent>
                {/* ✅ Directly render ComponentB */}
                <ComponentB childId={childId} />
            </CardContent>
        </Card>
    );
};

export default Glad;
