import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { API_URL } from '../config';

class AuthService {

  async login(username, password) {
    try {
      const params = new URLSearchParams();
      params.append('username', username);
      params.append('password', password);

      const response = await axios.post(
        `${API_URL}/auth/login`,
        params,
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          withCredentials: true
        }
      );

      if (response.data && response.data.data && response.data.data.token) {
        const token = response.data.data.token;
        const modules = response.data.data.modules || [];

        // Store token
        sessionStorage.setItem('accessToken', token);

        // Store modules
        sessionStorage.setItem('userModules', JSON.stringify(modules));

        const decoded = jwtDecode(token);
        const userInfo = {
          username: decoded.user,
          roles: decoded.role || [],
          modules: modules  // Include modules in returned user info
        };

        return {
          success: true,
          user: userInfo,
          message: response.data.message
        };
      }

      return {
        success: false,
        message: 'Invalid response from server'
      };
    } catch (error) {
      console.error('Login error:', error);

      let errorMessage = 'Login failed';

      if (error.response?.data) {
        const errorData = error.response.data;

        if (errorData.error_message) {
          errorMessage = errorData.error_message;
        } else if (errorData.message) {
          errorMessage = errorData.message;
        } else if (typeof errorData === 'string') {
          errorMessage = errorData;
        }
      }

      return {
        success: false,
        message: errorMessage
      };
    }
  }

  async otpLogin(identifier, otp) {
    try {
      const response = await axios.post(
        `${API_URL}/api/auth/otp/login`,
        { identifier, otp },
        {
          headers: {
            'Content-Type': 'application/json'
          },
          withCredentials: true
        }
      );

      if (response.data && response.data['http-status'] === 'OK' && response.data.data && response.data.data.token) {
        const token = response.data.data.token;
        const modules = response.data.data.modules || [];

        sessionStorage.setItem('accessToken', token);
        sessionStorage.setItem('userModules', JSON.stringify(modules)); // ✅ Store modules

        const decoded = jwtDecode(token);
        const userInfo = {
          username: decoded.user,
          roles: decoded.role || [],
          modules: modules
        };

        return {
          success: true,
          user: userInfo,
          message: response.data.message || 'Login successful'
        };
      }

      return {
        success: false,
        message: 'Invalid response from server'
      };
    } catch (error) {
      console.error('OTP Login error:', error);
      return {
        success: false,
        message: error.response?.data?.message || error.response?.data || 'OTP verification failed'
      };
    }
  }

  logout() {
    // ✅ Only remove token (no user or profileData)
    sessionStorage.removeItem('accessToken');
    sessionStorage.removeItem('userModules');
  }

  getToken() {
    return sessionStorage.getItem('accessToken');
  }

  // ✅ NEW: Decode token to get current user
  getCurrentUser() {
    const token = this.getToken();
    if (!token) return null;

    try {
      const decoded = jwtDecode(token);
      return {
        username: decoded.user,
        roles: decoded.role || []
      };
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }

  isAuthenticated() {
    const token = this.getToken();
    if (!token) return false;

    try {
      const decoded = jwtDecode(token);
      // Check expiration (exp is in seconds, Date.now() is in milliseconds)
      if (decoded.exp * 1000 < Date.now()) {
        this.logout();
        return false;
      }
      return true;
    } catch (error) {
      return false;
    }
  }

  hasRole(requiredRole) {
    const user = this.getCurrentUser();
    if (!user || !user.roles) return false;
    return user.roles.includes(requiredRole);
  }

  hasAnyRole(requiredRoles) {
    const user = this.getCurrentUser();
    if (!user || !user.roles) return false;
    return requiredRoles.some(role => user.roles.includes(role));
  }

  getUserFromToken() {
    const token = this.getToken();
    if (!token) return null;

    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));

      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }

  getRoleDisplayName(role) {
    const roleMap = {
      'SPECIAL_EDUCATOR': 'Special Educator',
      'MEDICAL_OFFICER': 'Medical Officer',
      'ADMIN': 'Administrator',
      'SUPER_ADMIN': 'Super Administrator',
      'TEACHER': 'Teacher',
      'PRINCIPAL': 'Principal',
      'SPEECH_THERAPIST': 'Speech Therapist',
      'OCCUPATIONAL_THERAPIST': 'Occupational Therapist'
    };
    return roleMap[role] || role;
  }
}

export default new AuthService();
