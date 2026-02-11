// src/modules/assessments/basic-mr/contexts/BasicMRContext.js
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useUser } from '../../../../contexts/UserContext';

const BasicMRContext = createContext();

const initialState = {
    assessments: {},
    currentAssessment: 'baseline', // baseline, first, second, third
    currentDomain: 'motor',
    currentPart: 'A', // A or B
};

const basicMRReducer = (state, action) => {
    switch (action.type) {
        case 'UPDATE_ASSESSMENT':
            const updatedAssessments = {
                ...state.assessments,
                [action.payload.childId]: {
                    ...state.assessments[action.payload.childId],
                    [action.payload.assessmentType]: {
                        ...state.assessments[action.payload.childId]?.[action.payload.assessmentType],
                        [action.payload.domain]: action.payload.data,
                        lastModified: new Date().toISOString()
                    }
                }
            };
            localStorage.setItem('basicMR_assessments', JSON.stringify(updatedAssessments));
            return { ...state, assessments: updatedAssessments };

        case 'SET_CURRENT_ASSESSMENT':
            return { ...state, currentAssessment: action.payload };

        case 'SET_CURRENT_DOMAIN':
            return { ...state, currentDomain: action.payload };

        case 'SET_CURRENT_PART':
            return { ...state, currentPart: action.payload };

        case 'LOAD_ASSESSMENTS':
            return { ...state, assessments: action.payload };

        case 'DELETE_ASSESSMENT':
            const filteredAssessments = { ...state.assessments };
            delete filteredAssessments[action.payload.childId];
            localStorage.setItem('basicMR_assessments', JSON.stringify(filteredAssessments));
            return { ...state, assessments: filteredAssessments };

        default:
            return state;
    }
};

export const BasicMRProvider = ({ children }) => {
    const [state, dispatch] = useReducer(basicMRReducer, initialState);

    useEffect(() => {
        // Load assessments from localStorage on mount
        const storedAssessments = JSON.parse(localStorage.getItem('basicMR_assessments') || '{}');
        dispatch({ type: 'LOAD_ASSESSMENTS', payload: storedAssessments });
    }, []);

    return (
        <BasicMRContext.Provider value={{ state, dispatch }}>
            {children}
        </BasicMRContext.Provider>
    );
};

export const useBasicMR = () => {
    const context = useContext(BasicMRContext);
    if (!context) {
        throw new Error('useBasicMR must be used within a BasicMRProvider');
    }
    return context;
};
