import React from 'react';
import {
    Paper,
    Typography,
    Box,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Collapse,
    Chip,
    IconButton
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddIcon from '@mui/icons-material/Add';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const HierarchyTable = ({
    currentGroups,
    data,
    expandedGroups,
    setExpandedGroups,
    setSelections,
    selections,
    setCreateClassModal,
    createClassModal,
    openEditModal,
    openDeleteModal,
    setCreateGroupModal,
    createGroupModal,
    confirmationModal
}) => {
    return (
        <>
            {/* Show table for "No" option - allows users to create their own groups */}
            {!confirmationModal.open && (
                <TableContainer component={Paper} elevation={0} sx={{
                    borderRadius: 4,
                    bgcolor: 'rgba(255,255,255,0.8)',
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.3)'
                }}>
                    <Box sx={{ p: 3, borderBottom: '1px solid rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="h5" fontWeight="700" sx={{ color: '#333' }}>
                            Class Hierarchy Management
                        </Typography>
                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={() => setCreateGroupModal({ ...createGroupModal, open: true })}
                            sx={{
                                background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                                color: 'white',
                                textTransform: 'none',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #c14f8a, #f37a3f)',
                                }
                            }}
                        >
                            Add Group
                        </Button>
                    </Box>

                    {/* Show empty state or table based on whether groups exist */}
                    {currentGroups.length === 0 ? (
                        <Box sx={{ p: 8, textAlign: 'center' }}>
                            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                                No groups created yet.
                            </Typography>
                            <Button
                                variant="outlined"
                                startIcon={<AddIcon />}
                                onClick={() => setCreateGroupModal({ ...createGroupModal, open: true })}
                                sx={{
                                    borderColor: '#667eea',
                                    color: '#333333',
                                    textTransform: 'none',
                                    px: 3,
                                    '&:hover': {
                                        borderColor: '#764ba2',
                                        bgcolor: 'rgba(102, 126, 234, 0.05)',
                                    }
                                }}
                            >
                                Create Your First Group
                            </Button>
                        </Box>
                    ) : (
                        <Table>
                            <TableHead>
                                <TableRow sx={{ bgcolor: 'rgba(102, 126, 234, 0.05)' }}>
                                    <TableCell sx={{ width: 50 }} />
                                    <TableCell sx={{ fontWeight: 600, color: '#6B7A90' }}>Name</TableCell>
                                    <TableCell sx={{ fontWeight: 600, color: '#6B7A90' }}>Age Range</TableCell>
                                    <TableCell sx={{ fontWeight: 600, color: '#6B7A90' }}>Details</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 600, color: '#6B7A90' }}>Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {currentGroups.map((group) => {
                                    const isExpanded = expandedGroups[group.id] || false;
                                    const groupClasses = data.classes[group.id] || [];

                                    return (
                                        <React.Fragment key={group.id}>
                                            {/* Group Row */}
                                            <TableRow
                                                sx={{
                                                    '&:hover': { bgcolor: 'rgba(102, 126, 234, 0.02)' },
                                                    bgcolor: isExpanded ? 'rgba(102, 126, 234, 0.05)' : 'transparent'
                                                }}
                                            >
                                                <TableCell>
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => setExpandedGroups(prev => ({
                                                            ...prev,
                                                            [group.id]: !prev[group.id]
                                                        }))}
                                                        disabled={groupClasses.length === 0}
                                                    >
                                                        {groupClasses.length > 0 && (
                                                            isExpanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />
                                                        )}
                                                    </IconButton>
                                                </TableCell>
                                                <TableCell>
                                                    <Typography fontWeight="600" sx={{ color: '#333' }}>
                                                        {group.name}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {group.fromAge || 0} - {group.toAge || 0} years
                                                    </Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {groupClasses.length} Class{groupClasses.length !== 1 ? 'es' : ''}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell align="right">
                                                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                                                        <Button
                                                            size="small"
                                                            startIcon={<AddIcon />}
                                                            onClick={() => {
                                                                setSelections({ ...selections, group: group.id });
                                                                setCreateClassModal({ ...createClassModal, open: true });
                                                            }}
                                                            sx={{
                                                                textTransform: 'none',
                                                                color: '#667eea',
                                                                '&:hover': { bgcolor: 'rgba(102, 126, 234, 0.1)' }
                                                            }}
                                                        >
                                                            Add Class
                                                        </Button>
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => openEditModal('group', group.id, group.name, group.fromAge, group.toAge)}
                                                            sx={{ color: '#667eea' }}
                                                        >
                                                            <EditIcon fontSize="small" />
                                                        </IconButton>
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => openDeleteModal('group', group.id, group.name)}
                                                            sx={{ color: '#f44336' }}
                                                        >
                                                            <DeleteOutlineIcon fontSize="small" />
                                                        </IconButton>
                                                    </Box>
                                                </TableCell>
                                            </TableRow>

                                            {/* Expandable Classes Section */}
                                            <TableRow>
                                                <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={5}>
                                                    <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                                                        <Box sx={{ margin: 2, ml: 6 }}>
                                                            {groupClasses.length === 0 ? (
                                                                <Typography variant="body2" color="text.secondary" sx={{ py: 2, fontStyle: 'italic' }}>
                                                                    No classes in this group yet.
                                                                </Typography>
                                                            ) : (
                                                                <Table size="small">
                                                                    <TableHead>
                                                                        <TableRow>
                                                                            <TableCell sx={{ fontWeight: 600, color: '#764ba2' }}>Class Name</TableCell>
                                                                            <TableCell sx={{ fontWeight: 600, color: '#764ba2' }}>Age Range</TableCell>
                                                                            <TableCell sx={{ fontWeight: 600, color: '#764ba2' }}>Duration(Years)</TableCell>
                                                                            <TableCell sx={{ fontWeight: 600, color: '#764ba2' }}>Sections</TableCell>
                                                                            <TableCell align="right" sx={{ fontWeight: 600, color: '#764ba2' }}>Actions</TableCell>
                                                                        </TableRow>
                                                                    </TableHead>
                                                                    <TableBody>
                                                                        {groupClasses.map((cls) => {
                                                                            const classSections = data.sections[cls.id] || [];

                                                                            return (
                                                                                <TableRow key={cls.id} sx={{ '&:hover': { bgcolor: 'rgba(118, 75, 162, 0.02)' } }}>
                                                                                    <TableCell>
                                                                                        <Typography variant="body2" fontWeight="500">
                                                                                            {cls.name}
                                                                                        </Typography>
                                                                                    </TableCell>
                                                                                    <TableCell>
                                                                                        <Typography variant="body2" color="text.secondary">
                                                                                            {cls.fromAge || 0} - {cls.toAge || 0} years
                                                                                        </Typography>
                                                                                    </TableCell>
                                                                                    <TableCell>
                                                                                        <Typography variant="body2" color="text.secondary">
                                                                                            {cls.classDuration || 'N/A'}
                                                                                        </Typography>
                                                                                    </TableCell>
                                                                                    <TableCell>
                                                                                        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                                                                                            {classSections.length > 0 ? (
                                                                                                classSections.map((section) => (
                                                                                                    <Chip
                                                                                                        key={section.id}
                                                                                                        label={section.name}
                                                                                                        size="small"
                                                                                                        sx={{
                                                                                                            height: 24,
                                                                                                            bgcolor: 'rgba(118, 75, 162, 0.1)',
                                                                                                            color: '#764ba2',
                                                                                                            fontWeight: 500
                                                                                                        }}
                                                                                                    />
                                                                                                ))
                                                                                            ) : (
                                                                                                <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                                                                                                    No sections
                                                                                                </Typography>
                                                                                            )}
                                                                                        </Box>
                                                                                    </TableCell>
                                                                                    <TableCell align="right">
                                                                                        <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'flex-end' }}>
                                                                                            <IconButton
                                                                                                size="small"
                                                                                                onClick={() => openEditModal('class', cls.id, cls.name, cls.fromAge, cls.toAge, cls.classDuration, group.id)}
                                                                                                sx={{ color: '#764ba2' }}
                                                                                            >
                                                                                                <EditIcon fontSize="small" />
                                                                                            </IconButton>
                                                                                            <IconButton
                                                                                                size="small"
                                                                                                onClick={() => openDeleteModal('class', cls.id, cls.name, group.id)}
                                                                                                sx={{ color: '#f44336' }}
                                                                                            >
                                                                                                <DeleteOutlineIcon fontSize="small" />
                                                                                            </IconButton>
                                                                                        </Box>
                                                                                    </TableCell>
                                                                                </TableRow>
                                                                            );
                                                                        })}
                                                                    </TableBody>
                                                                </Table>
                                                            )}
                                                        </Box>
                                                    </Collapse>
                                                </TableCell>
                                            </TableRow>
                                        </React.Fragment>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    )}
                </TableContainer>
            )}
        </>
    );
};

export default HierarchyTable;