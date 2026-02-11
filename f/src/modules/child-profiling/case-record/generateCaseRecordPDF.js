const generateCaseRecordPDF = (data, modalMode = false) => {
    const {
        // Child Information
        childId,
        registrationNo,
        fullname,

        // All 6 Sections Data
        identification,
        demographics,
        caseHistory,
        medicalDevelopmental,
        socialEnvironmental,
        assessment,

        // Selected User Info
        selectedUser,

        // School Information
        schoolLogoDataUrl,
        schoolLogoBase64,
        schoolLogoContentType,
        schoolName,
        schoolRegNumber,
        schoolType,
        schoolLandline,
        schoolContactNumber,
        schoolBuildingNumber,
        schoolStreet,
        schoolPincode,
        schoolCountry,
        schoolState,
        schoolDistrict,
        schoolCityOrMandal,

        // Special Educator Information
        specialEducatorSignature,
        specialEducatorName,
        specialEducatorContact,
        specialEducatorEmail,

        // Metadata
        completionStatus,

        // Optional: For backward compatibility
        section1to3Data,
        section4Data,
        section5Data,
        section6Data,
        section7Data,
    } = data;

    // ==================== HELPER FUNCTIONS ====================

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return 'Not Provided';
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-IN', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });
        } catch (error) {
            return dateString;
        }
    };

    // Format age
    const formatAge = (value) => {
        if (!value) return 'Not Provided';
        if (typeof value === 'string' && value.toLowerCase().includes('months')) return value;
        if (typeof value === 'string' && value.toLowerCase().includes('years')) return value;
        return `${value} months`;
    };

    // Check if value exists
    const hasValue = (value) => {
        if (value === undefined || value === null || value === '') return false;
        if (Array.isArray(value) && value.length === 0) return false;
        if (typeof value === 'string' && value.trim() === '') return false;
        return true;
    };

    // Format array to string
    const formatArray = (array) => {
        if (!array || !Array.isArray(array)) return 'None';
        if (array.length === 0) return 'None';
        return array.join(', ');
    };

    // Format value with fallback
    const formatValue = (value, fallback = 'Not Provided') => {
        if (!hasValue(value)) return fallback;
        if (Array.isArray(value)) return formatArray(value);
        if (typeof value === 'boolean') return value ? 'Yes' : 'No';
        if (typeof value === 'number') return String(value);
        return String(value);
    };

    // Format yes/no with description
    const formatYesNoWithDesc = (value, desc) => {
        if (!hasValue(value)) return 'Not Provided';
        if ((value === 'Yes' || value === true) && hasValue(desc)) return `Yes (${desc})`;
        if ((value === 'No' || value === false) && hasValue(desc)) return `No (${desc})`;
        if (value === 'Yes' || value === true) return 'Yes';
        if (value === 'No' || value === false) return 'No';
        return value;
    };

    // Create section header
    const createSectionHeader = (sectionNumber, title) => {
        return `
            <div class="section-header">
                <div class="section-number">${sectionNumber}</div>
                <div class="section-title">${title}</div>
            </div>
        `;
    };

    // Create subsection header
    const createSubsectionHeader = (title) => {
        return `
            <div class="subsection-header">
                ${title}
            </div>
        `;
    };

    // Create field row
    const createField = (label, value, important = false) => {
        const valueClass = important ? 'important' : '';
        const displayValue = !hasValue(value) ? 'Not Provided' : value;
        return `
            <div class="field-row">
                <div class="field-label">${label}:</div>
                <div class="field-value ${valueClass}">${displayValue}</div>
            </div>
        `;
    };

    // Create multi-field row
    const createMultiField = (fields) => {
        return `
            <div class="multi-field-row">
                ${fields.map(field => `
                    <div class="multi-field">
                        <div class="field-label">${field.label}:</div>
                        <div class="field-value">${field.value}</div>
                    </div>
                `).join('')}
            </div>
        `;
    };

    // Create table for complaints
    const createComplaintsTable = (complaints) => {
        if (!complaints || complaints.length === 0) {
            return '<div class="no-data">No complaints recorded</div>';
        }

        return `
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Complaint</th>
                        <th>Onset</th>
                        <th>Duration</th>
                    </tr>
                </thead>
                <tbody>
                    ${complaints.map(complaint => `
                        <tr>
                            <td>${formatValue(complaint.verbatim)}</td>
                            <td>${formatValue(complaint.onset)}</td>
                            <td>${formatValue(complaint.duration)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    };

    // Create milestone grid
    const createMilestoneGrid = (milestones) => {
        return `
            <div class="milestone-grid">
                ${milestones.map(milestone => `
                    <div class="milestone-item">
                        <div class="milestone-label">${milestone.label}</div>
                        <div class="milestone-value">${milestone.value}</div>
                    </div>
                `).join('')}
            </div>
        `;
    };

    // Create detailed milestone section
    const createDetailedMilestoneSection = (title, milestones) => {
        const milestoneHTML = milestones.map(milestone =>
            createField(milestone.label, formatValue(milestone.value) + (milestone.remarks ? ` (${milestone.remarks})` : ''))
        ).join('');

        return `
            ${createSubsectionHeader(title)}
            <div class="subsection avoid-break">
                ${milestoneHTML}
            </div>
        `;
    };

    // Format school address
    const formatSchoolAddress = () => {
        const parts = [];
        if (schoolBuildingNumber && schoolStreet) {
            parts.push(`${schoolBuildingNumber}, ${schoolStreet}`);
        } else if (schoolBuildingNumber) {
            parts.push(schoolBuildingNumber);
        } else if (schoolStreet) {
            parts.push(schoolStreet);
        }

        if (schoolCityOrMandal) parts.push(schoolCityOrMandal);
        if (schoolDistrict) parts.push(schoolDistrict);
        if (schoolState && schoolPincode) {
            parts.push(`${schoolState} - ${schoolPincode}`);
        } else if (schoolState) {
            parts.push(schoolState);
        } else if (schoolPincode) {
            parts.push(schoolPincode);
        }

        if (schoolCountry && schoolCountry !== 'India') parts.push(schoolCountry);

        return parts.join(', ');
    };

    // ==================== DATA PROCESSING ====================

    // Use new structure or fallback to old structure
    const identificationData = identification || section1to3Data || {};
    const demographicsData = demographics || section1to3Data || {};
    const caseHistoryData = caseHistory || section1to3Data || {};
    const medicalData = medicalDevelopmental || section4Data || {};
    const socialData = socialEnvironmental || section5Data || {};
    const assessmentData = assessment || section6Data || {};

    // Get child info
    const childInfo = {
        registrationNo: registrationNo || selectedUser?.registrationNo || 'N/A',
        fullname: fullname || selectedUser?.fullname || 'N/A',
        childId: childId || selectedUser?.id || 'N/A'
    };

    // ==================== HTML TEMPLATE ====================

    const reportContent = `
<!DOCTYPE html>
<html>
<head>
    <title>Case Record Proforma - ${childInfo.registrationNo}</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        /* ==================== BASE STYLES ==================== */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        @page {
            margin: 15mm 15mm 20mm 15mm;
            size: A4;
            @bottom-right {
                content: "Page " counter(page) " of " counter(pages);
                font-size: 10px;
                color: #666;
            }
        }

        body {
            font-family: 'Arial', sans-serif;
            font-size: 11pt;
            line-height: 1.6;
            color: #333;
            background: #ffffff;
            margin: 0;
            padding: 0;
        }

        /* ==================== REPORT CONTAINER ==================== */
        .report-container {
            max-width: 100%;
            margin: 0 auto;
            padding: 20px;
        }

        /* ==================== ENHANCED HEADER STYLES ==================== */
        .report-header {
            border-bottom: 3px solid #2c5282;
            padding-bottom: 25px;
            margin-bottom: 25px;
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .school-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    width: 100%;
    margin-bottom: 30px;
}


     .school-logo-container {
    margin-bottom: 5px;
}

.school-logo {
    width: 160px;
    height: 160px;
    object-fit: contain;
    padding: 14px;
    background: #ffffff;
    border-radius: 18px;
    border: 2px solid #e2e8f0;
    box-shadow: 0 12px 30px rgba(0,0,0,0.18);
}


     .school-info {
    max-width: 700px;
    text-align: center;
}


.school-name {
    font-size: 22pt;
    font-weight: 800;
    color: #1a365d;
    letter-spacing: 1px;
    margin: 14px 0 8px;
    text-transform: uppercase;
}

        .school-details {
            font-size: 10.5pt;
            color: #4a5568;
            margin-bottom: 10px;
            line-height: 1.5;
        }

      .school-meta {
    display: flex;
    justify-content: center;
    gap: 30px;
    font-size: 11pt;
    font-weight: 500;
    color: #2d3748;
    margin-bottom: 10px;
}


.school-address {
    font-size: 10.5pt;
    color: #4a5568;
    font-style: italic;
    margin-bottom: 6px;
}

.school-contact {
    font-size: 10.5pt;
    color: #2d3748;
}

        .report-title {
    font-family: "Inter", "Roboto", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    font-size: 26pt;
    font-weight: 900;
    color: #1a365d;
    margin: 30px 0 12px 0;
    text-transform: uppercase;
    text-align: center;
    letter-spacing: 1.4px;
    line-height: 1.2;
}



        .report-subtitle {
            font-size: 14pt;
            color: #4a5568;
            margin-bottom: 20px;
            text-align: center;
        }

        /* ==================== CHILD INFO SECTION (MODERN) ==================== */
.child-info-section {
    background: linear-gradient(135deg, #f8fafc, #edf2f7);
    border: 2px solid #cbd5e0;
    border-radius: 12px;
    padding: 20px 24px;
    margin: 25px 0 35px;
    box-shadow: 0 6px 18px rgba(0,0,0,0.08);
}

.child-info-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
}

.child-info-item {
    background: #ffffff;
    border-radius: 10px;
    padding: 14px 16px;
    border-left: 5px solid #2c5282;
    box-shadow: 0 2px 6px rgba(0,0,0,0.05);
}

.child-info-label {
    font-size: 9.5pt;
    font-weight: 600;
    color: #4a5568;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    margin-bottom: 4px;
}

.child-info-value {
    font-size: 12pt;
    font-weight: 700;
    color: #1a365d;
}


        /* ==================== SECTION STYLES ==================== */
        .section {
            margin: 30px 0;
            page-break-inside: avoid;
        }

        .section-header {
            background: linear-gradient(135deg, #2c5282, #4299e1);
            color: white;
            padding: 12px 20px;
            margin-bottom: 20px;
            border-radius: 6px;
            display: flex;
            align-items: center;
            font-size: 14pt;
            font-weight: bold;
        }

        .section-number {
            background: rgba(255, 255, 255, 0.2);
            padding: 5px 10px;
            border-radius: 4px;
            margin-right: 15px;
            font-weight: bold;
            min-width: 30px;
            text-align: center;
        }

        .section-title {
            flex: 1;
        }

        /* ==================== SUBSECTION STYLES ==================== */
        .subsection {
            margin-bottom: 25px;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 6px;
            padding: 20px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }

        .subsection-header {
            font-size: 13pt;
            font-weight: bold;
            color: #2c5282;
            margin-bottom: 15px;
            padding-bottom: 8px;
            border-bottom: 2px solid #cbd5e0;
        }

        /* ==================== FIELD STYLES ==================== */
        .field-row {
            display: flex;
            margin-bottom: 10px;
            padding-bottom: 10px;
            border-bottom: 1px dashed #e2e8f0;
        }

        .field-label {
            font-weight: bold;
            color: #4a5568;
            min-width: 250px;
            padding-right: 10px;
            font-size: 10.5pt;
        }

        .field-value {
            flex: 1;
            color: #2d3748;
            font-size: 10.5pt;
        }

        .field-value.important {
            color: #c53030;
            font-weight: bold;
        }

        .multi-field-row {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
            margin-bottom: 15px;
        }

        .multi-field {
            background: #f7fafc;
            padding: 10px;
            border-radius: 4px;
            border-left: 3px solid #4299e1;
        }

        /* ==================== TABLE STYLES ==================== */
        .data-table {
            width: 100%;
            border-collapse: collapse;
            margin: 15px 0;
            font-size: 10pt;
        }

        .data-table th {
            background: #2c5282;
            color: white;
            padding: 10px;
            text-align: left;
            font-weight: bold;
        }

        .data-table td {
            padding: 10px;
            border-bottom: 1px solid #e2e8f0;
        }

        .data-table tr:nth-child(even) {
            background: #f7fafc;
        }

        /* ==================== MILESTONE GRID ==================== */
        .milestone-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
            margin: 15px 0;
        }

        .milestone-item {
            background: #f7fafc;
            border: 1px solid #e2e8f0;
            border-radius: 6px;
            padding: 12px;
            text-align: center;
        }

        .milestone-label {
            font-size: 9pt;
            color: #4a5568;
            margin-bottom: 5px;
            font-weight: bold;
        }

        .milestone-value {
            font-size: 10pt;
            color: #2d3748;
            font-weight: 500;
        }

        /* ==================== NO DATA STYLE ==================== */
        .no-data {
            text-align: center;
            color: #a0aec0;
            font-style: italic;
            padding: 20px;
            background: #f7fafc;
            border-radius: 4px;
        }

        /* ==================== COMPLETION STATUS ==================== */
        .completion-status {
            background: linear-gradient(135deg, #f0fff4, #f7fafc);
            border: 2px solid #48bb78;
            border-radius: 8px;
            padding: 15px;
            margin: 20px 0;
        }

        .completion-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
        }

        .completion-title {
            font-size: 12pt;
            font-weight: bold;
            color: #2d3748;
        }

        .status-badge {
            padding: 5px 10px;
            border-radius: 20px;
            font-size: 10pt;
            font-weight: bold;
            color: white;
        }

        .status-complete {
            background: #48bb78;
        }

        .status-incomplete {
            background: #ed8936;
        }

        .progress-bar {
            height: 8px;
            background: #e2e8f0;
            border-radius: 4px;
            overflow: hidden;
            margin: 10px 0;
        }

        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #48bb78, #38a169);
            border-radius: 4px;
        }

        .completion-details {
            display: flex;
            justify-content: space-between;
            font-size: 10pt;
            color: #4a5568;
        }

        /* ==================== ENHANCED FOOTER STYLES ==================== */
        .report-footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 2px solid #e2e8f0;
            text-align: center;
        }

        .signature-grid {
            display: grid;
            // grid-template-columns: repeat(4, 1fr);
            justify-items: center;
            gap: 20px;
            margin: 30px 0;
        }

        .signature-box {
            text-align: center;
            padding: 15px;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            background: #f7fafc;
            min-height: 150px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        .signature-image {
            max-height: 60px;
            max-width: 150px;
            margin: 0 auto 10px;
            object-fit: contain;
        }

        .signature-line {
            border-top: 1px solid #2d3748;
            margin: 40px 0 10px 0;
            width: 80%;
            display: inline-block;
        }

        .signature-name {
            font-weight: bold;
            margin-top: 5px;
            color: #2d3748;
            font-size: 11pt;
        }

        .signature-title {
            font-size: 10pt;
            color: #4a5568;
            font-style: italic;
            margin-bottom: 5px;
        }

        .signature-contact {
            font-size: 9pt;
            color: #718096;
            margin-top: 3px;
        }

        .special-educator-box {
            border: 2px solid #4299e1;
            background: linear-gradient(135deg, #f7fafc 0%, #ebf4ff 100%);
        }

        .footer-info {
            font-size: 9pt;
            color: #718096;
            margin-top: 15px;
            padding-top: 15px;
            border-top: 1px solid #e2e8f0;
        }

        /* ==================== PAGE BREAKS ==================== */
        .page-break {
            page-break-before: always;
            padding-top: 30px;
        }

        .avoid-break {
            page-break-inside: avoid;
        }

        /* ==================== UTILITY CLASSES ==================== */
        .text-center { text-align: center; }
        .text-right { text-align: right; }
        .text-bold { font-weight: bold; }
        .mb-10 { margin-bottom: 10px; }
        .mb-20 { margin-bottom: 20px; }
        .mt-10 { margin-top: 10px; }
        .mt-20 { margin-top: 20px; }
        .p-10 { padding: 10px; }
        .p-20 { padding: 20px; }

        /* ==================== PRINT STYLES ==================== */
        @media print {
            body {
                font-size: 10pt;
            }
            
            .print-button {
                display: none;
            }
            
            .section-header {
                background: #2c5282 !important;
                -webkit-print-color-adjust: exact;
                color-adjust: exact;
            }
            
            .data-table th {
                background: #2c5282 !important;
                -webkit-print-color-adjust: exact;
                color-adjust: exact;
            }
            
            .page-break {
                page-break-before: always;
                margin-top: 0;
                padding-top: 0;
            }
            
            .field-label {
                min-width: 220px;
            }
            
            .signature-grid {
                // grid-template-columns: repeat(4, 1fr);
                justify-items: center;
            }
            
            .signature-box {
                page-break-inside: avoid;
            }
        
            
            .special-educator-box {
                border: 2px solid #4299e1 !important;
                -webkit-print-color-adjust: exact;
                color-adjust: exact;
            }
        }
    </style>
</head>
<body>
    <!-- DOWNLOAD BUTTON -->
    <button class="print-button" onclick="window.print()" style="
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2c5282;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 4px;
        cursor: pointer;
        font-weight: bold;
        z-index: 1000;
    ">Print / Save as PDF</button>

    <!-- REPORT CONTAINER -->
    <div class="report-container">
        <!-- ENHANCED HEADER WITH SCHOOL INFORMATION -->
        <div class="report-header">

          <div class="school-header vertical">
    ${schoolLogoDataUrl ? `
    <div class="school-logo-container">
        <img class="school-logo" src="${schoolLogoDataUrl}" alt="School Logo">
    </div>
    ` : ''}

    <div class="school-info">
        <div class="school-name">${schoolName || 'SPECIAL EDUCATION CENTER'}</div>

        <div class="school-meta">
            ${schoolRegNumber ? `<span><strong>Registration No:</strong> ${schoolRegNumber}</span>` : ''}
            ${schoolType ? `<span><strong>Type:</strong> ${schoolType}</span>` : ''}
        </div>

        ${formatSchoolAddress() ? `
        <div class="school-address">
            ${formatSchoolAddress()}
        </div>
        ` : ''}

        ${(schoolLandline || schoolContactNumber) ? `
        <div class="school-contact">
            <strong>Contact:</strong>
            ${schoolLandline ? schoolLandline : ''}
            ${schoolLandline && schoolContactNumber ? ' | ' : ''}
            ${schoolContactNumber ? schoolContactNumber : ''}
        </div>
        ` : ''}
    </div>
</div>

            
            <div class="report-title">CASE RECORD REPORT</div>
            <div class="report-subtitle">Comprehensive Assessment & Profiling</div>
        </div>

        <!-- CHILD INFORMATION -->
        <div class="child-info-section">
            <div class="child-info-grid">
                <div class="child-info-item">
                    <div class="child-info-label">Child Name:</div>
                    <div class="child-info-value">${childInfo.fullname}</div>
                </div>
                <div class="child-info-item">
                    <div class="child-info-label">Registration No:</div>
                    <div class="child-info-value">${childInfo.registrationNo}</div>
                </div>
                <div class="child-info-item">
                    <div class="child-info-label">Report Date:</div>
                    <div class="child-info-value">${formatDate(new Date().toISOString())}</div>
                </div>
            </div>
        </div>

        <!-- COMPLETION STATUS -->
        ${completionStatus ? `
            <div class="completion-status">
                <div class="completion-header">
                    <div class="completion-title">ASSESSMENT COMPLETION STATUS</div>
                    <div class="status-badge ${completionStatus.isFullyComplete ? 'status-complete' : 'status-incomplete'}">
                        ${completionStatus.isFullyComplete ? 'COMPLETE' : 'IN PROGRESS'}
                    </div>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${completionStatus.completionPercentage}%"></div>
                </div>
                <div class="completion-details">
                    <span>${completionStatus.completedSections} of ${completionStatus.totalSections} sections completed</span>
                    <span>${completionStatus.completionPercentage}% Complete</span>
                </div>
            </div>
        ` : ''}

        <div class="page-break"></div>
        <!-- SECTION 1: IDENTIFICATION DATA -->
        ${createSectionHeader('1', 'IDENTIFICATION DATA')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Assessment Date', value: formatDate(identificationData.assessmentdate) },
        { label: 'Informant', value: formatValue(identificationData.informant) },
        { label: 'Education', value: formatValue(identificationData.education) },
        { label: 'Referred By', value: formatValue(identificationData.refBy) },
        { label: 'Occupation', value: formatValue(identificationData.occupation) },
        { label: 'Primary Language', value: formatValue(identificationData.languagespoken) }
    ])}
            ${createField('Other Languages', formatValue(identificationData.otherlanguagespoken))}
        </div>

        <div class="page-break"></div>

        <!-- SECTION 2: DEMOGRAPHIC INFORMATION -->
        ${createSectionHeader('2', 'DEMOGRAPHIC INFORMATION')}
        
        ${createSubsectionHeader('Family Information')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Father\'s Name', value: formatValue(demographicsData.fathername) },
        { label: 'Father\'s Occupation', value: formatValue(demographicsData.fatheroccupation) },
        { label: 'Father\'s Education', value: formatValue(demographicsData.fathereducation) },
        { label: 'Mother\'s Name', value: formatValue(demographicsData.mothername) },
        { label: 'Mother\'s Occupation', value: formatValue(demographicsData.motheroccupation) },
        { label: 'Mother\'s Education', value: formatValue(demographicsData.mothereducation) }
    ])}
            ${createField('Family Income', formatValue(demographicsData.familyincome))}
        </div>
        
        ${createSubsectionHeader('Address Information')}
        <div class="subsection avoid-break">
            ${createField('Local Address', formatValue(demographicsData.localaddress))}
            ${createField('Permanent Address', formatValue(demographicsData.permannentaddress))}
        </div>

        <div class="page-break"></div>

        <!-- SECTION 3: CASE HISTORY -->
        ${createSectionHeader('3', 'CASE HISTORY')}
        
        ${createSubsectionHeader('Purpose of Visit')}
        <div class="subsection avoid-break">
            ${createField('Primary Concerns', formatArray(caseHistoryData.purposeOfVisit))}
            ${createField('Other Concerns', formatValue(caseHistoryData.purposeOfVisitOther))}
        </div>
        
        ${createSubsectionHeader('Previous Consultations')}
        <div class="subsection avoid-break">
            ${createField('Previous Consultations Taken', formatValue(caseHistoryData.previousConsultationsTaken))}
            ${caseHistoryData.previousConsultationsTaken === 'Yes' ? `
                ${createMultiField([
        { label: 'Consultation Nature', value: formatValue(caseHistoryData.consultationNature) },
        { label: 'Consultation Name', value: formatValue(caseHistoryData.consultationName) },
        { label: 'Other Consultation', value: formatValue(caseHistoryData.consultationNameOther) },
        { label: 'Treatment Undergone', value: formatValue(caseHistoryData.treatmentUndergone) }
    ])}
                ${createField('Treatment Types', formatArray(caseHistoryData.treatmentType))}
                ${createField('Therapy Types', formatArray(caseHistoryData.therapyType))}
                ${createField('Other Therapy', formatValue(caseHistoryData.therapyTypeOther))}
            ` : ''}
        </div>
        
        ${createSubsectionHeader('Presenting Complaints')}
        <div class="subsection avoid-break">
            ${createComplaintsTable(caseHistoryData.presentingComplaintsTable)}
        </div>
        
        ${createSubsectionHeader('History of Present Condition')}
        <div class="subsection avoid-break">
            ${createField('History', formatValue(caseHistoryData.historyOfPresentCondition))}
        </div>

        <div class="page-break"></div>

        <!-- SECTION 4: MEDICAL & DEVELOPMENTAL HISTORY -->
        ${createSectionHeader('4', 'MEDICAL & DEVELOPMENTAL HISTORY')}
        
        ${createSubsectionHeader('Pre-Conceptional History')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Chromosomal Aberrations', value: formatYesNoWithDesc(medicalData.chromosomalAberrations, medicalData.chromosomalAberrationsDesc) },
        { label: 'Genetic Aberrations', value: formatYesNoWithDesc(medicalData.geneticAberrations, medicalData.geneticAberrationsDesc) },
        { label: 'Consanguinity', value: formatYesNoWithDesc(medicalData.consanguinity, medicalData.consanguinityDesc) },
        { label: 'Rh Incompatibility', value: formatYesNoWithDesc(medicalData.rhIncompatibility, medicalData.rhIncompatibilityDesc) }
    ])}
        </div>
        
        ${createSubsectionHeader('Prenatal History')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Pregnancy Type', value: formatValue(medicalData.pregnancyType) },
        { label: 'Pregnancy Planned Details', value: formatValue(medicalData.pregnancyPlannedDetails) },
        { label: 'Age at Conception', value: formatValue(medicalData.ageAtConception) },
        { label: 'Attempted Abortion', value: formatValue(medicalData.attemptedAbortion) }
    ])}
            ${createMultiField([
        { label: 'Threatened Abortion', value: formatValue(medicalData.threatenedAbortion) },
        { label: 'Antenatal Checkups', value: formatValue(medicalData.antenatalCheckups) },
        { label: 'Nutrition During Pregnancy', value: formatValue(medicalData.nutritionDuringPregnancy) },
        { label: 'Hypertension', value: formatYesNoWithDesc(medicalData.hypertension, medicalData.hypertensionDesc) }
    ])}
            ${createMultiField([
        { label: 'Diabetes', value: formatYesNoWithDesc(medicalData.diabetes, medicalData.diabetesDesc) },
        { label: 'Psychological Trauma', value: formatYesNoWithDesc(medicalData.psychologicalTrauma, medicalData.psychologicalTraumaDesc) },
        { label: 'Prenatal Jaundice', value: formatValue(medicalData.prenatalJaundice) },
        { label: 'Fetal Movements', value: formatValue(medicalData.fetalMovements) + (medicalData.fetalMovementsRemarks ? ` (${medicalData.fetalMovementsRemarks})` : '') }
    ])}
            ${createMultiField([
        { label: 'Prenatal Accidents', value: formatValue(medicalData.prenatalAccidents) },
        { label: 'Amniotic Fluid', value: formatValue(medicalData.amnioticFluid) },
        { label: 'Prenatal Infections', value: formatYesNoWithDesc(medicalData.prenatalInfections, medicalData.prenatalInfectionTypes ? formatArray(medicalData.prenatalInfectionTypes) : '') },
        { label: 'Irradiation Exposure', value: formatValue(medicalData.irradiationExposure) }
    ])}
            ${createMultiField([
        { label: 'Bleeding Late Pregnancy', value: formatValue(medicalData.bleedingLatePregnancy) },
        { label: 'Nicotine Exposure', value: formatValue(medicalData.nicotineExposure) },
        { label: 'Alcohol Exposure', value: formatValue(medicalData.alcoholExposure) },
        { label: 'Harmful Medication', value: formatValue(medicalData.harmfulMedication) }
    ])}
        </div>

        <div class="page-break"></div>

        ${createSubsectionHeader('Natal/Neonatal History')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Delivery Place', value: formatValue(medicalData.deliveryPlace) + (medicalData.deliveryPlaceOthers ? ` (${medicalData.deliveryPlaceOthers})` : '') },
        { label: 'Term', value: formatValue(medicalData.term) },
        { label: 'Delivery Conducted By', value: formatValue(medicalData.deliveryConductedBy) },
        { label: 'Labour Duration', value: formatValue(medicalData.labourDuration) }
    ])}
            ${createMultiField([
        { label: 'Labour Induction', value: formatValue(medicalData.labourInduction) },
        { label: 'Delivery Type', value: formatValue(medicalData.deliveryTypeDetailed) },
        { label: 'Abnormal Presentation', value: formatValue(medicalData.abnormalPresentation) },
        { label: 'Prolapsed Cord', value: formatValue(medicalData.prolapsedCord) }
    ])}
            ${createMultiField([
        { label: 'Cord Around Neck', value: formatValue(medicalData.cordAroundNeck) },
        { label: 'Birth Cry', value: formatValue(medicalData.birthCry) },
        { label: 'Birth Weight', value: formatValue(medicalData.birthWeightCategory) + (medicalData.birthWeightSpecify ? ` (${medicalData.birthWeightSpecify})` : '') },
        { label: 'Baby Color', value: formatValue(medicalData.babyColor) + (medicalData.babyColorSpecify ? ` (${medicalData.babyColorSpecify})` : '') }
    ])}
            ${createMultiField([
        { label: 'Respiratory Distress', value: formatValue(medicalData.respiratoryDistress) },
        { label: 'Multiple Pregnancies', value: formatValue(medicalData.multiplePregnancies) + (medicalData.multiplePregnanciesSpecify ? ` (${medicalData.multiplePregnanciesSpecify})` : '') },
        { label: 'Neonatal Infections', value: formatValue(medicalData.neonatalInfections) },
        { label: 'Neonatal Feeding Problems', value: formatValue(medicalData.neonatalFeedingProblems) }
    ])}
            ${createMultiField([
        { label: 'Neonatal Convulsions', value: formatValue(medicalData.neonatalConvulsions) },
        { label: 'Neonatal Jaundice', value: formatValue(medicalData.neonatalJaundice) },
        { label: 'Neonatal Significant Injury', value: formatValue(medicalData.neonatalSignificantInjury) },
        { label: 'Breast Feeding', value: formatValue(medicalData.breastFeeding) + (medicalData.breastFeedingRemarks ? ` (${medicalData.breastFeedingRemarks})` : '') }
    ])}
            ${createMultiField([
        { label: 'Separation from Mother', value: formatValue(medicalData.separationFromMother) },
        { label: 'APGAR Score', value: formatValue(medicalData.apgarScore) }
    ])}
        </div>

        <div class="page-break"></div>

        ${createSubsectionHeader('Postnatal History')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Postnatal Infections', value: formatYesNoWithDesc(medicalData.postnatalInfections, medicalData.postnatalInfectionsRemarks) },
        { label: 'Postnatal Jaundice', value: formatYesNoWithDesc(medicalData.postnatalJaundice, medicalData.postnatalJaundiceRemarks) },
        { label: 'Thyroid Dysfunction', value: formatYesNoWithDesc(medicalData.thyroidDysfunction, medicalData.thyroidDysfunctionRemarks) },
        { label: 'Postnatal Convulsions', value: formatYesNoWithDesc(medicalData.postnatalConvulsions, medicalData.postnatalConvulsionsRemarks) }
    ])}
            ${createMultiField([
        { label: 'Significant Head Injury', value: formatYesNoWithDesc(medicalData.significantHeadInjury, medicalData.significantHeadInjuryRemarks) },
        { label: 'Nutritional Disorders', value: formatYesNoWithDesc(medicalData.nutritionalDisorders, medicalData.nutritionalDisordersRemarks) }
    ])}
        </div>
        
        <!-- PEDIGREE CHART SECTION -->
        ${medicalData.pedigreeChart ? `
            ${createSubsectionHeader('Pedigree Chart')}
            <div class="subsection avoid-break" style="page-break-inside: avoid;">
                <div style="text-align: center; margin: 15px 0;">
                    <!-- Chart Title -->
                    <div style="margin-bottom: 15px;">
                        <div style="font-weight: 600; color: #2c5282; font-size: 12pt; margin-bottom: 5px;">
                            Family Pedigree Chart
                        </div>
                        <div style="color: #718096; font-size: 10pt; font-style: italic;">
                            Visual representation of family relationships and medical history
                        </div>
                    </div>
                    
                    <!-- Image Container -->
                    <div style="
                        display: inline-block;
                        border: 1px solid #e2e8f0;
                        border-radius: 8px;
                        padding: 10px;
                        background: white;
                        box-shadow: 0 2px 8px rgba(0,0,0,0.08);
                        max-width: 90%;
                        margin: 0 auto;
                    ">
                        <img 
                            src="data:${medicalData.pedigreeChartType || 'image/jpeg'};base64,${medicalData.pedigreeChart}" 
                            alt="Pedigree Chart for ${childInfo.fullname}" 
                            style="
                                max-width: 100%;
                                max-height: 400px;
                                object-fit: contain;
                                border-radius: 4px;
                            "
                            onerror="this.style.display='none'; this.parentElement.innerHTML='<div style=\'color:#e53e3e; padding:20px; text-align:center;\'>Pedigree chart image could not be loaded</div>';"
                        />
                    </div>
                </div>
            </div>
        ` : ''}
        
        <div class="page-break"></div>

        ${createSubsectionHeader('Developmental Milestones')}
        <div class="subsection avoid-break">
            ${createMilestoneGrid([
        { label: 'Head Control (3-5 Months)', value: formatValue(medicalData.headControl) + (medicalData.headControlRemarks ? ` (${medicalData.headControlRemarks})` : '') },
        { label: 'Rolling (3-5 Months)', value: formatValue(medicalData.rolling) + (medicalData.rollingRemarks ? ` (${medicalData.rollingRemarks})` : '') },
        { label: 'Sitting (6-8 Months)', value: formatValue(medicalData.independentSitting) + (medicalData.independentSittingRemarks ? ` (${medicalData.independentSittingRemarks})` : '') },
        { label: 'Crawling (6-8 Months)', value: formatValue(medicalData.crawling) + (medicalData.crawlingRemarks ? ` (${medicalData.crawlingRemarks})` : '') },
        { label: 'Walking (11-14 Months)', value: formatValue(medicalData.walking) + (medicalData.walkingRemarks ? ` (${medicalData.walkingRemarks})` : '') },
        { label: 'Babbling (6-9 Months)', value: formatValue(medicalData.babbling) + (medicalData.babblingRemarks ? ` (${medicalData.babblingRemarks})` : '') },
        { label: 'First Words (11-12 Months)', value: formatValue(medicalData.firstWords) + (medicalData.firstWordsRemarks ? ` (${medicalData.firstWordsRemarks})` : '') },
        { label: 'Two-Word Phrases (18-24 Months)', value: formatValue(medicalData.twoWordPhrases) + (medicalData.twoWordPhrasesRemarks ? ` (${medicalData.twoWordPhrasesRemarks})` : '') },
        { label: 'Sentence Formation (2.5-3 Years)', value: formatValue(medicalData.sentenceFormation) + (medicalData.sentenceFormationRemarks ? ` (${medicalData.sentenceFormationRemarks})` : '') }
    ])}
            ${createMultiField([
        { label: 'Bilateral Holding Toys', value: formatValue(medicalData.bilateralHoldingToys) + (medicalData.bilateralHoldingToysRemarks ? ` (${medicalData.bilateralHoldingToysRemarks})` : '') },
        { label: 'Holding Small Items', value: formatValue(medicalData.holdingSmallItems) + (medicalData.holdingSmallItemsRemarks ? ` (${medicalData.holdingSmallItemsRemarks})` : '') },
        { label: 'Scribbling with Crayon', value: formatValue(medicalData.scribblingCrayon) + (medicalData.scribblingCrayonRemarks ? ` (${medicalData.scribblingCrayonRemarks})` : '') },
        { label: 'Stacks 3-5 Blocks', value: formatValue(medicalData.stacks3to5Blocks) + (medicalData.stacks3to5BlocksRemarks ? ` (${medicalData.stacks3to5BlocksRemarks})` : '') }
    ])}
            ${createMultiField([
        { label: 'Stacks 5-7 Blocks', value: formatValue(medicalData.stacks5to7Blocks) + (medicalData.stacks5to7BlocksRemarks ? ` (${medicalData.stacks5to7BlocksRemarks})` : '') },
        { label: 'Hearing Screening', value: formatValue(medicalData.hearingScreening) + (medicalData.hearingScreeningRemarks ? ` (${medicalData.hearingScreeningRemarks})` : '') },
        { label: 'Smiles at Others', value: formatValue(medicalData.smilesAtOthers) + (medicalData.smilesAtOthersRemarks ? ` (${medicalData.smilesAtOthersRemarks})` : '') },
        { label: 'Responds to Name', value: formatValue(medicalData.respondsToName) + (medicalData.respondsToNameRemarks ? ` (${medicalData.respondsToNameRemarks})` : '') }
    ])}
            ${createMultiField([
        { label: 'Feeds Self', value: formatValue(medicalData.feedsSelf) + (medicalData.feedsSelfRemarks ? ` (${medicalData.feedsSelfRemarks})` : '') },
        { label: 'Dresses Self', value: formatValue(medicalData.dressesSelf) + (medicalData.dressesSelfRemarks ? ` (${medicalData.dressesSelfRemarks})` : '') },
        { label: 'Toilet Control', value: formatValue(medicalData.toiletControl) + (medicalData.toiletControlRemarks ? ` (${medicalData.toiletControlRemarks})` : '') }
    ])}
        </div>

        <div class="page-break"></div>

        ${createSubsectionHeader('Regression History')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Cognitive Regression', value: formatYesNoWithDesc(medicalData.cognitiveRegression, medicalData.cognitiveRegressionRemarks) },
        { label: 'Motor Regression', value: formatYesNoWithDesc(medicalData.motorRegression, medicalData.motorRegressionRemarks) },
        { label: 'Speech/Language Regression', value: formatYesNoWithDesc(medicalData.speechLanguageRegression, medicalData.speechLanguageRegressionRemarks) },
        { label: 'Social Regression', value: formatYesNoWithDesc(medicalData.socialRegression, medicalData.socialRegressionRemarks) }
    ])}
            ${createMultiField([
        { label: 'Regression Age', value: formatValue(medicalData.regressionAge) },
        { label: 'Regression Reasons', value: formatValue(medicalData.regressionReasons) }
    ])}
        </div>
        
        ${createSubsectionHeader('Past Medical History')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Significant Medical Illness', value: formatYesNoWithDesc(medicalData.significantMedicalIllness, medicalData.significantMedicalIllnessRemarks) },
        { label: 'Significant Surgical Illness', value: formatYesNoWithDesc(medicalData.significantSurgicalIllness, medicalData.significantSurgicalIllnessRemarks) },
        { label: 'Significant Psychological Illness', value: formatYesNoWithDesc(medicalData.significantPsychologicalIllness, medicalData.significantPsychologicalIllnessRemarks) },
        { label: 'Medication Allergy', value: formatYesNoWithDesc(medicalData.medicationAllergy, medicalData.medicationAllergyRemarks) }
    ])}
        </div>
        
        ${createSubsectionHeader('Medical Health Issues')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Physical Deformity', value: formatYesNoWithDesc(medicalData.physicaldeformity, medicalData.physicaldeformityRemarks) },
        { label: 'Sensory Impairments', value: formatYesNoWithDesc(medicalData.sensoryimpairments, medicalData.sensoryimpairmentsRemarks) },
        { label: 'History of Seizures', value: formatYesNoWithDesc(medicalData.fits, medicalData.fitsRemarks) }
    ])}
        </div>

        <div class="page-break"></div>

        <!-- SECTION 5: SOCIAL & ENVIRONMENTAL HISTORY -->
        ${createSectionHeader('5', 'SOCIAL & ENVIRONMENTAL HISTORY')}
        
        ${createSubsectionHeader('Family Background')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Type of Family', value: formatValue(socialData.typeOfFamily) + (socialData.typeOfFamilyOthers ? ` (${socialData.typeOfFamilyOthers})` : '') },
        { label: 'Family History of Delay/Disability', value: formatYesNoWithDesc(socialData.familyHistoryDelayDisability, socialData.familyHistoryDelayDisabilityRemarks) },
        { label: 'Autism in Family', value: formatYesNoWithDesc(socialData.familyAutism, socialData.familyAutismRemarks) },
        { label: 'Hearing Problems in Family', value: formatYesNoWithDesc(socialData.familyHearingProblems, socialData.familyHearingProblemsRemarks) }
    ])}
            ${createMultiField([
        { label: 'Learning Disabilities in Family', value: formatYesNoWithDesc(socialData.familyLearningDisabilities, socialData.familyLearningDisabilitiesRemarks) },
        { label: 'Locomotor Problems in Family', value: formatYesNoWithDesc(socialData.familyLocomotorProblems, socialData.familyLocomotorProblemsRemarks) },
        { label: 'Intellectual Disability in Family', value: formatYesNoWithDesc(socialData.familyIntellectualDisability, socialData.familyIntellectualDisabilityRemarks) },
        { label: 'Mental Illness in Family', value: formatYesNoWithDesc(socialData.familyMentalIllness, socialData.familyMentalIllnessRemarks) }
    ])}
            ${createMultiField([
        { label: 'Seizures in Family', value: formatYesNoWithDesc(socialData.familySeizures, socialData.familySeizuresRemarks) },
        { label: 'Speech Problems in Family', value: formatYesNoWithDesc(socialData.familySpeechProblems, socialData.familySpeechProblemsRemarks) },
        { label: 'Visual Problems in Family', value: formatYesNoWithDesc(socialData.familyVisualProblems, socialData.familyVisualProblemsRemarks) },
        { label: 'Family Consanguinity', value: formatYesNoWithDesc(socialData.familyConsanguinity, socialData.familyConsanguinityRemarks) }
    ])}
        </div>
        
        ${createSubsectionHeader('Home Environment')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Family Involvement in Personal Needs', value: formatValue(socialData.familyInvolvementPersonalNeeds) },
        { label: 'Family Involvement in Education', value: formatValue(socialData.familyInvolvementEducation) },
        { label: 'Family Involvement in Play/Leisure', value: formatValue(socialData.familyInvolvementPlayLeisure) },
        { label: 'Neighborhood Visits to Family', value: formatValue(socialData.neighborhoodVisitsToFamily) }
    ])}
            ${createMultiField([
        { label: 'Family Visits Outside', value: formatValue(socialData.familyVisitsOutside) },
        { label: 'Extended Family Support', value: formatValue(socialData.extendedFamilySupport) },
        { label: 'Negative Neighborhood Issues', value: formatYesNoWithDesc(socialData.negativeNeighborhoodIssues, socialData.negativeNeighborhoodIssuesRemarks) },
        { label: 'Positive Neighborhood Issues', value: formatYesNoWithDesc(socialData.positiveNeighborhoodIssues, socialData.positiveNeighborhoodIssuesRemarks) }
    ])}
        </div>

        <div class="page-break"></div>

        ${createSubsectionHeader('Educational Background')}
        <div class="subsection avoid-break">
            ${createField('Educational History', formatValue(socialData.educationalHistory))}
            ${socialData.educationalHistory === 'Applicable' ? `
                ${createMultiField([
        { label: 'Age of Admission', value: formatValue(socialData.ageOfAdmission) },
        { label: 'Type of Schooling', value: formatValue(socialData.typeOfSchooling) },
        { label: 'Discontinued Schooling', value: formatValue(socialData.discontinuedSchooling) }
    ])}
                ${socialData.discontinuedSchooling === 'Yes' ? `
                    ${createField('Reason for Discontinuing', formatValue(socialData.reasonDiscontinuing))}
                ` : ''}
                ${createMultiField([
        { label: 'Teacher Report', value: formatValue(socialData.teacherReport) },
        { label: 'Overall Academic Performance', value: formatValue(socialData.overallAcademicPerformance) }
    ])}
            ` : ''}
        </div>
        
        ${createSubsectionHeader('Play History')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Play Behaviour', value: formatValue(socialData.playBehaviour) },
        { label: 'Observes Others Playing', value: formatValue(socialData.observesOthersPlaying) },
        { label: 'Involvement in Play', value: formatValue(socialData.involvementInPlay) }
    ])}
        </div>

        ${socialData.menstrualHistoryApplicable ? `
            ${createSubsectionHeader('Menstrual History')}
            <div class="subsection avoid-break">
                ${createMultiField([
        { label: 'Attained Menarche', value: formatValue(socialData.attainedMenarche) },
        { label: 'Age of Menarche', value: formatValue(socialData.ageOfMenarche) },
        { label: 'Periodicity', value: formatValue(socialData.periodicity) },
        { label: 'Significant Details', value: formatValue(socialData.menstrualSignificantDetails) }
    ])}
            </div>
        ` : ''}
        
        ${createSubsectionHeader('Vocational History')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Occupational History', value: formatValue(socialData.occupationalHistoryClient) },
        { label: 'Vocational Training', value: formatValue(socialData.vocationalTraining) },
        { label: 'Employment Status', value: formatValue(socialData.employmentStatus) }
    ])}
        </div>

        <div class="page-break"></div>

        <!-- SECTION 6: COMPREHENSIVE ASSESSMENT -->
        ${createSectionHeader('6', 'COMPREHENSIVE ASSESSMENT')}
        
        ${createSubsectionHeader('Motor Skills Assessment')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Gross Motor Skills', value: formatValue(assessmentData.grossMotor) + (assessmentData.grossMotorRemarks ? ` (${assessmentData.grossMotorRemarks})` : '') },
        { label: 'Fine Motor Skills', value: formatValue(assessmentData.fineMotor) + (assessmentData.fineMotorRemarks ? ` (${assessmentData.fineMotorRemarks})` : '') }
    ])}
        </div>
        
        ${createSubsectionHeader('Self-Help Skills')}
        <div class="subsection avoid-break">
            ${createField('Overall Self-Help', formatValue(assessmentData.overallSelfHelp) + (assessmentData.overallSelfHelpRemarks ? ` (${assessmentData.overallSelfHelpRemarks})` : ''))}
            ${createMultiField([
        { label: 'Drinking', value: formatValue(assessmentData.drinking) + (assessmentData.drinkingRemarks ? ` (${assessmentData.drinkingRemarks})` : '') },
        { label: 'Eating', value: formatValue(assessmentData.eating) + (assessmentData.eatingRemarks ? ` (${assessmentData.eatingRemarks})` : '') },
        { label: 'Toileting', value: formatValue(assessmentData.toileting) + (assessmentData.toiletingRemarks ? ` (${assessmentData.toiletingRemarks})` : '') },
        { label: 'Brushing', value: formatValue(assessmentData.brushing) + (assessmentData.brushingRemarks ? ` (${assessmentData.brushingRemarks})` : '') }
    ])}
            ${createMultiField([
        { label: 'Undressing', value: formatValue(assessmentData.undressing) + (assessmentData.undressingRemarks ? ` (${assessmentData.undressingRemarks})` : '') },
        { label: 'Dressing', value: formatValue(assessmentData.dressing) + (assessmentData.dressingRemarks ? ` (${assessmentData.dressingRemarks})` : '') },
        { label: 'Bathing', value: formatValue(assessmentData.bathing) + (assessmentData.bathingRemarks ? ` (${assessmentData.bathingRemarks})` : '') },
        { label: 'Grooming', value: formatValue(assessmentData.grooming) + (assessmentData.groomingRemarks ? ` (${assessmentData.groomingRemarks})` : '') }
    ])}
            ${createField('Other Self-Help Info', formatValue(assessmentData.selfHelpOtherInfo))}
        </div>

        <div class="page-break"></div>

        ${createSubsectionHeader('Social & Communication Skills')}
        <div class="subsection avoid-break">
            ${createMultiField([
        { label: 'Receptive Language', value: formatValue(assessmentData.receptiveLanguage) + (assessmentData.receptiveLanguageRemarks ? ` (${assessmentData.receptiveLanguageRemarks})` : '') },
        { label: 'Expressive Language', value: formatValue(assessmentData.expressiveLanguage) + (assessmentData.expressiveLanguageRemarks ? ` (${assessmentData.expressiveLanguageRemarks})` : '') },
        { label: 'Social Behavior', value: formatValue(assessmentData.socialBehaviour) + (assessmentData.socialBehaviourRemarks ? ` (${assessmentData.socialBehaviourRemarks})` : '') },
        { label: 'Neighborhood Interaction', value: formatValue(assessmentData.neighbourhoodInteraction) + (assessmentData.neighbourhoodInteractionRemarks ? ` (${assessmentData.neighbourhoodInteractionRemarks})` : '') }
    ])}
            ${createField('Other Social Info', formatValue(assessmentData.socialOtherInfo))}
        </div>
        
        ${createSubsectionHeader('Pre-Academic Skills')}
        <div class="subsection avoid-break">
            ${createField('Overall Pre-Academics', formatValue(assessmentData.preAcademicsStatus) + (assessmentData.preAcademicsStatusRemarks ? ` (${assessmentData.preAcademicsStatusRemarks})` : ''))}
            ${createMilestoneGrid([
        { label: 'Colors', value: formatValue(assessmentData.colour) + (assessmentData.colourRemarks ? ` (${assessmentData.colourRemarks})` : '') },
        { label: 'Shapes', value: formatValue(assessmentData.shape) + (assessmentData.shapeRemarks ? ` (${assessmentData.shapeRemarks})` : '') },
        { label: 'Sizes', value: formatValue(assessmentData.size) + (assessmentData.sizeRemarks ? ` (${assessmentData.sizeRemarks})` : '') },
        { label: 'Gender', value: formatValue(assessmentData.gender) + (assessmentData.genderRemarks ? ` (${assessmentData.genderRemarks})` : '') },
        { label: 'Body Parts', value: formatValue(assessmentData.bodyParts) + (assessmentData.bodyPartsRemarks ? ` (${assessmentData.bodyPartsRemarks})` : '') },
        { label: 'Fruits', value: formatValue(assessmentData.fruits) + (assessmentData.fruitsRemarks ? ` (${assessmentData.fruitsRemarks})` : '') },
        { label: 'Vegetables', value: formatValue(assessmentData.vegetables) + (assessmentData.vegetablesRemarks ? ` (${assessmentData.vegetablesRemarks})` : '') },
        { label: 'Animals', value: formatValue(assessmentData.animals) + (assessmentData.animalsRemarks ? ` (${assessmentData.animalsRemarks})` : '') },
        { label: 'Vehicles', value: formatValue(assessmentData.vehicles) + (assessmentData.vehiclesRemarks ? ` (${assessmentData.vehiclesRemarks})` : '') }
    ])}
            ${createMultiField([
        { label: 'Picture Reading', value: formatValue(assessmentData.pictureReading) },
        { label: 'Other Pre-Academic Info', value: formatValue(assessmentData.preAcademicsOtherInfo) }
    ])}
        </div>

        <div class="page-break"></div>

        ${createSubsectionHeader('Reading Skills')}
        <div class="subsection avoid-break">
            ${createField('Overall Reading Status', formatValue(assessmentData.overallReadingStatus) + (assessmentData.overallReadingStatusRemarks ? ` (${assessmentData.overallReadingStatusRemarks})` : ''))}
            ${createMultiField([
        { label: 'Alphabets', value: formatValue(assessmentData.alphabets) + (assessmentData.alphabetsRemarks ? ` (${assessmentData.alphabetsRemarks})` : '') },
        { label: 'Words', value: formatValue(assessmentData.words) + (assessmentData.wordsRemarks ? ` (${assessmentData.wordsRemarks})` : '') },
        { label: 'Sentences', value: formatValue(assessmentData.sentences) + (assessmentData.sentencesRemarks ? ` (${assessmentData.sentencesRemarks})` : '') },
        { label: 'Paragraphs', value: formatValue(assessmentData.paragraphs) + (assessmentData.paragraphsRemarks ? ` (${assessmentData.paragraphsRemarks})` : '') }
    ])}
            ${createMultiField([
        { label: 'Comprehension', value: formatValue(assessmentData.comprehension) + (assessmentData.comprehensionRemarks ? ` (${assessmentData.comprehensionRemarks})` : '') },
        { label: 'Other Reading Info', value: formatValue(assessmentData.readingOtherInfo) }
    ])}
        </div>
        
        ${createSubsectionHeader('Writing Skills')}
        <div class="subsection avoid-break">
            ${createField('Overall Writing Status', formatValue(assessmentData.overallWritingStatus) + (assessmentData.overallWritingStatusRemarks ? ` (${assessmentData.overallWritingStatusRemarks})` : ''))}
            ${createMultiField([
        { label: 'Writing Ability', value: formatValue(assessmentData.writingAbility) + (assessmentData.writingAbilityRemarks ? ` (${assessmentData.writingAbilityRemarks})` : '') },
        { label: 'Tracing', value: formatValue(assessmentData.tracing) + (assessmentData.tracingRemarks ? ` (${assessmentData.tracingRemarks})` : '') },
        { label: 'Copying', value: formatValue(assessmentData.copying) + (assessmentData.copyingRemarks ? ` (${assessmentData.copyingRemarks})` : '') },
        { label: 'Word Writing', value: formatValue(assessmentData.wordWriting) + (assessmentData.wordWritingRemarks ? ` (${assessmentData.wordWritingRemarks})` : '') }
    ])}
            ${createMultiField([
        { label: 'Sentence Writing', value: formatValue(assessmentData.sentenceWriting) + (assessmentData.sentenceWritingRemarks ? ` (${assessmentData.sentenceWritingRemarks})` : '') },
        { label: 'Paragraph Writing', value: formatValue(assessmentData.paragraphWriting) + (assessmentData.paragraphWritingRemarks ? ` (${assessmentData.paragraphWritingRemarks})` : '') },
        { label: 'Other Writing Info', value: formatValue(assessmentData.writingOtherInfo) }
    ])}
        </div>

        <div class="page-break"></div>

        ${createSubsectionHeader('Arithmetic Skills')}
        <div class="subsection avoid-break">
            ${createField('Overall Arithmetic Status', formatValue(assessmentData.overallArithmeticStatus) + (assessmentData.overallArithmeticStatusRemarks ? ` (${assessmentData.overallArithmeticStatusRemarks})` : ''))}
            ${createMultiField([
        { label: 'Meaningful Counting', value: formatValue(assessmentData.meaningfulCounting) + (assessmentData.meaningfulCountingRemarks ? ` (${assessmentData.meaningfulCountingRemarks})` : '') },
        { label: 'Addition', value: formatValue(assessmentData.addition) + (assessmentData.additionRemarks ? ` (${assessmentData.additionRemarks})` : '') },
        { label: 'Subtraction', value: formatValue(assessmentData.subtraction) + (assessmentData.subtractionRemarks ? ` (${assessmentData.subtractionRemarks})` : '') },
        { label: 'Multiplication', value: formatValue(assessmentData.multiplication) + (assessmentData.multiplicationRemarks ? ` (${assessmentData.multiplicationRemarks})` : '') }
    ])}
            ${createMultiField([
        { label: 'Division', value: formatValue(assessmentData.division) + (assessmentData.divisionRemarks ? ` (${assessmentData.divisionRemarks})` : '') },
        { label: 'Statement Problems', value: formatValue(assessmentData.statementProblems) + (assessmentData.statementProblemsRemarks ? ` (${assessmentData.statementProblemsRemarks})` : '') },
        { label: 'Time', value: formatValue(assessmentData.time) + (assessmentData.timeRemarks ? ` (${assessmentData.timeRemarks})` : '') },
        { label: 'Money', value: formatValue(assessmentData.money) + (assessmentData.moneyRemarks ? ` (${assessmentData.moneyRemarks})` : '') }
    ])}
            ${createMultiField([
        { label: 'Measurement', value: formatValue(assessmentData.measurement) + (assessmentData.measurementRemarks ? ` (${assessmentData.measurementRemarks})` : '') },
        { label: 'Other Arithmetic Info', value: formatValue(assessmentData.arithmeticOtherInfo) }
    ])}
        </div>

        <!-- ENHANCED FOOTER WITH SPECIAL EDUCATOR SIGNATURE -->
        <div class="report-footer">
            <div class="signature-grid">
                <div class="signature-box special-educator-box">
                    ${specialEducatorSignature ?
            `<img src="${specialEducatorSignature}" class="signature-image" alt="Special Educator Signature">`
            :
            `<div class="signature-line"></div>`
        }
                    <div class="signature-name">${specialEducatorName || 'SPECIAL EDUCATOR'}</div>
                    <div class="signature-title">Special Educator</div>
                    ${specialEducatorContact ? `<div class="signature-contact">${specialEducatorContact}</div>` : ''}
                    ${specialEducatorEmail ? `<div class="signature-contact">${specialEducatorEmail}</div>` : ''}
                </div>
            </div>
            
            <div class="footer-info">
                <div><strong>Report Generated on:</strong> ${formatDate(new Date().toISOString())}</div>
                <div><em>This report is confidential and intended for professional use only.</em></div>
            </div>
        </div>
    </div>

    <!-- PDF GENERATION SCRIPT -->
    <script>
        // Simple print functionality
        document.querySelector('.print-button').addEventListener('click', function() {
            window.print();
        });
        
        // Auto-focus for modal mode
        if (window !== window.top) {
            window.focus();
        }
    </script>
</body>
</html>`;

    // If modal mode, return the HTML content
    if (modalMode) {
        return reportContent;
    }

    // Open new window with the report
    try {
        const newWindow = window.open('', '_blank', 'width=1200,height=800,scrollbars=yes,resizable=yes');
        if (newWindow) {
            newWindow.document.write(reportContent);
            newWindow.document.close();
            return;
        }
    } catch (error) {
        console.error('Error opening window:', error);
    }

    // Fallback: create downloadable HTML file
    try {
        const blob = new Blob([reportContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `CaseRecord_${childInfo.registrationNo}_${childInfo.fullname.replace(/[^a-zA-Z0-9]/g, '_')}_${new Date().toISOString().split('T')[0]}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 100);
    } catch (error) {
        console.error('Error creating download:', error);
        alert('Error generating report. Please try again.');
    }
};

export default generateCaseRecordPDF;