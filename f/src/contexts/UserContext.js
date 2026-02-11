import React, { createContext, useContext, useState, useEffect } from 'react';

// Create context
const UserContext = createContext();

// Custom hook for easy access
export const useUser = () => useContext(UserContext);

// Provider component
export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null); // New state for selected user

    // Load user from sessionStorage on mount
    useEffect(() => {
        const storedUser = sessionStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        // Load selected user from sessionStorage
        const storedSelectedUser = sessionStorage.getItem('selectedUser');
        if (storedSelectedUser) {
            setSelectedUser(JSON.parse(storedSelectedUser));
        }
    }, []);

    // Save user to sessionStorage when changed
    useEffect(() => {
        if (user) {
            sessionStorage.setItem('user', JSON.stringify(user));
        } else {
            sessionStorage.removeItem('user');
        }
    }, [user]);

    // Save selected user to sessionStorage when changed
    useEffect(() => {
        if (selectedUser) {
            sessionStorage.setItem('selectedUser', JSON.stringify(selectedUser));
        } else {
            sessionStorage.removeItem('selectedUser');
        }
    }, [selectedUser]);

    // Method to select a user
    const selectUser = (userData) => {
        setSelectedUser(userData);
    };

    // Method to clear selected user
    const clearSelectedUser = () => {
        setSelectedUser(null);
    };

    return (
        <UserContext.Provider value={{
            user,
            setUser,
            selectedUser,
            setSelectedUser,
            selectUser,
            clearSelectedUser
        }}>
            {children}
        </UserContext.Provider>
    );
};
