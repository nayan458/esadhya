import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme, ThemeProvider, createTheme } from '@mui/material/styles';
import { Grid, Container, Paper } from '@mui/material';
import SocioDemographicDataForm from './SocioDemographicDataForm';
import { WorksheetAssesment } from './WorksheetAssesment';
import Observation from './Observation';
import WorksheetParent from './WorksheetParent';

const themeColor = createTheme({
    palette: {
        primary: {
            main: '#AC8968',
        },
    },
});

const ComponentA = () => <div></div>;
const ComponentB = () => <div></div>;
const ComponentC = () => <div></div>;
const ComponentD = () => <div></div>;
const ComponentE = () => <div></div>;
const ComponentF = () => <div></div>;

const StackHeader = ({ childId }) => {

    const [selectedTab, setSelectedTab] = useState(0);
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));

    const handleTabChange = (event, newValue) => {
        setSelectedTab(newValue);
    };

    const tabs = [
        { label: 'Socio Demographic Data', component: <SocioDemographicDataForm childId={childId} /> },
        { label: 'Worksheet Assessment', component: <WorksheetParent childId={childId} /> },
        { label: 'Report', component: <ComponentE /> },
    ];

    return (
        <ThemeProvider theme={themeColor}>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: {
                        xs: 'calc(100vh - 32px)',
                        sm: 'calc(100vh - 48px)',
                        md: 'calc(100vh - 64px)'
                    },
                    p: 2,
                    background: 'linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)'
                }}
            >
                <Paper
                    elevation={0}
                    sx={{
                        width: '100%',
                        minHeight: {
                            xs: '500px',
                            sm: '600px',
                            md: '850px'
                        },
                        maxHeight: {
                            xs: '500px',
                            sm: '600px',
                            md: '850px'
                        },
                        borderRadius: '30px',
                        overflow: 'hidden',
                        background: 'rgba(255, 255, 255, 0.15)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
                    }}
                >
                    <Grid container justifyContent="center" alignItems="center">
                        <Grid size={{ xs: 12 }}>
                            <Container maxWidth="xxl">
                                <Box mt={2}>
                                    <Tabs
                                        value={selectedTab}
                                        onChange={handleTabChange}
                                        variant={isSmallScreen ? 'scrollable' : 'fullWidth'}
                                        scrollButtons={isSmallScreen ? 'auto' : false}
                                        centered={!isSmallScreen}
                                        allowScrollButtonsMobile
                                    >
                                        {tabs.map((tab, index) => (
                                            <Tab
                                                key={index}
                                                label={tab.label}
                                                sx={{
                                                    fontSize: '1rem',
                                                    fontWeight: 'bold',
                                                }}
                                            />
                                        ))}
                                    </Tabs>
                                    <Box sx={{ mt: 0, p: 0 }}>
                                        {tabs[selectedTab].component}
                                    </Box>
                                </Box>
                            </Container>
                        </Grid>
                    </Grid>
                </Paper>
            </Box>
        </ThemeProvider>
    );
};

export default StackHeader;

