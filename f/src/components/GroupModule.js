import React, { useState, useEffect, useCallback } from 'react';
import {
    Container,
    CircularProgress,
    Box,
    Snackbar,
    Alert,
    Typography,
    Avatar,
    Stack
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import axiosInstance from '../services/axiosInterceptor';
import { useAuth } from '../contexts/AuthContext';
import HierarchyModals from './GroupModal';
import HierarchyTable from './GroupTable';

const HierarchyManager = () => {
    const { profileData, loading: authLoading, hasAnyRole } = useAuth();
    const schoolId = profileData?.schoolId || profileData?.id;

    console.log('HierarchyManager render - authLoading:', authLoading, 'profileData:', profileData, 'schoolId:', schoolId, 'has SCHOOL_ADMIN role:', hasAnyRole(['SCHOOL_ADMIN']));

    const [data, setData] = useState({
        groups: [],
        classes: {},
        sections: {},
        promotionPolicies: {}
    });

    const [selections, setSelections] = useState({
        group: '',
        classId: '',
        section: ''
    });

    const [editModal, setEditModal] = useState({
        open: false,
        type: '',
        itemId: '',
        currentName: '',
        newName: '',
        fromAge: '',
        toAge: '',
        classDuration: '',
        sections: []
    });

    const [deleteModal, setDeleteModal] = useState({
        open: false,
        type: '',
        itemId: '',
        itemName: ''
    });

    const [loading, setLoading] = useState(false);

    const [confirmationModal, setConfirmationModal] = useState({
        open: false,
        useDefaultHierarchy: null
    });

    const [previewData, setPreviewData] = useState({
        fetched: false,
        groups: []
    });

    const [selectedGroups, setSelectedGroups] = useState([]);

    const [expandedGroups, setExpandedGroups] = useState({});

    const [createGroupModal, setCreateGroupModal] = useState({
        open: false,
        groupName: '',
        fromAge: '',
        toAge: ''
    });

    const [createClassModal, setCreateClassModal] = useState({
        open: false,
        className: '',
        fromAge: '',
        toAge: '',
        classDuration: '',
        sections: []
    });

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success'
    });

    // Load initial data
    useEffect(() => {
        console.log('useEffect triggered - authLoading:', authLoading, 'schoolId:', schoolId, 'has SCHOOL_ADMIN role:', hasAnyRole(['SCHOOL_ADMIN']));

        const initializeHierarchy = async () => {
            if (authLoading || !hasAnyRole(['SCHOOL_ADMIN']) || !schoolId || previewData.fetched) {
                return;
            }

            try {

                // Step 1: Call fetch-classes to check if data exists
                console.log('Step 1: Calling fetch-classes for schoolId:', schoolId);
                const params = new URLSearchParams();
                params.append('schoolId', schoolId);

                const fetchResponse = await axiosInstance.post('/class-creation/fetch-classes', params, {
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
                });

                // Step 2: Check response - if groups exist, load them
                const hasGroups = fetchResponse.data?.data?.length > 0;
                console.log('Step 2: Has groups?', hasGroups);

                if (hasGroups) {
                    console.log('Groups exist, loading data without showing modal');
                    await loadData();
                    setPreviewData({ fetched: true, groups: [] });
                    setLoading(false);
                }
                // If no groups, the second useEffect will fetch preview and show modal
                else {
                    // No groups exist, fetch preview and show modal
                    console.log('Step 3: No groups, fetching preview data...');
                    const previewParams = new URLSearchParams();
                    previewParams.append('schoolId', schoolId);

                    const previewResponse = await axiosInstance.post('/class-creation/fetch-master', previewParams, {
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
                    });

                    const groupsArray = (previewResponse.data.data || []);
                    setPreviewData({ fetched: true, groups: groupsArray });

                    setConfirmationModal({
                        open: true,
                        useDefaultHierarchy: null
                    });
                    setLoading(false);
                }
            } catch (error) {
                console.error('Error in initial data fetch:', error);
            }
        };

        initializeHierarchy();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [authLoading, schoolId, hasAnyRole, previewData.fetched]);

    const loadData = useCallback(async () => {
        if (authLoading || !hasAnyRole(['SCHOOL_ADMIN']) || !schoolId) {
            return;
        }

        try {
            setLoading(true);
            console.log('Loading hierarchy data for schoolId:', schoolId);

            const params = new URLSearchParams();
            params.append('schoolId', schoolId);

            const response = await axiosInstance.post('/class-creation/fetch-classes', params, {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            });

            console.log('Fetch classes response:', response.data);
            const result = response.data;

            if (!result.data || !Array.isArray(result.data) || result.data.length === 0) {
                console.log('No groups data returned from API');
                setData({
                    groups: [],
                    classes: {},
                    sections: {},
                    promotionPolicies: {}
                });
                return;
            }

            const groupsArray = result.data;

            const transformedGroups = groupsArray.map(group => ({
                id: group.id,
                name: group.groupName,
                fromAge: group.fromAge,
                toAge: group.toAge
            }));

            const classesObj = {};
            const sectionsObj = {};

            groupsArray.forEach(group => {
                if (group.classDetails && group.classDetails.length > 0) {
                    // Debug: Log the first class to see what fields are available
                    console.log('First class data from backend:', group.classDetails[0]);

                    classesObj[group.id] = group.classDetails.map(cls => ({
                        id: cls.classId, // Backend returns classId
                        name: cls.className,
                        fromAge: cls.fromAge,
                        toAge: cls.toAge,
                        classDuration: cls.classDuration
                    }));

                    group.classDetails.forEach(cls => {
                        if (cls.sections && cls.sections.length > 0) {
                            console.log('Raw sections from backend for class', cls.className, ':', cls.sections);
                            // Backend returns sections as plain strings, not objects
                            sectionsObj[cls.classId] = cls.sections.map((section, index) => ({
                                id: `section_${cls.classId}_${index}`, // Generate temporary ID
                                name: typeof section === 'string' ? section : section.sectionName
                            }));
                        }
                    });
                }
            });

            setData({
                groups: transformedGroups,
                classes: classesObj,
                sections: sectionsObj,
                promotionPolicies: {}
            });

            console.log('Data loaded successfully:', {
                groups: transformedGroups,
                classes: classesObj,
                sections: sectionsObj
            });

        } catch (error) {
            console.error('Error loading data:', error);
            setSnackbar({
                open: true,
                message: `Failed to load hierarchy data: ${error.message || 'Unknown error'}`,
                severity: 'error'
            });
        } finally {
            setLoading(false);
        }
    }, [authLoading, hasAnyRole, schoolId]);

    // Load data when hierarchy is confirmed
    useEffect(() => {
        if (confirmationModal.useDefaultHierarchy === true) {
            loadData();
        }
    }, [confirmationModal.useDefaultHierarchy, loadData]);

    // --- Modal Handlers ---
    const openEditModal = (type, itemId, currentName, fromAge = '', toAge = '', classDuration = '', groupId = '') => {
        const sections = type === 'class' ? (data.sections[itemId] || []) : [];

        setEditModal({
            open: true,
            type,
            itemId,
            currentName,
            newName: currentName,
            fromAge: fromAge !== undefined && fromAge !== null ? fromAge : '',
            toAge: toAge !== undefined && toAge !== null ? toAge : '',
            classDuration: classDuration || '',
            groupId: groupId || '',
            sections: sections.map(s => ({ id: s.id, name: s.name }))
        });
    };

    const closeEditModal = () => {
        setEditModal({
            open: false,
            type: '',
            itemId: '',
            currentName: '',
            newName: '',
            fromAge: '',
            toAge: '',
            classDuration: '',
            sections: []
        });
    };

    const handleEditSave = async () => {
        // Validation: Required name
        if (!editModal.newName.trim()) {
            setSnackbar({
                open: true,
                message: 'Name cannot be empty',
                severity: 'warning'
            });
            return;
        }

        // Validation: Age logic
        if (parseInt(editModal.fromAge) > parseInt(editModal.toAge)) {
            setSnackbar({
                open: true,
                message: 'From Age must be less than or equal to To Age',
                severity: 'warning'
            });
            return;
        }

        try {
            setLoading(true);
            const params = new URLSearchParams();
            params.append('schoolId', schoolId);

            if (editModal.type === 'group') {
                // Validation: Check for duplicate group name
                const duplicateGroup = data.groups.find(
                    g => g.name.toLowerCase() === editModal.newName.trim().toLowerCase() && g.id !== editModal.itemId
                );

                if (duplicateGroup) {
                    setSnackbar({
                        open: true,
                        message: `Group "${editModal.newName.trim()}" already exists`,
                        severity: 'error'
                    });
                    setLoading(false);
                    return;
                }

                params.append('groupId', editModal.itemId);
                params.append('groupName', editModal.newName.trim());
                params.append('fromAge', editModal.fromAge || '0');
                params.append('toAge', editModal.toAge || '0');

                await axiosInstance.post('/class-creation/update-group', params, {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                    }
                });

                setSnackbar({
                    open: true,
                    message: `Group "${editModal.newName.trim()}" updated successfully!`,
                    severity: 'success'
                });
            } else if (editModal.type === 'class') {
                // Validation: Check for duplicate class name in same group
                const groupClasses = data.classes[editModal.groupId] || [];
                const duplicateClass = groupClasses.find(
                    c => c.name.toLowerCase() === editModal.newName.trim().toLowerCase() && c.id !== editModal.itemId
                );

                if (duplicateClass) {
                    setSnackbar({
                        open: true,
                        message: `Class "${editModal.newName.trim()}" already exists in this group`,
                        severity: 'error'
                    });
                    setLoading(false);
                    return;
                }

                // Validation: Check if class age range is within group age range
                const parentGroup = data.groups.find(g => g.id === editModal.groupId);
                if (parentGroup) {
                    const groupFrom = parseInt(parentGroup.fromAge);
                    const groupTo = parseInt(parentGroup.toAge);
                    const classFrom = parseInt(editModal.fromAge);
                    const classTo = parseInt(editModal.toAge);

                    if (classFrom < groupFrom || classTo > groupTo) {
                        setSnackbar({
                            open: true,
                            message: `Class age range (${classFrom}-${classTo}) must be within Group range (${groupFrom}-${groupTo})`,
                            severity: 'error'
                        });
                        setLoading(false);
                        return;
                    }
                }

                params.append('classId', editModal.itemId);
                params.append('groupId', editModal.groupId);
                params.append('className', editModal.newName.trim());
                params.append('fromAge', editModal.fromAge || '0');
                params.append('toAge', editModal.toAge || '0');
                params.append('classDuration', editModal.classDuration.trim() || '1 Year');

                // Add sections
                (editModal.sections || []).forEach(section => {
                    params.append('sections', section.name);
                });

                await axiosInstance.post('/class-creation/update-class', params, {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                    }
                });

                setSnackbar({
                    open: true,
                    message: `Class "${editModal.newName.trim()}" updated successfully!`,
                    severity: 'success'
                });
            }

            await loadData();
            closeEditModal();
        } catch (error) {
            console.error('Error updating:', error);
            const errorMessage = error.response?.data?.error_message || error.response?.data?.message || error.message || 'Unknown error';
            setSnackbar({
                open: true,
                message: errorMessage,
                severity: 'error'
            });
        } finally {
            setLoading(false);
        }
    };

    const openDeleteModal = (type, itemId, itemName, groupId = '') => {
        setDeleteModal({
            open: true,
            type,
            itemId,
            itemName,
            groupId: groupId || ''
        });
    };

    const closeDeleteModal = () => {
        setDeleteModal({
            open: false,
            type: '',
            itemId: '',
            itemName: ''
        });
    };

    const handleDeleteConfirm = async () => {
        try {
            setLoading(true);
            const params = new URLSearchParams();

            if (deleteModal.type === 'group') {
                params.append('groupId', deleteModal.itemId);
                await axiosInstance.post('/class-creation/delete-group', params, {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                    }
                });
                setSnackbar({
                    open: true,
                    message: `Group "${deleteModal.itemName}" deleted successfully!`,
                    severity: 'success'
                });
            } else if (deleteModal.type === 'class') {
                params.append('schoolId', schoolId);
                params.append('groupId', deleteModal.groupId);
                params.append('className', deleteModal.itemName);
                await axiosInstance.post('/class-creation/delete-class', params, {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                    }
                });
                setSnackbar({
                    open: true,
                    message: `Class "${deleteModal.itemName}" deleted successfully!`,
                    severity: 'success'
                });
            }

            await loadData();
            closeDeleteModal();
        } catch (error) {
            console.error('Error deleting:', error);
            const errorMessage = error.response?.data?.error_message || error.response?.data?.message || error.message || 'Unknown error';
            setSnackbar({
                open: true,
                message: errorMessage,
                severity: 'error'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleCloseSnackbar = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setSnackbar({ ...snackbar, open: false });
    };

    // Confirmation modal handlers
    const handleConfirmationYes = async () => {
        if (selectedGroups.length === 0) {
            setSnackbar({
                open: true,
                message: 'Please select at least one group to import',
                severity: 'warning'
            });
            return;
        }

        try {
            setLoading(true);
            console.log('Calling add-master-class with groups:', selectedGroups);

            const params = new URLSearchParams();
            params.append('schoolId', schoolId);
            selectedGroups.forEach(groupId => {
                params.append('groupId', groupId);
            });

            const response = await axiosInstance.post('/class-creation/add-master-class', params, {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            });

            console.log('add-master-class response:', response.data);

            const result = response.data;
            if (result.success && result.data) {
                const groupsArray = result.data || [];
                const transformedGroups = groupsArray.map(group => ({
                    id: group.id,
                    name: group.groupName,
                    fromAge: group.fromAge,
                    toAge: group.toAge
                }));

                const classesData = {};
                const sectionsData = {};

                groupsArray.forEach(group => {
                    if (group.classDetails && group.classDetails.length > 0) {
                        classesData[group.id] = group.classDetails.map(cls => ({
                            id: cls.id,
                            name: cls.className,
                            fromAge: cls.fromAge,
                            toAge: cls.toAge,
                            classDuration: cls.classDuration
                        }));

                        group.classDetails.forEach(cls => {
                            if (cls.sections && cls.sections.length > 0) {
                                sectionsData[cls.id] = cls.sections.map(section => ({
                                    id: section.id,
                                    name: section.sectionName
                                }));
                            }
                        });
                    }
                });

                setData({
                    groups: transformedGroups,
                    classes: classesData,
                    sections: sectionsData
                });

                setSnackbar({
                    open: true,
                    message: 'Successfully imported selected groups!',
                    severity: 'success'
                });
            }

            setConfirmationModal({
                open: false,
                useDefaultHierarchy: true
            });
        } catch (error) {
            console.error('Error calling add-master-class:', error);
            setSnackbar({
                open: true,
                message: `Failed to import groups: ${error.message || error.response?.data?.message || 'Unknown error'}`,
                severity: 'error'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleConfirmationNo = () => {
        setConfirmationModal({
            open: false,
            useDefaultHierarchy: false
        });
    };

    // --- Derived Data ---
    const currentGroups = data.groups;

    console.log('HierarchyManager render - currentGroups:', currentGroups);
    console.log('HierarchyManager render - confirmationModal:', confirmationModal);
    console.log('HierarchyManager render - data:', data);

    return (
        <Container maxWidth="lg" sx={{ pt: 0, pb: 6 }}>
            {/* Header shown only when hierarchy is confirmed */}
            {!confirmationModal.open && (
                <>
                    <Box sx={{
                        background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                        borderRadius: '0 0 20px 20px',
                        p: 3,
                        mb: 4,
                        boxShadow: '0 8px 24px rgba(212, 100, 154, 0.25)',
                        backdropFilter: 'blur(6px)'
                    }}>
                        <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar
                                sx={{
                                    background: 'linear-gradient(135deg, #f48c4e, #d2649a)',
                                    color: 'white',
                                    border: '2px solid white',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.15)'
                                }}
                            >
                                <SchoolIcon />
                            </Avatar>

                            <Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                                    <Typography variant="h4" color="white" sx={{ fontWeight: 600 }}>
                                        Class Hierarchy
                                    </Typography>
                                    <Typography
                                        variant="subtitle2"
                                        color="white"
                                        sx={{
                                            fontWeight: 400,
                                            opacity: 0.85,
                                            fontSize: '1.2rem',
                                            fontFamily: `'Cedarville Cursive', cursive`,
                                        }}
                                    >
                                        (Manage class structure)
                                        {/* (Manage class structure and promotion policies) */}
                                    </Typography>
                                </Box>

                                <Typography
                                    variant="subtitle2"
                                    color="white"
                                    sx={{ opacity: 0.9, mt: 0.5 }}
                                >
                                    Total Groups: {currentGroups.length} • Total Classes: {Object.values(data.classes).reduce((sum, classes) => sum + classes.length, 0)}
                                </Typography>
                            </Box>
                        </Stack>
                    </Box>
                </>
            )}

            {/* Loading indicator */}
            {loading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                    <CircularProgress />
                </Box>
            )}

            {/* Hierarchical Table Component */}
            <HierarchyTable
                currentGroups={currentGroups}
                data={data}
                expandedGroups={expandedGroups}
                setExpandedGroups={setExpandedGroups}
                setSelections={setSelections}
                selections={selections}
                setCreateClassModal={setCreateClassModal}
                createClassModal={createClassModal}
                openEditModal={openEditModal}
                openDeleteModal={openDeleteModal}
                setCreateGroupModal={setCreateGroupModal}
                createGroupModal={createGroupModal}
                confirmationModal={confirmationModal}
            />

            {/* All Modals Component */}
            <HierarchyModals
                editModal={editModal}
                closeEditModal={closeEditModal}
                handleEditSave={handleEditSave}
                setEditModal={setEditModal}
                deleteModal={deleteModal}
                closeDeleteModal={closeDeleteModal}
                handleDeleteConfirm={handleDeleteConfirm}
                createGroupModal={createGroupModal}
                setCreateGroupModal={setCreateGroupModal}
                schoolId={schoolId}
                setSnackbar={setSnackbar}
                loadData={loadData}
                createClassModal={createClassModal}
                setCreateClassModal={setCreateClassModal}
                selections={selections}
                data={data}
                setData={setData}
                confirmationModal={confirmationModal}
                handleConfirmationYes={handleConfirmationYes}
                handleConfirmationNo={handleConfirmationNo}
                previewData={previewData}
                selectedGroups={selectedGroups}
                setSelectedGroups={setSelectedGroups}
            />

            {/* Snackbar for notifications */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbar.severity}
                    sx={{
                        width: '100%',
                        ...(snackbar.severity === 'success' && {
                            backgroundColor: '#4caf50',
                            color: 'white',
                            '& .MuiAlert-icon': {
                                color: 'white'
                            }
                        })
                    }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container >
    );
};

export default HierarchyManager;