import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';
import axios from 'axios';
import { API_URL } from '../config';
import { useUser } from './UserContext';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  const { clearSelectedUser } = useUser();

  // Fetch school logo separately
  const fetchSchoolLogo = async (id) => {
    if (!id) return null;
    try {
      const response = await axios.get(
        `${API_URL}/api/school-registration/${id}/logo`,
        {
          responseType: 'blob',
          validateStatus: (status) => status < 500
        }
      );

      if (response.status === 200 && response.data) {
        const blob = response.data;

        // Case 1: backend returns "application/json" but body is actually a data URL string
        if (blob.type && blob.type.includes('application/json')) {
          try {
            const text = (await blob.text()).trim();

            // If it's already a data URL string, parse it directly
            if (text.startsWith('data:')) {
              const match = text.match(/^data:(.+?);base64,(.+)$/);
              if (match) {
                return {
                  schoolLogoDataUrl: text,
                  schoolLogoBase64: match[2],
                  schoolLogoContentType: match[1],
                };
              }
              return null;
            }

            // Otherwise, assume proper JSON with base64 + contentType
            const json = JSON.parse(text);

            const base64 =
              (json.schoolLogoBase64 ||
                json.logoBase64 ||
                json.base64 ||
                '').replace(/\s/g, '');

            const contentType =
              json.schoolLogoContentType ||
              json.contentType ||
              'image/png';

            if (base64) {
              const dataUrl = `data:${contentType};base64,${base64}`;
              return {
                schoolLogoDataUrl: dataUrl,
                schoolLogoBase64: base64,
                schoolLogoContentType: contentType,
              };
            }
          } catch (e) {
            console.error('Error parsing school logo JSON payload:', e);
            return null;
          }
        }

        // Case 2: backend returns raw image blob
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            const dataUrl = reader.result;
            const match = String(dataUrl).match(/^data:(.+?);base64,(.+)$/);
            if (match) {
              resolve({
                schoolLogoDataUrl: dataUrl,
                schoolLogoBase64: match[2],
                schoolLogoContentType: match[1]
              });
            } else {
              resolve(null);
            }
          };
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
      }
      return null;
    } catch (error) {
      console.error('Error fetching school logo:', error);
      return null;
    }
  }

  // Fetch profile data from API
  const fetchProfileData = async (username) => {
    if (!username) return null;

    try {
      // Try User API first
      try {
        const response = await axios.get(`${API_URL}/api/user/username/${username}`);

        if (response.data?.data) {
          const userData = response.data.data;

          console.log(userData, 'USER_DATA_FROM_AuthContext');


          let profileImage = userData.profilePicBase64 || userData.profile_pic_base64;
          if (profileImage && !profileImage.startsWith('data:')) {
            profileImage = `data:image/png;base64,${profileImage}`;
          }

          // Fetch school logo if schoolId exists
          let logoData = null;
          if (userData.schoolId) {
            logoData = await fetchSchoolLogo(userData.schoolId);
          }

          return {
            ...userData,
            ...logoData,
            userType: 'USER',
            displayName: userData.fullName || userData.full_name,
            profileImage: profileImage
          };
        }
      } catch (userError) {
        // If not found in User, try School
        if (userError.response?.status === 404) {
          const schoolResponse = await axios.get(
            `${API_URL}/api/school-registration/search/username/${username}`
          );

          if (schoolResponse.data) {
            const schoolData = schoolResponse.data;

            console.log(schoolData, 'ADMIN_DATA_FROM_AuthContext');

            let profileImage = schoolData.adminProfilePicBase64;
            if (profileImage && !profileImage.startsWith('data:')) {
              const contentType = schoolData.adminProfilePicContentType || 'image/png';
              profileImage = `data:${contentType};base64,${profileImage}`;
            }

            // Fetch school logo using school's own ID
            let logoData = null;
            if (schoolData.id) {
              logoData = await fetchSchoolLogo(schoolData.id);
            }

            return {
              ...schoolData,
              ...logoData,
              userType: 'SCHOOL',
              displayName: schoolData.adminName || schoolData.schoolName,
              profileImage: profileImage
            };
          }
        }
      }

      return null;
    } catch (error) {
      console.error('Error fetching profile data:', error);
      return null;
    }
  };

  const refreshProfileData = async () => {
    if (!user?.username) {
      console.error('No user logged in to refresh profile');
      return;
    }

    try {
      console.log('Refreshing profile data for:', user.username);
      const profile = await fetchProfileData(user.username);

      if (profile) {
        setProfileData(profile);
        console.log('Profile data refreshed successfully:', profile);
      }
    } catch (error) {
      console.error('Error refreshing profile data:', error);
    }
  };

  // Initialize on mount - decode token
  useEffect(() => {
    const initAuth = async () => {
      const currentUser = authService.getCurrentUser();

      if (currentUser && authService.isAuthenticated()) {
        setUser(currentUser);

        // Fetch profile data
        const profile = await fetchProfileData(currentUser.username);
        setProfileData(profile);
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = async (username, password) => {
    const result = await authService.login(username, password);
    if (result.success) {
      setUser(result.user);

      // Fetch profile data after login
      const profile = await fetchProfileData(result.user.username);
      setProfileData(profile);
    }
    return result;
  };

  const otpLogin = async (identifier, otp) => {
    const result = await authService.otpLogin(identifier, otp);
    if (result.success) {
      setUser(result.user);

      // Fetch profile data after login
      const profile = await fetchProfileData(result.user.username);
      setProfileData(profile);
    }
    return result;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setProfileData(null);
    clearSelectedUser();
  };

  const hasRole = (role) => {
    return authService.hasRole(role);
  };

  const hasAnyRole = (roles) => {
    return authService.hasAnyRole(roles);
  };

  const getRoleDisplayName = (role) => {
    return authService.getRoleDisplayName(role);
  };

  const value = {
    user,
    profileData,
    login,
    otpLogin,
    logout,
    refreshProfileData,
    isAuthenticated: authService.isAuthenticated(),
    hasRole,
    hasAnyRole,
    getRoleDisplayName,
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
