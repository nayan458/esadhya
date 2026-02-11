import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Grid from '@mui/material/Grid';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { API_URL } from '../../../../config';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { WorksheetAssesment } from './WorksheetAssesment';
import { Box, Container, CssBaseline } from '@mui/material';

const theme = createTheme({
    palette: {
        primary: {
            main: '#AC8968',
        },
    },
});

const WorksheetSubjectAndClassSelection = ({
    subjects,
    selectedSubject,
    handleSubjectChange,
    classOptions,
    selectedClass,
    handleClassChange,
}) => {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Container maxWidth="lg">
                <Box
                    mt={15}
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
                                Select Subject and Class
                            </Typography>
                            <Typography
                                variant="subtitle1"
                                sx={{
                                    color: 'text.secondary',
                                    mt: 1,
                                }}
                            >
                                Choose a subject and class from the available options below
                            </Typography>
                        </Grid>

                        <Grid item xs={10} sm={8} md={4} lg={4}>
                            <Autocomplete
                                options={classOptions}
                                value={selectedClass}
                                onChange={handleClassChange}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Select Class"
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

                        <Grid item xs={10} sm={8} md={4} lg={4}>
                            <Autocomplete
                                options={subjects}
                                value={selectedSubject}
                                onChange={handleSubjectChange}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Select Subject"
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
            </Container>
        </ThemeProvider>
    );
};

const WorksheetParent = ({ childId }) => {

    const [subjects, setSubjects] = useState([]);
    const [selectedSubject, setSelectedSubject] = useState();
    const [selectedClass, setSelectedClass] = useState(null);
    const classOptions = ["I", "II", "III", "IV"];
    const [observationData, setObservationData] = useState([]);

    const fetchSubjects = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/subjects/all`);
            if (response.status === 200 && response.data.data) {
                const subjectOptions = response.data.data.map(subject => ({
                    label: subject.subjectName,
                    id: subject.id,
                }));
                setSubjects(subjectOptions);
            }
        } catch (error) {
            console.error('Error fetching subjects:', error);
        }
    };

    const handleSubjectChange = async (event, newValue) => {
        setSelectedSubject(newValue);
        if (newValue) {
            try {
                const data = JSON.stringify({ language: newValue.label });
                const response = await axios.post(`${API_URL}/api/assessdetails/subsections`, data, {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                setObservationData(response.data.data);
                console.log('API Response:', response.data);
            } catch (error) {
                console.error('Error fetching observation data:', error);
            }
        } else {
            setObservationData([]);
        }
    };

    useEffect(() => {
        fetchSubjects();
    }, []);

    const handleClassChange = (event, newValue) => {
        setSelectedClass(newValue);
        if (newValue == null) {
            setSelectedSubject()
        }
    };

    return (
        <div>
            {selectedSubject && selectedClass ? (
                <WorksheetAssesment
                    childId={childId}
                    subjects={subjects}
                    selectedSubject={selectedSubject}
                    setSelectedSubject={setSelectedSubject}
                    selectedClass={selectedClass}
                    setSelectedClass={setSelectedClass}
                    classOptions={classOptions}
                    handleSubjectChange={handleSubjectChange}
                    handleClassChange={handleClassChange}
                    observationData={observationData}
                />
            ) : (
                <WorksheetSubjectAndClassSelection
                    subjects={subjects}
                    selectedSubject={selectedSubject}
                    handleSubjectChange={handleSubjectChange}
                    classOptions={classOptions}
                    selectedClasss={selectedClass}
                    handleClassChange={handleClassChange}
                />
            )}
        </div>
    );
};

export default WorksheetParent;
