import React from 'react';
import { Paper, Grid, TextField, Autocomplete, Button, InputAdornment, Typography, Box, GridListTileBar, IconButton, Divider } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useState } from 'react';
import { validateName } from '../utils/Validation';
import { FormControl, FormLabel, RadioGroup, FormControlLabel, Radio } from '@mui/material';

const theme = createTheme({
    palette: {
        primary: {
            main: '#AC8968',
        },
    },
});

// ***********************************************************************************************************************************************************
//============================================================== SocioDemographicDataSectionI ================================================================
// ***********************************************************************************************************************************************************
const SocioDemographicDataSectionI = ({ onNext }) => {

    const sexOptions = ['Male', 'Female', 'Other'];
    const classOptions = ['Class 1', 'Class 2', 'Class 3'];
    const parentalEducationOptions = ['Primary', 'Secondary', 'Higher Secondary', 'Graduate', 'Post Graduate'];
    const classLevelOptions = ['Level 1', 'Level 2', 'Level 3'];

    const initialFormValues = {
        name: '',
        age: '',
        sex: '',
        address: '',
        class: '',
        familyIncome: '',
        socioEconomicStatus: '',
        fathersEducation: '',
        mothersEducation: '',
        school: '',
        detailsOfOthers: '',
        complaint: '',
        repetitionOfClass: '',
        classLevel: ''
    };

    const [formValues, setFormValues] = useState(initialFormValues);
    const [nameError, setNameError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'name') {
            const validation = validateName(value);
            setNameError(validation.isValid ? "" : validation.message);
        }
        setFormValues((prevValues) => ({
            ...prevValues,
            [name]: value
        }));
    };

    const handleAutocompleteChange = (name, value) => {
        setFormValues((prevValues) => ({
            ...prevValues,
            [name]: value
        }));
    };

    const handleSubmit = () => {
        console.log('Form Values:', formValues);
        handleReset();
    };

    const handleReset = () => {
        setFormValues(initialFormValues);
        setNameError("");
    };

    return (
        <ThemeProvider theme={theme}>
            <div>
                <Grid container spacing={0} sx={{ padding: 0 }}>
                    <Grid
                        mt={15}
                        size={{ xs: 12, md: 4 }}
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "flex-start",
                            // position: { md: 'sticky' },
                            top: { md: 150 },
                            height: { md: 'fit-content' }
                        }}
                    >
                        <img
                            src={`${process.env.PUBLIC_URL}/images/glad/socio_demographic_data.png`}
                            alt="Socio_Demographic_Data_Form"
                            style={{
                                maxWidth: '80%',
                                height: 'auto'
                            }}
                        />
                    </Grid>

                    <Grid size={{ xs: 10, md: 8 }} sx={{ ml: 0 }}>
                        <Grid container alignItems="center" justifyContent="center" spacing={2} mt={0}>
                            <Grid>
                                <img
                                    src={`${process.env.PUBLIC_URL}/images/glad/form_icon.png`}
                                    alt="Icon"
                                    style={{ width: '50px', height: 'auto' }}
                                />
                            </Grid>
                            <Grid>
                                <Typography variant="h4" align="center" sx={{ color: theme.palette.primary.main }}>
                                    <span style={{ letterSpacing: '0.1rem', fontWeight: 'bold' }}>Socio Demographic Data</span>
                                    <span style={{ fontStyle: 'oblique', fontSize: '1.9rem', fontWeight: 'normal' }}> (Section-1)</span>
                                </Typography>
                            </Grid>
                        </Grid>

                        <Paper
                            elevation={10}
                            sx={{
                                padding: 4,
                                borderRadius: 3,
                                maxWidth: 950,
                                margin: 'auto',
                                mt: 1,
                            }}
                        >
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <TextField
                                        size="small"
                                        fullWidth
                                        label="Name"
                                        variant="outlined"
                                        placeholder="Name"
                                        name="name"
                                        value={formValues.name}
                                        onChange={handleChange}
                                        error={!!nameError}
                                        helperText={nameError}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <TextField
                                        size="small"
                                        fullWidth
                                        label="Age"
                                        type="number"
                                        variant="outlined"
                                        placeholder="Age"
                                        name="age"
                                        value={formValues.age}
                                        onChange={handleChange}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Autocomplete
                                        size="small"
                                        options={sexOptions}
                                        value={formValues.sex}
                                        onChange={(e, value) => handleAutocompleteChange("sex", value)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Sex"
                                                variant="outlined"
                                                placeholder="Sex"
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 7 }}>
                                    <TextField
                                        size="small"
                                        fullWidth
                                        label="Address"
                                        multiline
                                        rows={3.5}
                                        variant="outlined"
                                        name="address"
                                        value={formValues.address}
                                        onChange={handleChange}
                                        placeholder="Address"
                                        helperText="( NOTE : Permanent / Local )"
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 5 }} container spacing={2} direction="column">
                                    <Grid>
                                        <Autocomplete
                                            size="small"
                                            options={classOptions}
                                            value={formValues.class}
                                            onChange={(e, value) => handleAutocompleteChange("class", value)}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Class"
                                                    variant="outlined"
                                                    placeholder="Class"
                                                />
                                            )}
                                        />
                                    </Grid>
                                    <Grid>
                                        <TextField
                                            size="small"
                                            fullWidth
                                            label="Family Income (in Rupees)"
                                            type="number"
                                            variant="outlined"
                                            name="familyIncome"
                                            value={formValues.familyIncome}
                                            onChange={handleChange}
                                            InputProps={{
                                                startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                                            }}
                                            placeholder="Family Income (in Rupees)"
                                        />
                                    </Grid>
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }} container spacing={2} direction="column">
                                    <Grid>
                                        <TextField
                                            size="small"
                                            fullWidth
                                            label="Socio-Economic Status"
                                            variant="outlined"
                                            name="socioEconomicStatus"
                                            value={formValues.socioEconomicStatus}
                                            onChange={handleChange}
                                            placeholder="Socio-Economic Status"
                                        />
                                    </Grid>
                                    <Grid>
                                        <Autocomplete
                                            size="small"
                                            options={parentalEducationOptions}
                                            value={formValues.fathersEducation}
                                            onChange={(e, value) => handleAutocompleteChange("fathersEducation", value)}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Father's Education"
                                                    variant="outlined"
                                                    placeholder="Parental Education (Father)"
                                                />
                                            )}
                                        />
                                    </Grid>
                                </Grid>

                                <Grid size={{ xs: 12, md: 8 }}>
                                    <TextField
                                        size="small"
                                        fullWidth
                                        label="School"
                                        multiline
                                        rows={3.5}
                                        variant="outlined"
                                        name="school"
                                        value={formValues.school}
                                        onChange={handleChange}
                                        placeholder="School"
                                        helperText="( NOTE : Whether exposed to schooling? If so, how long? Currently not Attending / Attending? )"
                                    />
                                </Grid>

                                <Grid size={{ xs: 6, md: 6 }}>
                                    <Autocomplete
                                        size="small"
                                        options={parentalEducationOptions}
                                        value={formValues.mothersEducation}
                                        onChange={(e, value) => handleAutocompleteChange("mothersEducation", value)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Mother's Education"
                                                variant="outlined"
                                                placeholder="Parental Education (Mother)"
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 6, md: 6 }}>
                                    <TextField
                                        size="small"
                                        fullWidth
                                        label="Details of Others"
                                        variant="outlined"
                                        name="detailsOfOthers"
                                        value={formValues.detailsOfOthers}
                                        onChange={handleChange}
                                        placeholder="Details of Others"
                                        helperText="( NOTE : If family member having similar problems )"
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 7 }}>
                                    <TextField
                                        size="small"
                                        fullWidth
                                        label="Complaint"
                                        multiline
                                        rows={4.2}
                                        variant="outlined"
                                        name="complaint"
                                        value={formValues.complaint}
                                        onChange={handleChange}
                                        placeholder="Complaint"
                                        helperText="( NOTE : Any complaints noted by Teacher )"
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 5 }} container spacing={1} direction="column">
                                    <Grid>
                                        <TextField
                                            size="small"
                                            fullWidth
                                            label="Any Repetition of Class"
                                            variant="outlined"
                                            name="repetitionOfClass"
                                            value={formValues.repetitionOfClass}
                                            onChange={handleChange}
                                            placeholder="Any Repetition of Class"
                                            helperText="( NOTE : If yes, then enter the details )"
                                        />
                                    </Grid>
                                    <Grid>
                                        <Autocomplete
                                            size="small"
                                            options={classLevelOptions}
                                            value={formValues.classLevel}
                                            onChange={(e, value) => handleAutocompleteChange("classLevel", value)}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Class Level"
                                                    variant="outlined"
                                                    placeholder="Class Level"
                                                    helperText="( NOTE : The class level in which the text is proposed )"
                                                />
                                            )}
                                        />
                                    </Grid>
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }} sx={{ mt: 2 }}>
                                    <Button onClick={handleSubmit} variant="contained" fullWidth sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                                        Submit
                                    </Button>
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }} sx={{ mt: 2 }}>
                                    <Button onClick={handleReset} variant="outlined" fullWidth sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                                        Reset
                                    </Button>
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }} sx={{ mt: 2 }}>
                                    <Button onClick={onNext} variant="outlined" fullWidth sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                                        Next
                                    </Button>
                                </Grid>

                            </Grid>
                        </Paper>
                    </Grid>

                </Grid>
            </div>
        </ThemeProvider >
    );
};

// ***********************************************************************************************************************************************************
//============================================================== SocioDemographicDataSectionII ===============================================================
// ***********************************************************************************************************************************************************
const SocioDemographicDataSectionII = ({ onPrevious }) => {

    const physicalDisabilityOptions = ["Absent", "Present"];
    const visionOptions = ["Normal", "Impaired"];
    const hearingOptions = ["Normal", "Impaired"];
    const handPreferenceOptions = ["Right", "Left"];
    const legPreferenceOptions = ["Right", "Left"];
    const eyePreferenceOptions = ["Right", "Left"];
    const clarityOptions = ["Right", "Left"];
    const intelligibilityOptions = ["Right", "Left"];
    const standingOnOneLegOptions = ["Appropriate", "Not Appropriate"];
    const hoppingOptions = ["Appropriate", "Not able to do", "Clumsy"];
    const forwardOptions = ["Appropriate", "Not able to do", "Clumsy"];
    const backwardOptions = ["Appropriate", "Not able to do", "Clumsy"];
    const sidewayOptions = ["Appropriate", "Not able to do", "Clumsy"];
    const fingerNoseEyesOpenOptions = ["Appropriate", "Not Appropriate", "Not able to do"];
    const fingerNoseEyesCloseOptions = ["Appropriate", "Not Appropriate", "Not able to do"];
    const holdingPencilOptions = ["Appropriate", "Not Appropriate", "Not able to do"];
    const MaintenanceOFStepsOptions = ["Appropriate", "Not Appropriate", "Not able to do"];

    const [formData, setFormData] = useState({
        physicalDisability: "",
        vision: "",
        hearing: "",
        handPreference: "",
        legPreference: "",
        eyePreference: "",
        clarity: "",
        intelligibility: "",
        standingOnOneLeg: "",
        hopping: "",
        forward: "",
        backward: "",
        sideway: "",
        fingerNoseEyesOpen: "",
        fingerNoseEyesClose: "",
        holdingPencil: "",
        maintenanceOfSteps: "",
    });

    const handleChange = (field) => (event, value) => {
        setFormData((prevData) => ({
            ...prevData,
            [field]: value,
        }));
    };

    const handleSubmit = () => {
        console.log("Form Data Submitted:", formData);
    };

    const handleReset = () => {
        setFormData({
            physicalDisability: "",
            vision: "",
            hearing: "",
            handPreference: "",
            legPreference: "",
            eyePreference: "",
            clarity: "",
            intelligibility: "",
            standingOnOneLeg: "",
            hopping: "",
            forward: "",
            backward: "",
            sideway: "",
            fingerNoseEyesOpen: "",
            fingerNoseEyesClose: "",
            holdingPencil: "",
            maintenanceOfSteps: "",
        });
    };

    return (
        <ThemeProvider theme={theme}>
            <div>
                <Grid container spacing={0} sx={{ padding: 0 }}>
                    <Grid
                        mt={15}
                        size={{ xs: 12, md: 4 }}
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "flex-start",
                            top: { md: 150 },
                            height: { md: 'fit-content' }
                        }}
                    >
                        <img
                            src={`${process.env.PUBLIC_URL}/images/glad/socio_demographic_data.png`}
                            alt="Placeholder Image"
                            style={{
                                maxWidth: '80%',
                                height: 'auto'
                            }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 8 }} sx={{ ml: 0 }}>
                        <Grid container alignItems="center" justifyContent="center" spacing={2} mt={0}>
                            <Grid>
                                <img
                                    src={`${process.env.PUBLIC_URL}/images/glad/form_icon.png`}
                                    alt="Icon"
                                    style={{ width: '50px', height: 'auto' }}
                                />
                            </Grid>
                            <Grid>
                                <Typography variant="h4" align="center" sx={{ color: theme.palette.primary.main }}>
                                    <span style={{ letterSpacing: '0.1rem', fontWeight: 'bold' }}>Socio Demographic Data</span>
                                    <span style={{ fontStyle: 'oblique', fontSize: '1.9rem', fontWeight: 'normal' }}> (Section-2)</span>
                                </Typography>
                            </Grid>
                        </Grid>

                        <Paper
                            elevation={10}
                            sx={{
                                padding: 4,
                                borderRadius: 3,
                                maxWidth: 950,
                                margin: 'auto',
                                mt: 1,
                            }}
                        >

                            <Grid container spacing={2}>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Autocomplete
                                        size="small"
                                        options={physicalDisabilityOptions}
                                        value={formData.physicalDisability}
                                        onChange={handleChange("physicalDisability")}
                                        renderInput={(params) => <TextField {...params} label="Physical Disability" variant="outlined" />}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Autocomplete
                                        size="small"
                                        options={visionOptions}
                                        value={formData.vision}
                                        onChange={handleChange("vision")}
                                        renderInput={(params) => <TextField {...params} label="Vision" variant="outlined" />}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Autocomplete
                                        size="small"
                                        options={hearingOptions}
                                        value={formData.hearing}
                                        onChange={handleChange("hearing")}
                                        renderInput={(params) => <TextField {...params} label="Hearing" variant="outlined" />}
                                    />
                                </Grid>


                                <Grid mt={0.5} size={{ xs: 12 }} alignItems="center">
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                        }}
                                    >
                                        <Typography
                                            variant="inherit"
                                            color="textSecondary"
                                            fontStyle="oblique"
                                            fontWeight="bold"
                                            sx={{
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            Laterality
                                        </Typography>
                                        <Divider sx={{ flexGrow: 1, ml: 1, bgcolor: "grey.300" }} />
                                    </Box>
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Autocomplete
                                        size="small"
                                        options={handPreferenceOptions}
                                        value={formData.handPreference}
                                        onChange={handleChange("handPreference")}
                                        renderInput={(params) => <TextField {...params} label="Hand Preference" variant="outlined" />}
                                        sx={{
                                            mt: -1,
                                        }}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Autocomplete
                                        size="small"
                                        options={legPreferenceOptions}
                                        value={formData.legPreference}
                                        onChange={handleChange("legPreference")}
                                        renderInput={(params) => <TextField {...params} label="Leg Preference" variant="outlined" />}
                                        sx={{
                                            mt: -1,
                                        }}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Autocomplete
                                        size="small"
                                        options={eyePreferenceOptions}
                                        value={formData.eyePreference}
                                        onChange={handleChange("eyePreference")}
                                        renderInput={(params) => <TextField {...params} label="Eye Preference" variant="outlined" />}
                                        sx={{
                                            mt: -1,
                                        }}
                                    />
                                </Grid>

                                <Grid mt={0.5} size={{ xs: 12 }} alignItems="center">
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                        }}
                                    >
                                        <Typography
                                            variant="inherit"
                                            color="textSecondary"
                                            fontStyle="oblique"
                                            fontWeight="bold"
                                            sx={{
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            Speech
                                        </Typography>
                                        <Divider sx={{ flexGrow: 1, ml: 1, bgcolor: "grey.300" }} />
                                    </Box>
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Autocomplete
                                        size="small"
                                        options={clarityOptions}
                                        value={formData.clarity}
                                        onChange={handleChange("clarity")}
                                        renderInput={(params) => <TextField {...params} label="Clarity" variant="outlined" />}
                                        sx={{
                                            mt: -1,
                                        }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Autocomplete
                                        size="small"
                                        options={intelligibilityOptions}
                                        value={formData.intelligibility}
                                        onChange={handleChange("intelligibility")}
                                        renderInput={(params) => <TextField {...params} label="Intelligibility" variant="outlined" />}
                                        sx={{
                                            mt: -1,
                                        }}
                                    />
                                </Grid>

                                <Grid mt={0.5} size={{ xs: 12 }} alignItems="center">
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                        }}
                                    >
                                        <Typography
                                            variant="inherit"
                                            color="textSecondary"
                                            fontStyle="oblique"
                                            fontWeight="bold"
                                            sx={{
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            Balance
                                        </Typography>
                                        <Divider sx={{ flexGrow: 1, ml: 1, bgcolor: "grey.300" }} />
                                    </Box>
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Autocomplete
                                        size="small"
                                        options={standingOnOneLegOptions}
                                        value={formData.standingOnOneLeg}
                                        onChange={handleChange("standingOnOneLeg")}
                                        renderInput={(params) => <TextField {...params} label="Standing on One Leg" variant="outlined" />}
                                        sx={{
                                            mt: -1,
                                        }}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Autocomplete
                                        size="small"
                                        options={hoppingOptions}
                                        value={formData.hopping}
                                        onChange={handleChange("hopping")}
                                        renderInput={(params) => <TextField {...params} label="Hopping" variant="outlined" />}
                                        sx={{
                                            mt: -1,
                                        }}
                                    />
                                </Grid>

                                <Grid mt={0.5} size={{ xs: 12 }} alignItems="center">
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                        }}
                                    >
                                        <Typography
                                            variant="inherit"
                                            color="textSecondary"
                                            fontStyle="oblique"
                                            fontWeight="bold"
                                            sx={{
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            Walking on a line
                                        </Typography>
                                        <Divider sx={{ flexGrow: 1, ml: 1, bgcolor: "grey.300" }} />
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Autocomplete
                                        size="small"
                                        options={forwardOptions}
                                        value={formData.forward}
                                        onChange={handleChange("forward")}
                                        renderInput={(params) => (
                                            <TextField {...params} label="Forward" variant="outlined" />
                                        )}
                                        sx={{
                                            mt: -1,
                                        }}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Autocomplete
                                        size="small"
                                        options={backwardOptions}
                                        value={formData.backward}
                                        onChange={handleChange("backward")}
                                        renderInput={(params) => (
                                            <TextField {...params} label="Backward" variant="outlined" />
                                        )}
                                        sx={{
                                            mt: -1,
                                        }}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Autocomplete
                                        size="small"
                                        options={sidewayOptions}
                                        value={formData.sideway}
                                        onChange={handleChange("sideway")}
                                        renderInput={(params) => (
                                            <TextField {...params} label="Sideway" variant="outlined" />
                                        )}
                                        sx={{
                                            mt: -1,
                                        }}
                                    />
                                </Grid>

                                <Grid mt={0.5} size={{ xs: 12 }} alignItems="center">
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                        }}
                                    >
                                        <Typography
                                            variant="inherit"
                                            color="textSecondary"
                                            fontStyle="oblique"
                                            fontWeight="bold"
                                            sx={{
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            Coordination
                                        </Typography>
                                        <Divider sx={{ flexGrow: 1, ml: 1, bgcolor: "grey.300" }} />
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Autocomplete
                                        size="small"
                                        options={fingerNoseEyesOpenOptions}
                                        value={formData.fingerNoseEyesOpen}
                                        onChange={handleChange("fingerNoseEyesOpen")}
                                        renderInput={(params) => (
                                            <TextField {...params} label="Finger Nose (Eyes open)" variant="outlined" />
                                        )}
                                        sx={{
                                            mt: -1,
                                        }}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Autocomplete
                                        size="small"
                                        options={fingerNoseEyesCloseOptions}
                                        value={formData.fingerNoseEyesClose}
                                        onChange={handleChange("fingerNoseEyesClose")}
                                        renderInput={(params) => (
                                            <TextField {...params} label="Finger Nose (Eyes closed)" variant="outlined" />
                                        )}
                                        sx={{
                                            mt: -1,
                                        }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Autocomplete
                                        size="small"
                                        options={holdingPencilOptions}
                                        value={formData.holdingPencil}
                                        onChange={handleChange("holdingPencil")}
                                        renderInput={(params) => (
                                            <TextField {...params} label="Holding Pencil, Spoon, etc." variant="outlined" />
                                        )}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Autocomplete
                                        size="small"
                                        options={MaintenanceOFStepsOptions}
                                        value={formData.maintenanceOfSteps}
                                        onChange={handleChange("maintenanceOfSteps")}
                                        renderInput={(params) => (
                                            <TextField {...params} label="Maintenance of steps for rhythm" variant="outlined" />
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }} sx={{ mt: 2 }}>
                                    <Button onClick={onPrevious} variant="outlined" fullWidth sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                                        Previous
                                    </Button>
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }} sx={{ mt: 2 }}>
                                    <Button onClick={handleReset} variant="outlined" fullWidth sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                                        Reset
                                    </Button>
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }} sx={{ mt: 2 }}>
                                    <Button onClick={handleSubmit} variant="contained" fullWidth sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                                        Submit
                                    </Button>
                                </Grid>

                            </Grid>

                        </Paper>
                    </Grid>

                </Grid>
            </div>
        </ThemeProvider >
    );
};

// ***********************************************************************************************************************************************************
//============================================================== Main ========================================================================================
// ***********************************************************************************************************************************************************
const SocioDemographicDataForm = () => {

    const [currentSection, setCurrentSection] = useState(1);

    const handleNext = () => {
        setCurrentSection((prevSection) => prevSection + 1);
    };

    const handlePrevious = () => {
        setCurrentSection((prevSection) => prevSection - 1);
    };

    return (
        <ThemeProvider theme={theme}>
            {currentSection === 1 && <SocioDemographicDataSectionI onNext={handleNext} />}
            {currentSection === 2 && <SocioDemographicDataSectionII onPrevious={handlePrevious} />}
        </ThemeProvider>
    );
};

export default SocioDemographicDataForm;
