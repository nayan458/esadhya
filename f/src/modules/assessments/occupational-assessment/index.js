// src/App.js
import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import OccupationalAssessment from './OccupationalAssessment';

const theme = createTheme({
    palette: {
        primary: {
            main: '#667eea',
            light: '#8fa4f3',
            dark: '#4f5bd8',
        },
        secondary: {
            main: '#764ba2',
            light: '#9a6bc4',
            dark: '#5a357a',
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

function OccupationalAssessmentParent() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <OccupationalAssessment />
        </ThemeProvider>
    );
}

export default OccupationalAssessmentParent;
