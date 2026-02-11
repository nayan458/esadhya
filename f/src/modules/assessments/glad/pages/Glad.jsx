import React, { useState, useEffect } from 'react'
import SocioDemographicDataForm from './SocioDemographicDataForm'
import { StackHeader } from './StackHeader'
import { WorksheetAssesment } from './WorksheetAssesment'
import { Card, CardContent, Box, Container, Grid, Typography, Autocomplete, TextField } from '@mui/material';
import { API_URL } from '../../Constants/api_url';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import axios from 'axios';
import axiosInstance from '../../../../services/axiosInterceptor';

const theme = createTheme({
    palette: {
        primary: {
            main: '#AC8968',
        },
    },
});

export const Glad = () => {

    const [children, setChildren] = useState([]);
    
    const [selectedChild, setSelectedChild] = useState(null);

    const fetchChildDetails = async () => {
        try {
            // const response = await axios.get(`${API_URL}/api/children`);
            const response = await axiosInstance.get(`/api/children`);
            if (response.data.status === "OK") {
                setChildren(response.data.data);
            } else {
                console.error("Error fetching children:", response.data.message);
            }
        } catch (error) {
            console.error("API Error:", error);
        }
    };

    useEffect(() => {
        fetchChildDetails();
    }, []);

    const handleChildChange = (event, newValue) => {
        setSelectedChild(newValue);
        if (newValue) {
            console.log("Selected Child ID:", newValue.id);
        }
    };

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Container maxWidth="xl">
                {!selectedChild ? (
                    <Box
                        mt={25}
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            flexDirection: 'column',
                            textAlign: 'center',
                        }}
                    >
                        <Grid container justifyContent="center" spacing={2}>
                            <Grid item xs={12}>
                                <Typography
                                    variant="h4"
                                    sx={{
                                        fontWeight: 'bold',
                                        color: theme.palette.primary.main,
                                    }}
                                >
                                    Select Child
                                </Typography>
                                <Typography
                                    variant="subtitle1"
                                    sx={{
                                        color: 'text.secondary',
                                        mt: 1,
                                    }}
                                >
                                    Choose a child from the options below.
                                </Typography>
                            </Grid>

                            <Grid item xs={10} sm={8} md={4} lg={4}>
                                <Autocomplete
                                    options={children}
                                    getOptionLabel={(option) => option.fullname}
                                    value={selectedChild}
                                    onChange={handleChildChange}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label="Select Child"
                                            variant="outlined"
                                            fullWidth
                                        />
                                    )}
                                    sx={{
                                        mt: 2,
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '12px',
                                        },
                                        '& .MuiInputLabel-root': {
                                            fontWeight: '500',
                                        },
                                    }}
                                />
                            </Grid>
                        </Grid>
                    </Box>
                ) : (
                    <StackHeader childId={selectedChild.id} />
                )}
            </Container>

            {/* <Box>
                <StackHeader />
            </Box > */}

        </ThemeProvider>
    );
};
