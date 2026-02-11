import { Dialog, DialogTitle, Box, TextField, Avatar } from "@mui/material";
import { styled } from '@mui/system';

export const StyledDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialog-paper': {
        borderRadius: 16,
        padding: theme.spacing(1),
        maxWidth: 400,
        width: '100%'
    }
}));

export const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(2),
}));

export const OtpInputBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    margin: theme.spacing(2, 0),
}));

export const OtpDigitInput = styled(TextField)(({ theme }) => ({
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

export const TimerBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing(2),
}));

export const StyledAvatar = styled(Avatar)(({ theme }) => ({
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

export const VisuallyHiddenInput = (props) => (
    <input
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        {...props}
    />
);
