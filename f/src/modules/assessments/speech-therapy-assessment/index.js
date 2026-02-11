// src/App.js
import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import SpeechAssessment from './SpeechAssessment';

const theme = createTheme({
    palette: {
        primary: {
            main: '#4f46e5',
            light: '#8b5cf6',
            dark: '#3730a3',
        },
        secondary: {
            main: '#7c3aed',
            light: '#a855f7',
            dark: '#5b21b6',
        },
        background: {
            default: '#f8f9fa',
            paper: '#ffffff',
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h3: {
            fontWeight: 700,
        },
        h4: {
            fontWeight: 600,
        },
        h6: {
            fontWeight: 600,
        },
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    borderRadius: 8,
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                },
            },
        },
    },
});

function SpeechAssessmentParent() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <SpeechAssessment />
        </ThemeProvider>
    );
}

export default SpeechAssessmentParent;
