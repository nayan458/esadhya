import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
import { API_URL } from '../config';
import authService from './authService';

let isRefreshing = false;
let timeoutId = null;
let handleUserActivity = null;

class TokenRefreshService {

    // Check if user should be logged out or token refreshed
    async validateAndRefreshToken() {
        const token = authService.getToken();

        if (!token) {
            return false;
        }

        try {
            const decoded = jwtDecode(token);
            const currentTime = Date.now();
            const expirationTime = decoded.exp * 1000;
            const issueTime = decoded.iat * 1000;

            const tokenLifetime = expirationTime - issueTime;
            const timeElapsed = currentTime - issueTime;
            const timeRemaining = expirationTime - currentTime;

            // If token has expired or about to expire (less than 30 seconds)
            if (timeRemaining < 30000) {
                console.log('Token expired or expiring soon');
                return false;
            }

            // If more than half the token lifetime has passed, refresh it
            if (timeElapsed > tokenLifetime / 2) {
                console.log('Token needs refresh');
                if (!isRefreshing) {
                    return await this.refreshToken();
                }
            }

            return true;
        } catch (error) {
            console.error('Error validating token:', error);
            return false;
        }
    }

    // Call backend refresh token API
    async refreshToken() {
        if (isRefreshing) {
            return false;
        }

        isRefreshing = true;
        const token = authService.getToken();

        try {
            const response = await axios.post(
                `${API_URL}/auth/authenticated/refresh-token`,
                null,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    withCredentials: true
                }
            );

            if (response.data && response.data.token) {
                const newToken = response.data.token;
                sessionStorage.setItem('accessToken', newToken);
                console.log('Token refreshed successfully');
                isRefreshing = false;
                return true;
            }

            isRefreshing = false;
            return false;
        } catch (error) {
            console.error('Token refresh failed:', error);
            isRefreshing = false;

            // If refresh fails with 401/403, logout user
            if (error.response?.status === 401 || error.response?.status === 403) {
                authService.logout();
                return false;
            }

            return false;
        }
    }

    // Track user activity
    trackUserActivity(timeoutDuration, timeoutAction) {
        const activityEvents = ['mousemove', 'click', 'keydown', 'scroll', 'touchstart'];

        handleUserActivity = () => {
            this.resetSessionTimeout(timeoutDuration, timeoutAction);
        };

        activityEvents.forEach((event) => {
            window.addEventListener(event, handleUserActivity, { passive: true });
        });

        this.resetSessionTimeout(timeoutDuration, timeoutAction);
    }

    // Reset timeout on user activity
    resetSessionTimeout(timeoutDuration, timeoutAction) {
        clearTimeout(timeoutId);

        // Validate and refresh token if needed
        this.validateAndRefreshToken().then((isValid) => {
            if (!isValid) {
                this.clearUserActivityTracking();
                timeoutAction();
                return;
            }
        });

        // Set new timeout
        timeoutId = setTimeout(() => {
            this.clearUserActivityTracking();
            timeoutAction();
        }, timeoutDuration);
    }

    // Clear activity tracking
    clearUserActivityTracking() {
        const activityEvents = ['mousemove', 'click', 'keydown', 'scroll', 'touchstart'];

        activityEvents.forEach((event) => {
            window.removeEventListener(event, handleUserActivity);
        });

        clearTimeout(timeoutId);
    }

    // Start session monitoring
    startSessionMonitoring(timeoutAction) {
        const token = authService.getToken();

        if (!token) {
            timeoutAction();
            return;
        }

        try {
            const decoded = jwtDecode(token);
            const sessionStartTime = new Date(decoded.iat * 1000);
            const sessionEndTime = new Date(decoded.exp * 1000);

            // Calculate idle timeout (token lifetime in milliseconds)
            const sessionTimeout = sessionEndTime.getTime() - sessionStartTime.getTime();

            console.log('Session monitoring started:', {
                startTime: sessionStartTime,
                endTime: sessionEndTime,
                timeout: sessionTimeout / 1000 / 60 + ' minutes'
            });

            this.trackUserActivity(sessionTimeout, timeoutAction);
        } catch (error) {
            console.error('Error starting session monitoring:', error);
            timeoutAction();
        }
    }
}

export default new TokenRefreshService();
