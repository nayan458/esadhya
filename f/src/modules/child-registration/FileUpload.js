import { Box, Button, Avatar, Typography } from "@mui/material";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { VisuallyHiddenInput } from './StyledComponents';

export const FileUpload = ({
    file,
    onFileChange,
    onFileRemove,
    onDrop,
    error,
    label = "Upload File",
    hint = "Max size: 5MB"
}) => (
    <Box
        onDrop={onDrop}
        onDragOver={(e) => e.preventDefault()}
        sx={{
            border: '2px dashed',
            borderColor: error ? 'error.main' : 'grey.400',
            borderRadius: 4,
            p: 2,
            textAlign: 'center',
            backgroundColor: '#fafafa',
            cursor: 'pointer',
            transition: '0.3s',
            '&:hover': {
                backgroundColor: '#f0f0f0',
            },
        }}
    >
        {file ? (
            <>
                <Avatar
                    alt="Uploaded File"
                    src={URL.createObjectURL(file)}
                    sx={{ width: 100, height: 100, mx: 'auto', mb: 1 }}
                    variant="rounded"
                />
                <Typography variant="body2" fontWeight={500}>
                    {file.name}
                </Typography>
                <Button
                    variant="text"
                    color="error"
                    size="small"
                    onClick={onFileRemove}
                    sx={{ mt: 1, mb: 2, textTransform: 'none' }}
                >
                    Remove
                </Button>
            </>
        ) : (
            <>
                <CloudUploadIcon fontSize="large" color="action" />
                <Typography variant="body1" mt={1}>
                    Drag and drop {label.toLowerCase()}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    or
                </Typography>
            </>
        )}

        <Button
            component="label"
            variant="outlined"
            fullWidth
            startIcon={<CloudUploadIcon />}
            sx={{
                borderRadius: '25px',
                mt: 2,
                textTransform: 'none',
                borderColor: error ? 'red' : undefined,
                color: error ? 'red' : undefined,
            }}
        >
            {file ? `Change ${label}` : label}
            <VisuallyHiddenInput onChange={onFileChange} />
        </Button>

        {error ? (
            <Typography variant="caption" color="error" mt={1}>
                {error}
            </Typography>
        ) : (
            <Typography variant="caption" color="text.secondary" mt={1}>
                {hint}
            </Typography>
        )}
    </Box>
);
