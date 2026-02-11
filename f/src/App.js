import React, { useEffect } from 'react';
import { CssBaseline } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { UserProvider } from './contexts/UserContext';
import { AuthProvider } from './contexts/AuthContext';
import { API_URL, FEATURE_FLAG } from './config';

const theme = createTheme({
  palette: {
    primary: {
      main: '#9E9E9E',
    },
    secondary: {
      main: '#f06d24',
    },
  },
  typography: {
    fontFamily: `'Roboto', sans-serif`,
  },
});

const App = () => {
  useEffect(() => {
    console.log('API_URL:', API_URL);
    console.log('FEATURE_FLAG:', FEATURE_FLAG);
  }, []);

  return (
    <BrowserRouter>
      <UserProvider>
        <AuthProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <AppRoutes />
          </ThemeProvider>
        </AuthProvider>
      </UserProvider>
    </BrowserRouter>
  );
};

export default App;
