// src/components/ValidatedTextField.jsx
import React from 'react';
import { TextField } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledTextField = styled(TextField)(({ theme, error }) => ({
    '& .MuiOutlinedInput-root': {
        borderRadius: '12px',
        backgroundColor: '#fff',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
            borderColor: error ? theme.palette.error.main : theme.palette.primary.main,
        },
        '&.Mui-focused': {
            borderColor: error ? theme.palette.error.main : theme.palette.primary.main,
            boxShadow: error
                ? `0 0 0 2px ${theme.palette.error.light}40`
                : `0 0 0 2px ${theme.palette.primary.light}40`,
        },
        '&.Mui-error': {
            borderColor: theme.palette.error.main,
            '&:hover fieldset': {
                borderColor: theme.palette.error.main,
            },
        },
    },
    '& .MuiFormHelperText-root': {
        marginLeft: 0,
        marginRight: 0,
        color: error ? theme.palette.error.main : theme.palette.text.secondary,
        fontSize: '0.75rem',
        transition: 'color 0.3s ease-in-out',
    },
}));

const ValidatedTextField = React.forwardRef(({
    value,
    onChange,
    onBlur,
    error = null,
    helperText,
    required = false,
    validationRules = {},
    showError = true,
    ...props
}, ref) => {

    const handleChange = (e) => {
        onChange(e.target.value);
    };

    const handleBlur = (e) => {
        if (onBlur) {
            onBlur(e.target.value);
        }
    };

    return (
        <StyledTextField
            ref={ref}
            value={value || ''}
            onChange={handleChange}
            onBlur={handleBlur}
            error={Boolean(error) && showError}
            helperText={(error && showError) ? error : helperText}
            required={required}
            sx={{
                '& .MuiInputLabel-root': {
                    color: error ? 'error.main' : 'text.secondary',
                },
            }}
            {...props}
        />
    );
});

ValidatedTextField.displayName = 'ValidatedTextField';

export default ValidatedTextField;