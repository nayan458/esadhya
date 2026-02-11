import React, { useState } from 'react';
import qs from "qs";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Typography,
    Box,
    Stack,
    Chip,
    Checkbox,
    FormControlLabel,
    IconButton,
    Alert
} from '@mui/material';
import DomainIcon from '@mui/icons-material/Domain';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import axiosInstance from '../services/axiosInterceptor';

const HierarchyModals = ({
    // Edit Modal props
    editModal,
    closeEditModal,
    handleEditSave,
    setEditModal,

    // Delete Modal props
    deleteModal,
    closeDeleteModal,
    handleDeleteConfirm,

    // Create Group Modal props
    createGroupModal,
    setCreateGroupModal,
    schoolId,
    setSnackbar,
    loadData,

    // Create Class Modal props
    createClassModal,
    setCreateClassModal,
    selections,
    data,
    setData,

    // Confirmation Modal props
    confirmationModal,
    handleConfirmationYes,
    handleConfirmationNo,
    previewData,
    selectedGroups,
    setSelectedGroups
}) => {
    // Local state for section input in Edit Modal
    const [editSectionInput, setEditSectionInput] = useState('');
    const [showEditSectionInput, setShowEditSectionInput] = useState(false);

    // Local state for section input in Create Class Modal
    const [createSectionInput, setCreateSectionInput] = useState('');
    const [showCreateSectionInput, setShowCreateSectionInput] = useState(false);

    const handleAddEditSection = () => {
        if (editSectionInput.trim()) {
            setEditModal({
                ...editModal,
                sections: [...(editModal.sections || []), { name: editSectionInput.trim() }]
            });
            setEditSectionInput('');
            setShowEditSectionInput(false);
        }
    };

    const handleAddCreateSection = () => {
        if (createSectionInput.trim()) {
            setCreateClassModal({
                ...createClassModal,
                sections: [...(createClassModal.sections || []), createSectionInput.trim()]
            });
            setCreateSectionInput('');
            setShowCreateSectionInput(false);
        }
    };

    return (
        <>
            {/* Edit Modal */}
            <Dialog
                open={editModal.open}
                onClose={closeEditModal}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle sx={{ fontWeight: 600, color: '#333' }}>
                    Edit {editModal.type === 'group' ? 'Group' : 'Class'}
                </DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField
                            label={editModal.type === 'group' ? 'Group Name' : 'Class Name'}
                            value={editModal.newName}
                            onChange={(e) => setEditModal({ ...editModal, newName: e.target.value })}
                            fullWidth
                            autoFocus
                        />
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <TextField
                                label="From Age"
                                type="number"
                                value={editModal.fromAge}
                                onChange={(e) => setEditModal({ ...editModal, fromAge: e.target.value })}
                                fullWidth
                            />
                            <TextField
                                label="To Age"
                                type="number"
                                value={editModal.toAge}
                                onChange={(e) => setEditModal({ ...editModal, toAge: e.target.value })}
                                fullWidth
                            />
                        </Box>
                        {editModal.type === 'class' && (
                            <TextField
                                label="Class Duration (Years)"
                                value={editModal.classDuration}
                                onChange={(e) => setEditModal({ ...editModal, classDuration: e.target.value })}
                                fullWidth
                                placeholder="e.g., 1"
                            />
                        )}
                        {editModal.type === 'class' && (
                            <Box sx={{
                                borderRadius: 2,
                                p: 2,
                                bgcolor: 'rgba(102, 126, 234, 0.02)'
                            }}>
                                <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: '#33333' }}>
                                    Sections
                                </Typography>
                                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ minHeight: 40 }}>
                                    {(editModal.sections || []).map((section, index) => {
                                        console.log('Section:', section); // Debug log
                                        return (
                                            <Chip
                                                key={index}
                                                label={section.name || 'Unnamed Section'}
                                                onDelete={() => {
                                                    const newSections = editModal.sections.filter((_, i) => i !== index);
                                                    setEditModal({ ...editModal, sections: newSections });
                                                }}
                                                sx={{
                                                    mb: 1,
                                                    bgcolor: 'rgba(118, 75, 162, 0.1)',
                                                    color: '#764ba2',
                                                    fontWeight: 500,
                                                    border: 'none',
                                                    '& .MuiChip-label': {
                                                        color: '#764ba2',
                                                        fontWeight: 600,
                                                        fontSize: '0.875rem'
                                                    }
                                                }}
                                            />
                                        );
                                    })}
                                </Stack>

                                {showEditSectionInput ? (
                                    <Box sx={{ mt: 1, display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                                        <TextField
                                            size="small"
                                            placeholder="Enter section name"
                                            value={editSectionInput}
                                            onChange={(e) => setEditSectionInput(e.target.value)}
                                            onKeyPress={(e) => {
                                                if (e.key === 'Enter') {
                                                    handleAddEditSection();
                                                }
                                            }}
                                            autoFocus
                                            fullWidth
                                            sx={{ flexGrow: 1 }}
                                        />
                                        <IconButton
                                            size="small"
                                            color="primary"
                                            onClick={handleAddEditSection}
                                            disabled={!editSectionInput.trim()}
                                        >
                                            <CheckIcon />
                                        </IconButton>
                                        <IconButton
                                            size="small"
                                            onClick={() => {
                                                setEditSectionInput('');
                                                setShowEditSectionInput(false);
                                            }}
                                        >
                                            <CloseIcon />
                                        </IconButton>
                                    </Box>
                                ) : (
                                    <Button
                                        size="small"
                                        startIcon={<AddIcon />}
                                        onClick={() => setShowEditSectionInput(true)}
                                        sx={{
                                            mt: 1,
                                            textTransform: 'none',
                                            borderColor: '#667eea',
                                            color: '#333333',
                                            '&:hover': {
                                                borderColor: '#5568d3',
                                                bgcolor: 'rgba(102, 126, 234, 0.05)'
                                            }
                                        }}
                                    >
                                        Add Section
                                    </Button>
                                )}
                            </Box>
                        )}
                    </Stack>
                </DialogContent>

                <DialogActions sx={{ p: 2 }}>
                    <Button onClick={closeEditModal} sx={{ textTransform: 'none' }}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleEditSave}
                        variant="contained"
                        disabled={!editModal.newName.trim()}
                        sx={{
                            textTransform: 'none',
                            background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                            color: 'white',
                            '&:hover': {
                                background: 'linear-gradient(135deg, #c14f8a, #f37a3f)',
                            }
                        }}
                    >
                        Save
                    </Button>
                </DialogActions>
            </Dialog >

            {/* Delete Confirmation Modal */}
            < Dialog
                open={deleteModal.open}
                onClose={closeDeleteModal}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle sx={{
                    color: '#d32f2f',
                    fontWeight: 600
                }}>
                    Confirm Delete
                </DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete <strong>"{deleteModal.itemName}"</strong>?
                    </Typography>
                    {deleteModal.type === 'group' && (
                        <Typography color="text.secondary" sx={{ mt: 1, fontSize: '0.875rem' }}>
                            This will also delete all associated classes and sections.
                        </Typography>
                    )}
                    {deleteModal.type === 'class' && (
                        <Typography color="text.secondary" sx={{ mt: 1, fontSize: '0.875rem' }}>
                            This will also delete all associated sections.
                        </Typography>
                    )}
                </DialogContent>
                <DialogActions sx={{ p: 2 }}>
                    <Button onClick={closeDeleteModal} sx={{ textTransform: 'none' }}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleDeleteConfirm}
                        variant="contained"
                        color="error"
                        startIcon={<DeleteOutlineIcon />}
                        sx={{ textTransform: 'none' }}
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog >

            {/* Create Group Modal */}
            < Dialog
                open={createGroupModal.open}
                onClose={() => setCreateGroupModal({ ...createGroupModal, open: false })}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: 3,
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.98) 100%)',
                        backdropFilter: 'blur(20px)',
                        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                    }
                }}
            >
                <DialogTitle sx={{ textAlign: 'center', pt: 4 }}>
                    <Box sx={{
                        width: 60,
                        height: 60,
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #f37a3f, #c14f8a)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        boxShadow: "0 4px 20px rgba(102, 126, 234, 0.4)",
                        mx: "auto",
                        mb: 2
                    }}>
                        <DomainIcon sx={{ fontSize: 32 }} />
                    </Box>
                    <Typography variant="h5" fontWeight="700" sx={{ color: '#333' }}>
                        Create New Group
                    </Typography>
                </DialogTitle>
                <DialogContent sx={{ px: 4 }}>
                    <Stack spacing={2} sx={{ mt: 2 }}>
                        <TextField
                            label="Group Name"
                            value={createGroupModal.groupName}
                            onChange={(e) => setCreateGroupModal({ ...createGroupModal, groupName: e.target.value })}
                            fullWidth
                            autoFocus
                            placeholder="e.g., Primary, Secondary"
                        />
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <TextField
                                label="From Age"
                                type="number"
                                value={createGroupModal.fromAge}
                                onChange={(e) => setCreateGroupModal({ ...createGroupModal, fromAge: e.target.value })}
                                fullWidth
                                placeholder="e.g., 5"
                            />
                            <TextField
                                label="To Age"
                                type="number"
                                value={createGroupModal.toAge}
                                onChange={(e) => setCreateGroupModal({ ...createGroupModal, toAge: e.target.value })}
                                fullWidth
                                placeholder="e.g., 10"
                            />
                        </Box>
                    </Stack>
                </DialogContent>
                <DialogActions sx={{ px: 4, pb: 4, justifyContent: 'center', gap: 2 }}>
                    <Button
                        onClick={() => setCreateGroupModal({ open: false, groupName: '', fromAge: '', toAge: '' })}
                        sx={{
                            textTransform: 'none',
                            borderColor: '#667eea',
                            color: '#333333',
                            px: 3,
                            '&:hover': {
                                borderColor: '#764ba2',
                                bgcolor: 'rgba(102, 126, 234, 0.05)',
                            }
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={async () => {
                            // Validation 1: Required fields
                            if (!createGroupModal.groupName.trim()) {
                                setSnackbar({
                                    open: true,
                                    message: 'Please enter a group name',
                                    severity: 'warning'
                                });
                                return;
                            }

                            if (!createGroupModal.fromAge || !createGroupModal.toAge) {
                                setSnackbar({
                                    open: true,
                                    message: 'Please enter both From Age and To Age',
                                    severity: 'warning'
                                });
                                return;
                            }

                            // Validation 2: Age range validation
                            const fromAge = parseInt(createGroupModal.fromAge);
                            const toAge = parseInt(createGroupModal.toAge);

                            if (fromAge > toAge) {
                                setSnackbar({
                                    open: true,
                                    message: 'From Age must be less than or equal to To Age',
                                    severity: 'error'
                                });
                                return;
                            }

                            // Validation 3: Duplicate name check
                            const duplicateGroup = data.groups.find(
                                g => g.name.toLowerCase() === createGroupModal.groupName.trim().toLowerCase()
                            );

                            if (duplicateGroup) {
                                setSnackbar({
                                    open: true,
                                    message: `Group "${createGroupModal.groupName.trim()}" already exists`,
                                    severity: 'error'
                                });
                                return;
                            }

                            try {
                                console.log('CREATE GROUP - schoolId:', schoolId);
                                console.log('CREATE GROUP - createGroupModal:', createGroupModal);
                                let data = qs.stringify({
                                    'schoolId': schoolId,
                                    'groupName': createGroupModal.groupName.trim(),
                                    'fromAge': createGroupModal.fromAge || '0',
                                    'toAge': createGroupModal.toAge || '0'
                                }, { arrayFormat: 'repeat' });

                                await axiosInstance.post('/class-creation/create-group', data, {
                                    headers: {
                                        'Content-Type': 'application/x-www-form-urlencoded'
                                    }
                                });

                                // Reload data to show the newly created group
                                await loadData();

                                setSnackbar({
                                    open: true,
                                    message: `Group "${createGroupModal.groupName.trim()}" created successfully!`,
                                    severity: 'success'
                                });
                                setCreateGroupModal({ open: false, groupName: '', fromAge: '', toAge: '' });
                            } catch (error) {
                                console.error('Error creating group:', error);
                                setSnackbar({
                                    open: true,
                                    message: `Failed to create group: ${error.message || 'Unknown error'}`,
                                    severity: 'error'
                                });
                            }
                        }}
                        variant="contained"
                        sx={{
                            background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                            color: 'white',
                            px: 3,
                            '&:hover': {
                                background: 'linear-gradient(135deg, #c14f8a, #f37a3f)',
                            }
                        }}
                    >
                        Create Group
                    </Button>
                </DialogActions>
            </Dialog >

            {/* Create Class Modal */}
            < Dialog
                open={createClassModal.open}
                onClose={() => {
                    setCreateClassModal({ open: false, className: '', fromAge: '', toAge: '', classDuration: '', sections: [] });
                    setCreateSectionInput('');
                    setShowCreateSectionInput(false);
                }}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: 3,
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.98) 100%)',
                        backdropFilter: 'blur(20px)',
                        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                    }
                }}
            >
                <DialogTitle sx={{ textAlign: 'center', pt: 4 }}>
                    <Box sx={{
                        width: 60,
                        height: 60,
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #f37a3f, #c14f8a)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        boxShadow: "0 4px 20px rgba(212, 100, 154, 0.25)",
                        mx: "auto",
                        mb: 2
                    }}>
                        <DomainIcon sx={{ fontSize: 32 }} />
                    </Box>
                    <Typography variant="h5" fontWeight="700" sx={{ color: '#333' }}>
                        Create New Class
                    </Typography>
                </DialogTitle>
                <DialogContent sx={{ px: 4 }}>
                    <Stack spacing={2} sx={{ mt: 2 }}>
                        <TextField
                            label="Class Name"
                            value={createClassModal.className}
                            onChange={(e) => setCreateClassModal({ ...createClassModal, className: e.target.value })}
                            fullWidth
                            autoFocus
                            placeholder="e.g., Grade 1, Class A"
                        />

                        {/* Show parent group's age range for reference */}
                        {selections.group && data.groups && data.groups.find(g => g.id === selections.group) && (
                            <Alert severity="info" sx={{ borderRadius: 2 }}>
                                <Typography variant="body2">
                                    <strong>{
                                        (() => {
                                            const selectedGroup = data.groups.find(g => g.id === selections.group);
                                            return selectedGroup.name;
                                        })()
                                    } Age Range:</strong> {
                                        (() => {
                                            const selectedGroup = data.groups.find(g => g.id === selections.group);
                                            return `${selectedGroup.fromAge} - ${selectedGroup.toAge} years`;
                                        })()
                                    }
                                </Typography>
                                <Typography variant="caption" sx={{ mt: 0.5, display: 'block' }}>
                                    Class age range should fall within the group's age range.
                                </Typography>
                            </Alert>
                        )}

                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <TextField
                                label="From Age"
                                type="number"
                                value={createClassModal.fromAge}
                                onChange={(e) => setCreateClassModal({ ...createClassModal, fromAge: e.target.value })}
                                fullWidth
                                placeholder="e.g., 5"
                                error={createClassModal.fromAge && createClassModal.toAge && parseInt(createClassModal.fromAge) > parseInt(createClassModal.toAge)}
                                helperText={
                                    createClassModal.fromAge && createClassModal.toAge && parseInt(createClassModal.fromAge) > parseInt(createClassModal.toAge)
                                        ? "From Age must be less than To Age"
                                        : ""
                                }
                            />
                            <TextField
                                label="To Age"
                                type="number"
                                value={createClassModal.toAge}
                                onChange={(e) => setCreateClassModal({ ...createClassModal, toAge: e.target.value })}
                                fullWidth
                                placeholder="e.g., 6"
                                error={createClassModal.fromAge && createClassModal.toAge && parseInt(createClassModal.fromAge) > parseInt(createClassModal.toAge)}
                                helperText={
                                    createClassModal.fromAge && createClassModal.toAge && parseInt(createClassModal.fromAge) > parseInt(createClassModal.toAge)
                                        ? "To Age must be greater than From Age"
                                        : ""
                                }
                            />
                        </Box>
                        <TextField
                            label="Class Duration (Years)"
                            value={createClassModal.classDuration}
                            onChange={(e) => setCreateClassModal({ ...createClassModal, classDuration: e.target.value })}
                            fullWidth
                            placeholder="e.g., 1"
                        />
                        <Box>
                            <Typography variant="subtitle2" gutterBottom>
                                Sections
                            </Typography>
                            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                                {(createClassModal.sections || []).map((section, index) => (
                                    <Chip
                                        key={index}
                                        label={section}
                                        onDelete={() => {
                                            const newSections = createClassModal.sections.filter((_, i) => i !== index);
                                            setCreateClassModal({ ...createClassModal, sections: newSections });
                                        }}
                                        sx={{
                                            mb: 1,
                                            bgcolor: 'rgba(118, 75, 162, 0.1)',
                                            color: '#764ba2'
                                        }}
                                    />
                                ))}
                            </Stack>

                            {showCreateSectionInput ? (
                                <Box sx={{ mt: 1, display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                                    <TextField
                                        size="small"
                                        placeholder="Enter section name"
                                        value={createSectionInput}
                                        onChange={(e) => setCreateSectionInput(e.target.value)}
                                        onKeyPress={(e) => {
                                            if (e.key === 'Enter') {
                                                handleAddCreateSection();
                                            }
                                        }}
                                        autoFocus
                                        fullWidth
                                        sx={{ flexGrow: 1 }}
                                    />
                                    <IconButton
                                        size="small"
                                        color="primary"
                                        onClick={handleAddCreateSection}
                                        disabled={!createSectionInput.trim()}
                                    >
                                        <CheckIcon />
                                    </IconButton>
                                    <IconButton
                                        size="small"
                                        onClick={() => {
                                            setCreateSectionInput('');
                                            setShowCreateSectionInput(false);
                                        }}
                                    >
                                        <CloseIcon />
                                    </IconButton>
                                </Box>
                            ) : (
                                <Button
                                    size="small"
                                    startIcon={<AddIcon />}
                                    onClick={() => setShowCreateSectionInput(true)}
                                    sx={{
                                        mt: 1,
                                        textTransform: 'none',
                                        borderColor: '#764ba2',
                                        color: '#333333',
                                        '&:hover': {
                                            borderColor: '#653a91',
                                            bgcolor: 'rgba(118, 75, 162, 0.05)'
                                        }
                                    }}
                                >
                                    Add Section
                                </Button>
                            )}
                        </Box>
                    </Stack>
                </DialogContent>
                <DialogActions sx={{ px: 4, pb: 4, justifyContent: 'center', gap: 2 }}>
                    <Button
                        onClick={() => {
                            setCreateClassModal({ open: false, className: '', fromAge: '', toAge: '', classDuration: '', sections: [] });
                            setCreateSectionInput('');
                            setShowCreateSectionInput(false);
                        }}
                        sx={{
                            textTransform: 'none',
                            borderColor: '#764ba2',
                            color: '#333333',
                            px: 3,
                            '&:hover': {
                                borderColor: '#653a91',
                                bgcolor: 'rgba(118, 75, 162, 0.05)',
                            }
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={async () => {
                            // Validation 1: Required fields - Class Name
                            if (!createClassModal.className.trim()) {
                                setSnackbar({
                                    open: true,
                                    message: 'Please enter a class name',
                                    severity: 'warning'
                                });
                                return;
                            }

                            // Validation 2: Required fields - Ages
                            if (!createClassModal.fromAge || !createClassModal.toAge) {
                                setSnackbar({
                                    open: true,
                                    message: 'Please enter both From Age and To Age',
                                    severity: 'warning'
                                });
                                return;
                            }

                            // Validation 3: Required field - Class Duration
                            if (!createClassModal.classDuration.trim()) {
                                setSnackbar({
                                    open: true,
                                    message: 'Please enter class duration',
                                    severity: 'warning'
                                });
                                return;
                            }

                            // Validation 4: Age range validation
                            const classFromAge = parseInt(createClassModal.fromAge);
                            const classToAge = parseInt(createClassModal.toAge);

                            if (classFromAge > classToAge) {
                                setSnackbar({
                                    open: true,
                                    message: 'From Age must be less than or equal to To Age',
                                    severity: 'error'
                                });
                                return;
                            }

                            // Debug logging
                            console.log('Creating class with params:', {
                                schoolId,
                                groupId: selections.group,
                                className: createClassModal.className.trim(),
                                fromAge: createClassModal.fromAge,
                                toAge: createClassModal.toAge,
                                classDuration: createClassModal.classDuration,
                                sections: createClassModal.sections
                            });

                            // Validation 5: Group selected
                            if (!selections.group) {
                                console.error('No group selected! selections:', selections);
                                setSnackbar({
                                    open: true,
                                    message: 'Error: No group selected. Please try again.',
                                    severity: 'error'
                                });
                                return;
                            }

                            // Validation 6: Age range must fall within parent group's range
                            const selectedGroup = data.groups.find(g => g.id === selections.group);
                            if (selectedGroup) {
                                const groupFromAge = parseInt(selectedGroup.fromAge);
                                const groupToAge = parseInt(selectedGroup.toAge);

                                if (classFromAge < groupFromAge || classToAge > groupToAge) {
                                    setSnackbar({
                                        open: true,
                                        message: `Class age range (${classFromAge}-${classToAge}) must fall within group's age range (${groupFromAge}-${groupToAge})`,
                                        severity: 'error'
                                    });
                                    return;
                                }
                            }

                            // Validation 7: Duplicate class name check within the same group
                            const groupClasses = data.classes[selections.group] || [];
                            const duplicateClass = groupClasses.find(
                                c => c.name.toLowerCase() === createClassModal.className.trim().toLowerCase()
                            );

                            if (duplicateClass) {
                                setSnackbar({
                                    open: true,
                                    message: `Class "${createClassModal.className.trim()}" already exists in this group`,
                                    severity: 'error'
                                });
                                return;
                            }

                            try {
                                let data = qs.stringify({
                                    'schoolId': schoolId,
                                    'groupId': selections.group,
                                    'className': createClassModal.className.trim(),
                                    'fromAge': createClassModal.fromAge || '0',
                                    'toAge': createClassModal.toAge || '0',
                                    'classDuration': createClassModal.classDuration.trim() || '1 Year',
                                    'sections': createClassModal.sections || []
                                }, { arrayFormat: 'repeat' });

                                await axiosInstance.post('/class-creation/create-classes', data, {
                                    headers: {
                                        'Content-Type': 'application/x-www-form-urlencoded'
                                    }
                                });

                                // Reload data to show the newly created class
                                await loadData();

                                setSnackbar({
                                    open: true,
                                    message: `Class "${createClassModal.className.trim()}" created successfully!`,
                                    severity: 'success'
                                });
                                setCreateClassModal({ open: false, className: '', fromAge: '', toAge: '', classDuration: '', sections: [] });
                                setCreateSectionInput('');
                                setShowCreateSectionInput(false);
                            } catch (error) {
                                console.error('Error creating class:', error);
                                setSnackbar({
                                    open: true,
                                    message: `Failed to create class: ${error.message || 'Unknown error'}`,
                                    severity: 'error'
                                });
                            }
                        }}
                        variant="contained"
                        sx={{
                            background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                            color: 'white',
                            px: 3,
                            '&:hover': {
                                background: 'linear-gradient(135deg, #c14f8a, #f37a3f)',
                            }
                        }}
                    >
                        Create Class
                    </Button>
                </DialogActions>
            </Dialog >

            {/* Confirmation Modal - keeping as is... */}
            < Dialog
                open={confirmationModal.open}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: 3,
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.98) 100%)',
                        backdropFilter: 'blur(20px)',
                        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                    }
                }}
            >
                <DialogTitle sx={{ textAlign: 'center', pt: 4 }}>
                    <Box sx={{
                        width: 60,
                        height: 60,
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #f37a3f, #c14f8a)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        boxShadow: "0 4px 20px rgba(102, 126, 234, 0.4)",
                        mx: "auto",
                        mb: 2
                    }}>
                        <DomainIcon sx={{ fontSize: 32 }} />
                    </Box>
                    <Typography variant="h5" fontWeight="700" sx={{ color: '#333' }}>
                        Class Hierarchy Setup
                    </Typography>
                </DialogTitle>
                <DialogContent sx={{ px: 4, pb: 2 }}>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3, textAlign: 'center' }}>
                        Select which groups you want to import:
                    </Typography>

                    {/* Group Checklist */}
                    {previewData.fetched && (
                        <Box sx={{
                            mt: 2,
                            p: 2,
                            borderRadius: 2,
                            bgcolor: 'rgba(102, 126, 234, 0.05)',
                            border: '1px solid rgba(102, 126, 234, 0.2)',
                            maxHeight: 300,
                            overflowY: 'auto'
                        }}>
                            {previewData.groups.length > 0 ? (
                                <>
                                    {/* Select All / Deselect All */}
                                    <Box sx={{ mb: 2, pb: 1, borderBottom: '1px solid rgba(102, 126, 234, 0.2)' }}>
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={selectedGroups.length === previewData.groups.length && previewData.groups.length > 0}
                                                    indeterminate={selectedGroups.length > 0 && selectedGroups.length < previewData.groups.length}
                                                    onChange={(e) => {
                                                        if (e.target.checked) {
                                                            setSelectedGroups(previewData.groups.map(g => g.id));
                                                        } else {
                                                            setSelectedGroups([]);
                                                        }
                                                    }}
                                                    sx={{
                                                        color: '#667eea',
                                                        '&.Mui-checked': { color: '#667eea' },
                                                        '&.MuiCheckbox-indeterminate': { color: '#667eea' }
                                                    }}
                                                />
                                            }
                                            label={
                                                <Typography variant="subtitle2" fontWeight="600" sx={{ color: '#667eea' }}>
                                                    Select All
                                                </Typography>
                                            }
                                        />
                                    </Box>

                                    {/* Individual Group Checkboxes */}
                                    <Stack spacing={1}>
                                        {previewData.groups.map((group) => (
                                            <FormControlLabel
                                                key={group.id}
                                                control={
                                                    <Checkbox
                                                        checked={selectedGroups.includes(group.id)}
                                                        onChange={(e) => {
                                                            if (e.target.checked) {
                                                                setSelectedGroups([...selectedGroups, group.id]);
                                                            } else {
                                                                setSelectedGroups(selectedGroups.filter(id => id !== group.id));
                                                            }
                                                        }}
                                                        sx={{
                                                            color: '#667eea',
                                                            '&.Mui-checked': { color: '#667eea' }
                                                        }}
                                                    />
                                                }
                                                label={
                                                    <Typography variant="body2">
                                                        {group.groupName}
                                                    </Typography>
                                                }
                                            />
                                        ))}
                                    </Stack>
                                </>
                            ) : (
                                <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic', textAlign: 'center', py: 2 }}>
                                    No groups available to import.
                                </Typography>
                            )}
                        </Box>
                    )}

                    <Typography variant="body2" color="text.secondary" sx={{ mt: 2, fontStyle: 'italic', textAlign: 'center' }}>
                        You can manage your school's class structure using the default hierarchy system.
                    </Typography>
                </DialogContent>
                <DialogActions sx={{ px: 4, pb: 4, justifyContent: 'center', gap: 2 }}>
                    <Button
                        onClick={handleConfirmationNo}
                        variant="outlined"
                        sx={{
                            borderColor: '#c14f8a',
                            color: '#c14f8a',
                            px: 4,
                            '&:hover': {
                                borderColor: '#a8427a',
                                bgcolor: 'rgba(193, 79, 138, 0.05)',
                            }
                        }}
                    >
                        No
                    </Button>
                    <Button
                        onClick={handleConfirmationYes}
                        variant="contained"
                        sx={{
                            background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                            color: 'white',
                            px: 4,
                            '&:hover': {
                                background: 'linear-gradient(135deg, #c14f8a, #f37a3f)',
                            }
                        }}
                    >
                        Yes
                    </Button>
                </DialogActions >
            </Dialog >
        </>
    );
};

export default HierarchyModals;
