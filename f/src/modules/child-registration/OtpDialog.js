import React, { useState, useEffect, useRef } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    DialogContentText,
    Box,
    Typography,
    TextField,
    Button,
    IconButton,
    Avatar,
    LinearProgress,
    CircularProgress,
    Zoom,
    Fade,
} from '@mui/material';
import {
    Close as CloseIcon,
    ArrowBack as ArrowBackIcon,
    ErrorOutline as ErrorOutlineIcon,
    Refresh as RefreshIcon,
    CheckCircle as CheckCircleOutlineIcon,
    Email as EmailIcon,
    Phone as PhoneIcon,
} from '@mui/icons-material';
import { styled } from '@mui/system';
import axios from 'axios';
import { API_URL } from '../../config';

// Styled Components
const StyledDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialog-paper': {
        borderRadius: 16,
        padding: theme.spacing(1),
        maxWidth: 400,
        width: '100%'
    }
}));

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(2),
}));

const OtpInputBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    margin: theme.spacing(2, 0),
}));

const OtpDigitInput = styled(TextField)(({ theme }) => ({
    width: 50,
    textAlign: 'center',
    '& input': {
        textAlign: 'center',
        fontSize: '1.5rem',
        padding: theme.spacing(1),
    },
    '& .MuiOutlinedInput-root': {
        borderRadius: 8,
    },
}));

const TimerBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing(2),
}));

const StyledAvatar = styled(Avatar)(({ theme }) => ({
    width: 50,
    height: 50,
    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
    color: '#fff',
    margin: '0 auto',
    marginBottom: theme.spacing(2),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
}));

const GradientButton = styled(Button)({
    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
    color: '#fff',
    fontWeight: 'bold',
    textTransform: 'none',
    padding: '10px 20px',
    fontSize: '14px',
    borderRadius: 25,
    '&:not(.Mui-disabled):hover': {
        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
        cursor: 'pointer',
    },
    '&.Mui-disabled': {
        background: '#cccccc',
        color: '#666666',
        cursor: 'not-allowed',
        pointerEvents: 'auto',
    },
});

const OTPDialog = ({
    open,
    onClose,
    identifier,
    onSuccess,
    infoMessage = '',
    timingData = null,
}) => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [timeLeft, setTimeLeft] = useState(240);
    const [resendTimeLeft, setResendTimeLeft] = useState(60);
    const [isResending, setIsResending] = useState(false);
    const [verificationStatus, setVerificationStatus] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');

    // ✅ NEW: Track when OTP was generated to calculate remaining time
    const [otpGeneratedTime, setOtpGeneratedTime] = useState(null);
    const [resendAvailableTime, setResendAvailableTime] = useState(null);

    const inputRefs = Array(6).fill(0).map(() => useRef());
    const otpType = identifier?.includes('@') ? 'email' : 'phone';

    // ✅ IMPROVED: Update timers and track generation time when dialog opens
    useEffect(() => {
        if (open) {
            console.log('🔵 Dialog opened with timingData:', timingData);

            if (timingData) {
                const now = Date.now();

                // Set generation times
                setOtpGeneratedTime(now);
                setResendAvailableTime(now + (timingData.resendSeconds * 1000));

                // Set initial timers
                setTimeLeft(timingData.expirySeconds || 240);
                setResendTimeLeft(timingData.resendSeconds || 60);
            } else {
                // Reset to defaults if no timing data
                setTimeLeft(240);
                setResendTimeLeft(60);
                setOtpGeneratedTime(null);
                setResendAvailableTime(null);
            }

            // Reset OTP input and states
            setOtp(['', '', '', '', '', '']);
            setVerificationStatus(null);
            setErrorMessage(infoMessage || '');
        }
    }, [open, timingData, infoMessage]);

    // Timer countdown for OTP expiry
    useEffect(() => {
        if (open && timeLeft > 0) {
            const timer = setTimeout(() => {
                setTimeLeft(prevTime => prevTime - 1);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [timeLeft, open]);

    // Timer countdown for resend
    useEffect(() => {
        if (open && resendTimeLeft > 0) {
            const timer = setTimeout(() => {
                setResendTimeLeft(prevTime => prevTime - 1);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [resendTimeLeft, open]);

    const handleOtpChange = (index, value) => {
        if (value.length > 1) {
            value = value.slice(-1);
        }

        if (/^[0-9]*$/.test(value)) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);

            if (value && index < 5) {
                inputRefs[index + 1].current?.focus();
            }
        }
    };

    const handleKeyDown = (index, e) => {
        if ((e.key === 'Backspace' || e.key === 'Delete') && !otp[index] && index > 0) {
            inputRefs[index - 1].current?.focus();
        }

        if (e.key === 'ArrowLeft' && index > 0) {
            inputRefs[index - 1].current?.focus();
        }

        if (e.key === 'ArrowRight' && index < 5) {
            inputRefs[index + 1].current?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').trim();

        if (/^\d{6}$/.test(pastedData)) {
            const newOtp = pastedData.split('');
            setOtp(newOtp);
            inputRefs[5].current?.focus();
        }
    };

    const handleResendOtp = async () => {
        setIsResending(true);
        setErrorMessage('');

        try {
            let response;

            if (otpType === 'email') {
                response = await axios.post(`${API_URL}/api/otp/generate`, {
                    email: identifier
                });
            } else {
                response = await axios.post(`${API_URL}/sendmobileotp`, {
                    phoneNumber: identifier
                });
            }

            // ✅ Handle new response structure and update timers
            if (response.data && response.data.data) {
                const { expirySeconds, resendSeconds } = response.data.data;

                const now = Date.now();
                setOtpGeneratedTime(now);
                setResendAvailableTime(now + (resendSeconds * 1000));

                setTimeLeft(expirySeconds);
                setResendTimeLeft(resendSeconds);
                setErrorMessage('');

                console.log('✅ OTP resent, new timers set:', { expirySeconds, resendSeconds });
            }
        } catch (error) {
            const errorData = error?.response?.data;

            if (errorData && errorData.alreadySent) {
                // ✅ Update timers from error response
                const now = Date.now();
                const expirySeconds = errorData.expirySeconds || 240;
                const resendSeconds = errorData.resendSeconds || 60;

                setOtpGeneratedTime(now);
                setResendAvailableTime(now + (resendSeconds * 1000));

                setTimeLeft(expirySeconds);
                setResendTimeLeft(resendSeconds);
                setErrorMessage(errorData.message || 'Please use the existing OTP');

                console.log('⚠️ OTP already sent, timers updated:', { expirySeconds, resendSeconds });
            } else {
                setErrorMessage(errorData || 'Failed to resend OTP. Please try again.');
            }
        } finally {
            setIsResending(false);
        }
    };

    const handleVerify = async () => {
        const enteredOtp = otp.join('');

        if (enteredOtp.length !== 6) {
            setErrorMessage('Please enter a complete 6-digit OTP');
            return;
        }

        setVerificationStatus('verifying');
        setErrorMessage('');

        try {
            await onSuccess(enteredOtp);
            setVerificationStatus('success');
            setTimeout(() => {
                onClose();
            }, 1000);
        } catch (error) {
            setVerificationStatus('error');
            const errorMsg = error?.response?.data || error?.message || 'Invalid OTP';
            setErrorMessage(errorMsg);
        }
    };

    const renderTimerOrResend = () => {
        if (resendTimeLeft > 0) {
            return (
                <TimerBox>
                    <Typography variant="body2" color="text.secondary">
                        Resend OTP in {resendTimeLeft}s
                    </Typography>
                    <LinearProgress
                        variant="determinate"
                        value={(resendTimeLeft / (timingData?.resendSeconds || 60)) * 100}
                        sx={{ width: '100%', mt: 1, height: 4, borderRadius: 2 }}
                    />
                </TimerBox>
            );
        }

        return (
            <Box sx={{ textAlign: 'center', mt: 2 }}>
                <Button
                    startIcon={isResending ? <CircularProgress size={16} /> : <RefreshIcon />}
                    onClick={handleResendOtp}
                    disabled={isResending}
                    color="primary"
                >
                    Resend OTP
                </Button>
            </Box>
        );
    };

    const renderExpiryTimer = () => {
        if (timeLeft > 0) {
            return (
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                    OTP expires in: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                </Typography>
            );
        } else {
            return (
                <Typography variant="caption" color="error" sx={{ display: 'block', mt: 1 }}>
                    OTP expired. Please request a new one.
                </Typography>
            );
        }
    };

    return (
        <StyledDialog
            open={open}
            onClose={() => verificationStatus !== 'verifying' && onClose()}
            TransitionComponent={Zoom}
            TransitionProps={{ timeout: 250 }}
        >
            <StyledDialogTitle>
                <IconButton
                    edge="start"
                    color="inherit"
                    onClick={onClose}
                    disabled={verificationStatus === 'verifying'}
                    aria-label="close"
                    size="small"
                >
                    <ArrowBackIcon />
                </IconButton>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1, textAlign: 'center' }}>
                    {otpType === 'email' ? 'Email Verification' : 'Phone Verification'}
                </Typography>
                <IconButton
                    edge="end"
                    color="inherit"
                    onClick={onClose}
                    disabled={verificationStatus === 'verifying'}
                    aria-label="close"
                    size="small"
                >
                    <CloseIcon />
                </IconButton>
            </StyledDialogTitle>

            <DialogContent sx={{ px: 3, pb: 3, pt: 0 }}>
                <Fade in={true}>
                    <Box sx={{ textAlign: 'center', mb: 3 }}>
                        <StyledAvatar>
                            {otpType === 'email' ? <EmailIcon fontSize="large" /> : <PhoneIcon fontSize="large" />}
                        </StyledAvatar>

                        <DialogContentText sx={{ mb: 2 }}>
                            Enter the 6-digit code sent to
                            <br />
                            <Typography component="span" fontWeight="bold" color="primary">
                                {identifier}
                            </Typography>
                        </DialogContentText>

                        <OtpInputBox onPaste={handlePaste}>
                            {otp.map((digit, index) => (
                                <OtpDigitInput
                                    key={index}
                                    inputRef={inputRefs[index]}
                                    value={digit}
                                    onChange={(e) => handleOtpChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    variant="outlined"
                                    size="small"
                                    autoComplete="off"
                                    inputProps={{
                                        maxLength: 1,
                                        inputMode: 'numeric',
                                        autoFocus: index === 0,
                                    }}
                                />
                            ))}
                        </OtpInputBox>

                        {errorMessage && (
                            <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                                <ErrorOutlineIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                                {errorMessage}
                            </Typography>
                        )}

                        {renderExpiryTimer()}
                        {renderTimerOrResend()}
                    </Box>
                </Fade>
            </DialogContent>

            <DialogActions sx={{ justifyContent: 'center', pb: 3, px: 3 }}>
                <GradientButton
                    onClick={handleVerify}
                    fullWidth
                    disabled={
                        otp.join('').length !== 6 ||
                        verificationStatus === 'verifying' ||
                        verificationStatus === 'success' ||
                        timeLeft <= 0
                    }
                    startIcon={
                        verificationStatus === 'verifying' ? <CircularProgress size={20} /> :
                            verificationStatus === 'success' ? <CheckCircleOutlineIcon /> :
                                null
                    }
                >
                    {verificationStatus === 'verifying' ? 'Verifying...' :
                        verificationStatus === 'success' ? 'Verified!' : 'Verify'}
                </GradientButton>
            </DialogActions>
        </StyledDialog>
    );
};

