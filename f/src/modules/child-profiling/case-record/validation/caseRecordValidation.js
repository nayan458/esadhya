// src/validation/caseRecordValidation.js

// ==================== UTILITY FUNCTIONS ====================

/**
 * Validates a single value based on field name and type
 */
const validateValue = (fieldName, value) => {
    if (value === undefined || value === null) return "This field is required";
    if (typeof value === 'string' && value.trim() === "") return "This field is required";

    const stringValue = String(value).trim();
    const lowercaseName = fieldName.toLowerCase();

    // Name validation
    if (lowercaseName.includes("name") && !lowercaseName.includes("filename")) {
        if (!/^[A-Za-z\s\.\-']+$/.test(stringValue)) {
            return "Only alphabetic characters, spaces, dots, hyphens, and apostrophes are allowed";
        }
        if (stringValue.length < 2) {
            return "Name must be at least 2 characters long";
        }
    }

    // Age validation - EXCLUDE language fields
    if ((lowercaseName.endsWith("age") || /\bage\b/.test(lowercaseName)) &&
        !lowercaseName.includes("language")) {  // Add this condition
        if (!/^\d+$/.test(stringValue)) return "Only whole numbers allowed";
        const age = parseInt(stringValue, 10);
        if (age < 0 || age > 120) return "Age must be between 0 and 120";
    }

    // Date validation
    if (lowercaseName.includes("date")) {
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateRegex.test(stringValue)) return "Date must be in YYYY-MM-DD format";
        const date = new Date(stringValue);
        if (isNaN(date.getTime())) return "Invalid date";
        if (date > new Date()) return "Date cannot be in the future";
    }

    // Registration number validation
    if (lowercaseName.includes("registration") || lowercaseName.includes("regno") || lowercaseName.includes("reg")) {
        if (!/^[A-Za-z0-9\-_\/]+$/.test(stringValue)) {
            return "Invalid registration format. Only alphanumeric characters, hyphens, underscores, and slashes allowed";
        }
    }

    // Address validation
    if (lowercaseName.includes("address")) {
        if (stringValue.length < 10) return "Address must be at least 10 characters long";
    }

    // Array validation
    if (Array.isArray(value)) {
        if (value.length === 0) return "At least one item must be selected";
        return null;
    }

    return null;
};

/**
 * Validates nested remarks fields
 */
const validateRemarksField = (fieldName, value, remarksField, remarksValue) => {
    const errors = [];
    const mainFieldError = validateValue(fieldName, value);
    if (mainFieldError) errors.push(`${fieldName}: ${mainFieldError}`);

    // If main field has value, remarks should also have value
    if (value && value !== '' && (!remarksValue || remarksValue.trim() === '')) {
        errors.push(`${remarksField}: Remarks are required when ${fieldName} is provided`);
    }

    return errors;
};

// ==================== SECTION VALIDATION FUNCTIONS ====================

/**
 * Validates Identification Section
 */
const validateIdentificationSection = (identification) => {
    const errors = [];
    const requiredFields = [
        'informant',
        'education',
        'refBy',
        'occupation',
        'languagespoken'
    ];

    requiredFields.forEach(field => {
        const error = validateValue(field, identification[field]);
        if (error) {
            errors.push(`${field}: ${error}`);
        }
    });

    // Validate assessment date
    const dateError = validateValue('assessmentdate', identification.assessmentdate);
    if (dateError) errors.push(`assessmentdate: ${dateError}`);

    return errors;
};

/**
 * Validates Demographics Section
 */
const validateDemographicsSection = (demographics) => {
    const errors = [];
    const requiredFields = [
        'fathername',
        'mothername',
        'localaddress'
    ];

    requiredFields.forEach(field => {
        const error = validateValue(field, demographics[field]);
        if (error) {
            errors.push(`${field}: ${error}`);
        }
    });

    // Validate optional but important fields
    if (demographics.permannentaddress) {
        const addressError = validateValue('permannentaddress', demographics.permannentaddress);
        if (addressError) errors.push(`permannentaddress: ${addressError}`);
    }

    return errors;
};

/**
 * Validates Case History Section
 */
const validateCaseHistorySection = (caseHistory) => {
    const errors = [];

    // Purpose of Visit is required (array)
    if (!caseHistory.purposeOfVisit || caseHistory.purposeOfVisit.length === 0) {
        errors.push('purposeOfVisit: At least one purpose must be selected');
    } else {
        caseHistory.purposeOfVisit.forEach((purpose, index) => {
            const error = validateValue(`purposeOfVisit[${index}]`, purpose);
            if (error) errors.push(`purposeOfVisit[${index}]: ${error}`);
        });
    }

    // If "Others" is selected in purpose, other field must be filled
    if (caseHistory.purposeOfVisit && caseHistory.purposeOfVisit.includes('Others (Specify)')) {
        if (!caseHistory.purposeOfVisitOther || caseHistory.purposeOfVisitOther.trim() === '') {
            errors.push('purposeOfVisitOther: Please specify other purpose');
        }
    }

    // Previous consultations validation
    if (!caseHistory.previousConsultationsTaken) {
        errors.push('previousConsultationsTaken: This field is required');
    } else if (caseHistory.previousConsultationsTaken === 'Yes') {
        // If yes, consultation nature and name are required
        if (!caseHistory.consultationNature) {
            errors.push('consultationNature: This field is required when previous consultations were taken');
        }
        if (!caseHistory.consultationName) {
            errors.push('consultationName: This field is required when previous consultations were taken');
        }

        // If "Others" is selected, other field must be filled
        if (caseHistory.consultationName === 'Others (Specify)' &&
            (!caseHistory.consultationNameOther || caseHistory.consultationNameOther.trim() === '')) {
            errors.push('consultationNameOther: Please specify other consultation name');
        }
    }

    // Presenting complaints table validation
    if (caseHistory.presentingComplaintsTable && caseHistory.presentingComplaintsTable.length > 0) {
        caseHistory.presentingComplaintsTable.forEach((complaint, index) => {
            if (!complaint.verbatim || complaint.verbatim.trim() === '') {
                errors.push(`presentingComplaintsTable[${index}].verbatim: Complaint description is required`);
            }
        });
    }

    // History of present condition validation
    if (!caseHistory.historyOfPresentCondition || caseHistory.historyOfPresentCondition.trim() === '') {
        errors.push('historyOfPresentCondition: This field is required');
    } else if (caseHistory.historyOfPresentCondition.trim().length < 20) {
        errors.push('historyOfPresentCondition: Please provide more details (minimum 20 characters)');
    }

    return errors;
};

/**
 * Validates Medical & Developmental History Section
 */
const validateMedicalDevelopmentalSection = (medicalDevelopmental) => {
    const errors = [];

    // Required fields for medical history
    const requiredFields = [
        'pregnancyType',
        'term',
        'deliveryTypeDetailed',
        'birthCry'
    ];

    requiredFields.forEach(field => {
        const error = validateValue(field, medicalDevelopmental[field]);
        if (error) errors.push(`${field}: ${error}`);
    });

    // Validate age at conception if provided
    if (medicalDevelopmental.ageAtConception) {
        const ageError = validateValue('ageAtConception', medicalDevelopmental.ageAtConception);
        if (ageError) errors.push(`ageAtConception: ${ageError}`);
    }

    // Validate remarks fields for yes/no questions
    const yesNoFieldsWithRemarks = [
        { field: 'chromosomalAberrations', remarks: 'chromosomalAberrationsDesc' },
        { field: 'geneticAberrations', remarks: 'geneticAberrationsDesc' },
        { field: 'consanguinity', remarks: 'consanguinityDesc' },
        { field: 'rhIncompatibility', remarks: 'rhIncompatibilityDesc' },
        { field: 'hypertension', remarks: '' },
        { field: 'diabetes', remarks: '' },
        { field: 'psychologicalTrauma', remarks: '' },
    ];

    yesNoFieldsWithRemarks.forEach(({ field, remarks }) => {
        if (medicalDevelopmental[field] === 'Yes') {
            if (remarks && (!medicalDevelopmental[remarks] || medicalDevelopmental[remarks].trim() === '')) {
                errors.push(`${remarks}: Description is required when ${field} is "Yes"`);
            }
        }
    });

    // Validate developmental milestones
    const developmentalFields = [
        'headControl', 'rolling', 'independentSitting', 'crawling', 'walking',
        'babbling', 'firstWords', 'twoWordPhrases', 'sentenceFormation'
    ];

    developmentalFields.forEach(field => {
        if (medicalDevelopmental[field]) {
            const remarksField = `${field}Remarks`;
            if (medicalDevelopmental[field] !== 'Not Known' &&
                (!medicalDevelopmental[remarksField] || medicalDevelopmental[remarksField].trim() === '')) {
                errors.push(`${remarksField}: Remarks are required for developmental milestone`);
            }
        }
    });

    // Validate pedigree chart if uploaded
    if (medicalDevelopmental.pedigreeChart) {
        // Validate file type
        const allowedTypes = ['image/jpeg', 'image/jpg', 'application/pdf'];
        const fileType = medicalDevelopmental.pedigreeChartType;

        if (!fileType || !allowedTypes.some(type => fileType.includes(type))) {
            errors.push('pedigreeChart: Only JPG, JPEG, and PDF files are allowed');
        }

        // Validate file size (10MB max)
        const maxSize = 10 * 1024 * 1024; // 10MB in bytes
        if (medicalDevelopmental.pedigreeChartSize > maxSize) {
            errors.push('pedigreeChart: File size must be less than 10MB');
        }

        // Validate base64 string
        if (medicalDevelopmental.pedigreeChart) {
            try {
                // Check if it's a valid base64 string
                if (!/^[A-Za-z0-9+/]+=*$/.test(medicalDevelopmental.pedigreeChart)) {
                    errors.push('pedigreeChart: Invalid file format');
                }
            } catch (error) {
                errors.push('pedigreeChart: Invalid file data');
            }
        }
    }

    return errors;
};

/**
 * Validates Social & Environmental History Section
 */
const validateSocialEnvironmentalSection = (socialEnvironmental) => {
    const errors = [];

    // ================= REQUIRED FIELDS =================
    const requiredFields = [
        'typeOfFamily',
        'familyHistoryDelayDisability',
        'educationalHistory'
    ];

    requiredFields.forEach(field => {
        const error = validateValue(field, socialEnvironmental[field]);
        if (error) errors.push(`${field}: ${error}`);
    });

    // ================= CONDITIONAL: TYPE OF FAMILY =================
    if (
        socialEnvironmental.typeOfFamily === 'Others' &&
        (!socialEnvironmental.typeOfFamilyOthers ||
            socialEnvironmental.typeOfFamilyOthers.trim().length < 3)
    ) {
        errors.push('typeOfFamilyOthers: Please specify type of family (minimum 3 characters)');
    }

    // ================= CONDITIONAL: FAMILY HISTORY =================
    if (socialEnvironmental.familyHistoryDelayDisability === 'Yes') {
        const familyConditionFields = [
            'familyAutism',
            'familyHearingProblems',
            'familyLearningDisabilities',
            'familyLocomotorProblems',
            'familyIntellectualDisability',
            'familyMentalIllness',
            'familySeizures',
            'familySpeechProblems',
            'familyVisualProblems'
        ];

        const hasAnyCondition = familyConditionFields.some(
            field => socialEnvironmental[field] === 'Yes'
        );

        if (!hasAnyCondition) {
            errors.push(
                'familyHistoryDelayDisability: Select at least one family condition when history is present'
            );
        }
    }

    // ================= CONDITIONAL: SCHOOL HISTORY =================
    if (socialEnvironmental.educationalHistory === 'Applicable') {

        if (!socialEnvironmental.typeOfSchooling) {
            errors.push('typeOfSchooling: Required when educational history is applicable');
        }

        if (!socialEnvironmental.overallAcademicPerformance) {
            errors.push('overallAcademicPerformance: Required when educational history is applicable');
        }

        if (!socialEnvironmental.ageOfAdmission) {
            errors.push('ageOfAdmission: Age of admission is required');
        } else if (!/^\d+(\.\d+)?$/.test(socialEnvironmental.ageOfAdmission)) {
            errors.push('ageOfAdmission: Age must be a number (e.g., 5 or 5.5)');
        }

        if (
            socialEnvironmental.discontinuedSchooling === 'Yes' &&
            (!socialEnvironmental.reasonDiscontinuing ||
                socialEnvironmental.reasonDiscontinuing.trim().length < 5)
        ) {
            errors.push('reasonDiscontinuing: Please specify reason for discontinuing schooling');
        }
    }

    // ================= CONDITIONAL: NEIGHBORHOOD ISSUES =================
    if (
        socialEnvironmental.negativeNeighborhoodIssues === 'Yes' &&
        (!socialEnvironmental.negativeNeighborhoodIssuesRemarks ||
            socialEnvironmental.negativeNeighborhoodIssuesRemarks.trim().length < 5)
    ) {
        errors.push('negativeNeighborhoodIssuesRemarks: Please describe negative neighborhood issues');
    }

    if (
        socialEnvironmental.positiveNeighborhoodIssues === 'Yes' &&
        (!socialEnvironmental.positiveNeighborhoodIssuesRemarks ||
            socialEnvironmental.positiveNeighborhoodIssuesRemarks.trim().length < 5)
    ) {
        errors.push('positiveNeighborhoodIssuesRemarks: Please describe positive neighborhood issues');
    }

    // ================= CONDITIONAL: MENSTRUAL HISTORY =================
    if (socialEnvironmental.menstrualHistoryApplicable === 'Yes') {

        if (!socialEnvironmental.attainedMenarche) {
            errors.push('attainedMenarche: Required when menstrual history is applicable');
        }

        if (
            socialEnvironmental.attainedMenarche === 'Yes' &&
            !socialEnvironmental.ageOfMenarche
        ) {
            errors.push('ageOfMenarche: Please specify age of menarche');
        }
    }

    // ================= CONDITIONAL: VOCATIONAL =================
    if (socialEnvironmental.vocationalTraining === 'Yes' &&
        !socialEnvironmental.occupationalHistoryClient) {
        errors.push('occupationalHistoryClient: Required when vocational training is yes');
    }

    return errors;
};

/**
 * Validates Assessment Section
 */
const validateAssessmentSection = (assessment) => {
    const errors = [];

    // ALL REQUIRED DROPDOWN FIELDS (from your UI)
    const requiredDropdowns = [

        // Motor
        'grossMotor',
        'fineMotor',

        // Self help
        'overallSelfHelp',
        'drinking',
        'eating',
        'toileting',
        'brushing',
        'undressing',
        'dressing',
        'bathing',
        'grooming',

        // Social
        'receptiveLanguage',
        'expressiveLanguage',
        'socialBehaviour',
        'neighbourhoodInteraction',

        // Pre-academics
        'preAcademicsStatus',
        'colour',
        'shape',
        'size',
        'gender',
        'bodyParts',
        'fruits',
        'vegetables',
        'animals',
        'vehicles',

        // Reading
        'overallReadingStatus',
        'alphabets',
        'words',
        'sentences',
        'paragraphs',
        'comprehension',

        // Writing
        'overallWritingStatus',
        'writingAbility',
        'tracing',
        'copying',
        'wordWriting',
        'sentenceWriting',
        'paragraphWriting',

        // Arithmetic
        'overallArithmeticStatus',
        'meaningfulCounting',
        'addition',
        'subtraction',
        'multiplication',
        'division',
        'statementProblems',
        'time',
        'money',
        'measurement',
    ];

    // Required dropdown validation
    requiredDropdowns.forEach(field => {
        if (!assessment[field] || assessment[field].toString().trim() === '') {
            errors.push(`${field}: This field is required`);
        }
    });

    // Max length safety for remarks & textareas
    const textFields = [
        'grossMotorRemarks',
        'fineMotorRemarks',

        'overallSelfHelpRemarks',
        'drinkingRemarks',
        'eatingRemarks',
        'toiletingRemarks',
        'brushingRemarks',
        'undressingRemarks',
        'dressingRemarks',
        'bathingRemarks',
        'groomingRemarks',
        'selfHelpOtherInfo',

        'receptiveLanguageRemarks',
        'expressiveLanguageRemarks',
        'socialBehaviourRemarks',
        'neighbourhoodInteractionRemarks',
        'socialOtherInfo',

        'preAcademicsStatusRemarks',
        'colourRemarks',
        'shapeRemarks',
        'sizeRemarks',
        'genderRemarks',
        'bodyPartsRemarks',
        'fruitsRemarks',
        'vegetablesRemarks',
        'animalsRemarks',
        'vehiclesRemarks',
        'pictureReading',
        'preAcademicsOtherInfo',

        'overallReadingStatusRemarks',
        'alphabetsRemarks',
        'wordsRemarks',
        'sentencesRemarks',
        'paragraphsRemarks',
        'comprehensionRemarks',
        'readingOtherInfo',

        'overallWritingStatusRemarks',
        'writingAbilityRemarks',
        'tracingRemarks',
        'copyingRemarks',
        'wordWritingRemarks',
        'sentenceWritingRemarks',
        'paragraphWritingRemarks',
        'writingOtherInfo',

        'overallArithmeticStatusRemarks',
        'meaningfulCountingRemarks',
        'additionRemarks',
        'subtractionRemarks',
        'multiplicationRemarks',
        'divisionRemarks',
        'statementProblemsRemarks',
        'timeRemarks',
        'moneyRemarks',
        'measurementRemarks',
        'arithmeticOtherInfo',
    ];

    textFields.forEach(field => {
        if (assessment[field] && assessment[field].length > 1000) {
            errors.push(`${field}: Maximum 1000 characters allowed`);
        }
    });

    return errors;
};

// ==================== MAIN VALIDATION FUNCTIONS ====================

/**
 * Validates a specific section by number
 * @param {number} sectionNumber - 1 to 6 for the 6 sections
 * @param {object} formData - Complete form data object
 * @returns {array} Array of error messages
 */
export const validateSection = (sectionNumber, formData) => {
    switch (sectionNumber) {
        case 1: // Identification
            return validateIdentificationSection(formData.identification || {});

        case 2: // Demographics
            return validateDemographicsSection(formData.demographics || {});

        case 3: // Case History
            return validateCaseHistorySection(formData.caseHistory || {});

        case 4: // Medical & Developmental History
            return validateMedicalDevelopmentalSection(formData.medicalDevelopmental || {});

        case 5: // Social & Environmental History
            return validateSocialEnvironmentalSection(formData.socialEnvironmental || {});

        case 6: // Assessment
            return validateAssessmentSection(formData.assessment || {});

        default:
            console.warn(`Invalid section number: ${sectionNumber}`);
            return [`Invalid section number: ${sectionNumber}`];
    }
};

/**
 * Validates all sections of the form
 * @param {object} formData - Complete form data object
 * @returns {array} Array of error messages grouped by section
 */
export const validateAllSections = (formData) => {
    const allErrors = [];
    const sectionNames = [
        'Identification',
        'Demographics',
        'Case History',
        'Medical & Developmental History',
        'Social & Environmental History',
        'Assessment'
    ];

    // Validate each section
    for (let i = 1; i <= 6; i++) {
        const sectionErrors = validateSection(i, formData);
        if (sectionErrors.length > 0) {
            const sectionName = sectionNames[i - 1];
            allErrors.push({
                section: sectionName,
                sectionNumber: i,
                errors: sectionErrors,
                errorCount: sectionErrors.length
            });
        }
    }

    // Format errors for display
    if (allErrors.length > 0) {
        const formattedErrors = allErrors.map(sectionError => {
            const errorList = sectionError.errors
                .map(error => `  • ${error}`)
                .join('\n');
            return `${sectionError.section} (Section ${sectionError.sectionNumber}):\n${errorList}`;
        });

        return formattedErrors;
    }

    return [];
};

/**
 * Validates a single field with custom validation rules
 * @param {string} fieldName - Name of the field
 * @param {any} value - Value to validate
 * @param {string} fieldType - Type of field (text, number, date, array, etc.)
 * @returns {string|null} Error message or null if valid
 */
// src/validation/caseRecordValidation.js

// Add these new functions for field-level validation
export const validateField = (fieldName, value, fieldType = 'text') => {
    if (value === undefined || value === null) return null;

    const stringValue = String(value).trim();
    const lowercaseName = fieldName.toLowerCase();

    // Required field validation
    if (fieldName.endsWith('_required') && stringValue === '') {
        return 'This field is required';
    }

    // Name validation
    if (lowercaseName.includes('name') && !lowercaseName.includes('filename')) {
        if (stringValue !== '' && !/^[A-Za-z\s\.\-']+$/.test(stringValue)) {
            return 'Only alphabetic characters, spaces, dots, hyphens, and apostrophes allowed';
        }
        if (stringValue !== '' && stringValue.length < 2) {
            return 'Must be at least 2 characters long';
        }
    }

    // Age validation
    if ((lowercaseName.endsWith('age') || /\bage\b/.test(lowercaseName)) &&
        !lowercaseName.includes('language')) {
        if (stringValue !== '' && !/^\d+$/.test(stringValue)) {
            return 'Only whole numbers allowed';
        }
        if (stringValue !== '' && (parseInt(stringValue, 10) < 0 || parseInt(stringValue, 10) > 120)) {
            return 'Must be between 0 and 120';
        }
    }

    // Date validation
    if (lowercaseName.includes('date') && stringValue !== '') {
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateRegex.test(stringValue)) return 'Date must be in YYYY-MM-DD format';
        const date = new Date(stringValue);
        if (isNaN(date.getTime())) return 'Invalid date';
        if (date > new Date()) return 'Date cannot be in future';
    }

    // Number validation
    if ((lowercaseName.includes('height') || lowercaseName.includes('weight') ||
        lowercaseName.includes('income') || lowercaseName.includes('size')) &&
        stringValue !== '') {
        if (!/^\d+(\.\d+)?$/.test(stringValue)) {
            return 'Must be a valid number';
        }
        if (parseFloat(stringValue) < 0) {
            return 'Must be positive';
        }
    }

    // Registration number validation
    if ((lowercaseName.includes('registration') || lowercaseName.includes('regno') ||
        lowercaseName.includes('reg')) && stringValue !== '') {
        if (!/^[A-Za-z0-9\-_\/]+$/.test(stringValue)) {
            return 'Invalid format. Use only alphanumeric, hyphens, underscores, slashes';
        }
    }

    // Email validation
    if (lowercaseName.includes('email') && stringValue !== '') {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(stringValue)) {
            return 'Invalid email address';
        }
    }

    // Phone validation
    if ((lowercaseName.includes('phone') || lowercaseName.includes('contact') ||
        lowercaseName.includes('mobile')) && stringValue !== '') {
        if (!/^[\d\s\-\+\(\)]{10,15}$/.test(stringValue)) {
            return 'Invalid phone number';
        }
    }

    // Pincode validation (for Indian pincodes)
    if (lowercaseName.includes('pincode') && stringValue !== '') {
        if (!/^\d{6}$/.test(stringValue)) {
            return 'Must be 6 digits';
        }
    }

    return null;
};

// Special validation for age fields with units
export const validateAgeField = (value) => {
    if (!value) return null;

    const agePattern = /^\d+\.?\d*\s*(months?|years?|yrs?|m|y)?$/i;
    if (!agePattern.test(value.trim())) {
        return 'Invalid format. Use: "5 years", "18 months", "3 yrs", etc.';
    }

    return null;
};

// Validation for text length
export const validateTextLength = (value, min = 0, max = Infinity) => {
    if (!value) return null;

    if (value.length < min) {
        return `Minimum ${min} characters required`;
    }

    if (value.length > max) {
        return `Maximum ${max} characters allowed`;
    }

    return null;
};

/**
 * Checks if a section is complete (all required fields filled)
 * @param {number} sectionNumber - Section number (1-6)
 * @param {object} formData - Form data object
 * @returns {object} {isComplete: boolean, missingFields: array}
 */
export const checkSectionCompletion = (sectionNumber, formData) => {
    const errors = validateSection(sectionNumber, formData);
    return {
        isComplete: errors.length === 0,
        missingFields: errors,
        sectionNumber,
        errorCount: errors.length
    };
};

/**
 * Checks overall form completion status
 * @param {object} formData - Form data object
 * @returns {object} Completion status object
 */
export const getFormCompletionStatus = (formData) => {
    const sectionStatus = [];
    let completedSections = 0;
    let totalErrors = 0;

    for (let i = 1; i <= 6; i++) {
        const status = checkSectionCompletion(i, formData);
        sectionStatus.push({
            sectionNumber: i,
            isComplete: status.isComplete,
            errorCount: status.errorCount
        });

        if (status.isComplete) completedSections++;
        totalErrors += status.errorCount;
    }

    const completionPercentage = Math.round((completedSections / 6) * 100);

    return {
        totalSections: 6,
        completedSections,
        completionPercentage,
        totalErrors,
        sectionStatus,
        isFullyComplete: completedSections === 6,
        nextIncompleteSection: sectionStatus.find(s => !s.isComplete)?.sectionNumber || null
    };
};