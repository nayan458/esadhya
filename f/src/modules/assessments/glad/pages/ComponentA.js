import { Paper, Grid, TextField, Autocomplete, Button, InputAdornment, Typography, Box, GridListTileBar, IconButton, Divider } from '@mui/material';
import React, { useState } from 'react'
import { validateName } from '../utils/Validation';
import { styled } from '@mui/system';

// Styled Gradient Button
const GradientButton = styled(Button)({
    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
    color: '#fff',
    fontWeight: 'bold',
    textTransform: 'none',
    padding: '10px 20px',
    fontSize: '14px',
    borderRadius: 25,
    // Apply hover style only when NOT disabled
    '&:not(.Mui-disabled):hover': {
        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
        cursor: 'pointer',
    },
    // Style for disabled state
    '&.Mui-disabled': {
        background: '#cccccc', // Solid grey background
        color: '#66666',       // Dimmed text color
        cursor: 'not-allowed',  // This shows the "disabled" icon
        pointerEvents: 'auto',
    },
});

const OutlinedButton = styled(Button)(({ theme }) => ({
    position: 'relative',
    fontWeight: 'bold',
    textTransform: 'none',
    padding: '10px 20px',
    fontSize: '14px',
    borderRadius: 25,
    letterSpacing: '0.05rem',
    color: 'transparent',
    zIndex: 1,
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundImage: 'linear-gradient(135deg, #f06d24, #d43a82)',
    transition: 'all 0.3s ease',
    overflow: 'hidden',
    border: 'none',

    // Gradient border using pseudo-element
    '&::before': {
        content: '""',
        position: 'absolute',
        inset: 0,
        padding: '1px', // Border thickness
        borderRadius: 'inherit',
        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
        WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
        zIndex: 0,
    },

    // On hover: filled button with white text
    '&:not(.Mui-disabled):hover': {
        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
        color: '#fff',
        WebkitTextFillColor: 'unset',
        backgroundClip: 'unset',
        WebkitBackgroundClip: 'unset',
        cursor: 'pointer',
    },

    // Disabled
    '&.Mui-disabled': {
        color: '#999',
        WebkitTextFillColor: '#999',
        backgroundClip: 'unset',
        WebkitBackgroundClip: 'unset',
        cursor: 'not-allowed',

        '&::before': {
            background: '#ccc',
        },
    },
}));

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
        <>
            <Box sx={{ paddingX: 0 }} component="form" noValidate autoComplete="off" onSubmit={handleSubmit}>
                <Grid container spacing={0} sx={{ padding: 0 }}>
                    <Grid size={{ xs: 12, md: 12 }} sx={{ ml: 0 }}>
                        <Grid container alignItems="center" justifyContent="center" spacing={2} mt={0}>
                            <Grid size={{ xs: 12 }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        mb: 1,
                                    }}
                                >
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: 13,
                                            textTransform: "uppercase",
                                            letterSpacing: 1,
                                            color: "#64748B", // slate-500
                                            textAlign: "center",
                                        }}
                                    >
                                        Section I
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>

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

                            {/* Buttons */}
                            {/* <Grid container spacing={2} sx={{ mt: 2 }}> */}
                            <Grid size={{ xs: 12, md: 4 }}>
                                <GradientButton type="submit" fullWidth>
                                    Submit
                                </GradientButton>
                            </Grid>
                            <Grid size={{ xs: 12, md: 4 }}>
                                <OutlinedButton onClick={handleReset} fullWidth>
                                    Reset
                                </OutlinedButton>
                            </Grid>
                            <Grid size={{ xs: 12, md: 4 }}>
                                <OutlinedButton onClick={onNext} fullWidth>
                                    Next
                                </OutlinedButton>
                            </Grid>
                            {/* </Grid> */}

                        </Grid>
                    </Grid>
                </Grid>
            </Box>
        </>
    );
};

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
        <>
            <Box sx={{ paddingX: 0 }} component="form" noValidate autoComplete="off" onSubmit={handleSubmit}>
                <Grid container spacing={0} sx={{ padding: 0 }}>
                    <Grid size={{ xs: 12, md: 12 }} sx={{ ml: 0 }}>

                        <Grid container alignItems="center" justifyContent="center" spacing={2} mt={0}>
                            <Grid size={{ xs: 12 }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        mb: 1,
                                    }}
                                >
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: 13,
                                            textTransform: "uppercase",
                                            letterSpacing: 1,
                                            color: "#64748B", // slate-500
                                            textAlign: "center",
                                        }}
                                    >
                                        Section II
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>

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
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexGrow: 1 }}>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: 13,
                                            textTransform: "uppercase",
                                            letterSpacing: 1,
                                            color: "#64748B",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        Laterality
                                    </Typography>
                                    <Divider
                                        sx={{
                                            flexGrow: 1,
                                            borderBottomWidth: 1,
                                            borderColor: "#E2E8F0",
                                            opacity: 1,
                                        }}
                                    />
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
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexGrow: 1 }}>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: 13,
                                            textTransform: "uppercase",
                                            letterSpacing: 1,
                                            color: "#64748B",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        Speech
                                    </Typography>
                                    <Divider
                                        sx={{
                                            flexGrow: 1,
                                            borderBottomWidth: 1,
                                            borderColor: "#E2E8F0",
                                            opacity: 1,
                                        }}
                                    />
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
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexGrow: 1 }}>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: 13,
                                            textTransform: "uppercase",
                                            letterSpacing: 1,
                                            color: "#64748B",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        Balance
                                    </Typography>
                                    <Divider
                                        sx={{
                                            flexGrow: 1,
                                            borderBottomWidth: 1,
                                            borderColor: "#E2E8F0",
                                            opacity: 1,
                                        }}
                                    />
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
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexGrow: 1 }}>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: 13,
                                            textTransform: "uppercase",
                                            letterSpacing: 1,
                                            color: "#64748B",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        Walking on a Line
                                    </Typography>
                                    <Divider
                                        sx={{
                                            flexGrow: 1,
                                            borderBottomWidth: 1,
                                            borderColor: "#E2E8F0",
                                            opacity: 1,
                                        }}
                                    />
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
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexGrow: 1 }}>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: 13,
                                            textTransform: "uppercase",
                                            letterSpacing: 1,
                                            color: "#64748B",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        Coordination
                                    </Typography>
                                    <Divider
                                        sx={{
                                            flexGrow: 1,
                                            borderBottomWidth: 1,
                                            borderColor: "#E2E8F0",
                                            opacity: 1,
                                        }}
                                    />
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

                            <Grid size={{ xs: 12, md: 4 }}>
                                <OutlinedButton
                                    onClick={onPrevious}
                                    fullWidth
                                >
                                    Previous
                                </OutlinedButton>
                            </Grid>

                            <Grid size={{ xs: 12, md: 4 }}>
                                <OutlinedButton
                                    onClick={handleReset}
                                    fullWidth
                                >
                                    Reset
                                </OutlinedButton>
                            </Grid>

                            <Grid size={{ xs: 12, md: 4 }}>
                                <GradientButton
                                    type="submit"
                                    onClick={handleSubmit}
                                    fullWidth
                                >
                                    Submit
                                </GradientButton>
                            </Grid>
                        </Grid>

                    </Grid>
                </Grid>
            </Box>
        </>
    );
};

const ComponentA = () => {

    const [currentSection, setCurrentSection] = useState(1);

    const handleNext = () => {
        setCurrentSection((prevSection) => prevSection + 1);
    };

    const handlePrevious = () => {
        setCurrentSection((prevSection) => prevSection - 1);
    };

    return (
        <>
            {currentSection === 1 && <SocioDemographicDataSectionI onNext={handleNext} />}
            {currentSection === 2 && <SocioDemographicDataSectionII onPrevious={handlePrevious} />}
        </>
    );
}

export default ComponentA