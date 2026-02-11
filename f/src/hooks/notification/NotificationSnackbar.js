import React from 'react';
import { Snackbar, Alert, Slide } from '@mui/material';

const SlideTransition = (props) => {
    return <Slide {...props} direction="up" />;
};

const NotificationSnackbar = ({ open, message, severity, onClose }) => {
    return (
        <Snackbar
            open={open}
            autoHideDuration={4000}
            onClose={onClose}
            TransitionComponent={SlideTransition}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
            <Alert
                onClose={onClose}
                severity={severity}
                variant="filled"
                sx={{
                    width: '100%',
                    minWidth: '300px',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
                    borderRadius: '8px',
                    fontWeight: 500,
                }}
                elevation={6}
            >
                {message}
            </Alert>
        </Snackbar>
    );
};

export default NotificationSnackbar;
