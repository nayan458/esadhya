import { Button } from "@mui/material";
import { styled } from '@mui/system';

export const GradientButton = styled(Button)({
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
