// src/modules/assessments/basic-mr/BasicMRModule.js
import React, { useState } from 'react';
import { Box } from '@mui/material';
import { BasicMRProvider } from '../contexts/BasicMRContext';
import BasicMRDashboard from '../components/BasicMRDashboard';
import BasicMRAssessment from '../components/BasicMRAssessment';
import BasicMRReports from '../components/BasicMRReports';

const BasicMRModule = () => {
    const [currentView, setCurrentView] = useState('dashboard');

    const renderCurrentView = () => {
        switch (currentView) {
            case 'assessment':
                return (
                    <BasicMRAssessment
                        onBack={() => setCurrentView('dashboard')}
                    />
                );
            case 'reports':
                return (
                    <BasicMRReports
                        onBack={() => setCurrentView('dashboard')}
                    />
                );
            default:
                return (
                    <BasicMRDashboard
                        onStartAssessment={() => setCurrentView('assessment')}
                        onViewReports={() => setCurrentView('reports')}
                    />
                );
        }
    };

    return (
        <BasicMRProvider>
            <Box sx={{ p: 0 }}>
                {renderCurrentView()}
            </Box>
        </BasicMRProvider>
    );
};

export default BasicMRModule;