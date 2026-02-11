// src/modules/assessments/basic-mr/utils/calculations.js
export const calculateAge = (dateOfBirth) => {
    const birthDate = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
};

export const calculateDomainProgress = (assessmentData, domainKey, items) => {
    const domainData = assessmentData[domainKey] || {};
    const totalItems = items.length;
    const completedItems = Object.keys(domainData).length;
    return { completed: completedItems, total: totalItems, percentage: (completedItems / totalItems) * 100 };
};

export const calculateDomainScore = (assessmentData, domainKey, items, maxScorePerItem = 5) => {
    const domainData = assessmentData[domainKey] || {};
    const scores = items.map(item => domainData[item.id] || 0);
    const totalScore = scores.reduce((sum, score) => sum + score, 0);
    const maxScore = items.length * maxScorePerItem;
    return {
        raw: totalScore,
        percentage: maxScore > 0 ? (totalScore / maxScore) * 100 : 0,
        maxScore,
        itemCount: items.length
    };
};

export const generateProgressReport = (childData, assessmentData) => {
    // Implementation for generating comprehensive progress reports
    return {
        childInfo: childData,
        assessmentProgress: assessmentData,
        generatedAt: new Date().toISOString()
    };
};

export const exportToPDF = (reportData) => {
    // Implementation using jsPDF or similar library
    console.log('Exporting to PDF:', reportData);
    // This would be implemented with a PDF generation library
};