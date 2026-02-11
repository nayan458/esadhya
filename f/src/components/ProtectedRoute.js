import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Box, CircularProgress } from '@mui/material';

// DEMO MODE FLAG - Set to true to disable all protection
const DEMO_MODE = false;

// Standard Protected Route - requires authentication only
export const ProtectedRoute = ({ children }) => {
  // Always call useAuth at the top (before any conditions)
  const { isAuthenticated, loading } = useAuth();

  // Check demo mode AFTER calling hooks
  if (DEMO_MODE) {
    return children;
  }

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh'
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Role-Based Protected Route - requires specific role
export const RoleProtectedRoute = ({ children, allowedRoles }) => {
  // Always call useAuth at the top (before any conditions)
  const { isAuthenticated, hasAnyRole, loading } = useAuth();
  
  // Check demo mode AFTER calling hooks
  if (DEMO_MODE) {
    return children;
  }

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh'
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!hasAnyRole(allowedRoles)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};
