// src/components/SpeechAssessment/report/generateSpeechAssessmentReport.js

const generateSpeechAssessmentReport = (data, modalMode = false) => {
    const {
        assessmentData,
        selectedUser,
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
        schoolLogoDataUrl,
        schoolLogoBase64,
        schoolLogoContentType,
    } = data;

    // Format date helper
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    // Format date and time
    const formatDateTime = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Safe value getter
    const getValue = (obj, path, defaultValue = 'Not assessed') => {
        if (!obj) return defaultValue;
        const keys = path.split('.');
        let value = obj;
        for (const key of keys) {
            if (value && value.hasOwnProperty(key)) {
                value = value[key];
            } else {
                return defaultValue;
            }
        }
        return value || defaultValue;
    };

    // Render status/remarks field (matching OT report style)
    const renderStatusRemarks = (data, label) => {
        if (!data) return `<div class="info-item full-width"><span class="info-label">${label}:</span><span class="info-value">Not assessed</span></div>`;
        return `
            <div class="info-item full-width">
                <span class="info-label">${label}:</span>
                <span class="info-value">
                    <strong>Status:</strong> ${data.status || 'N/A'} 
                    ${data.remarks ? `<br><strong>Remarks:</strong> ${data.remarks}` : ''}
                    ${data.observations ? `<br><strong>Observations:</strong> ${data.observations}` : ''}
                </span>
            </div>
        `;
    };

    const reportContent = `
<!DOCTYPE html>
<html>
<head>
    <title>Speech-Language Assessment - ${selectedUser?.registrationNo || 'Unknown'}</title>
    <meta charset="utf-8">
    <style>
        @page {
            margin: 12mm 12mm 18mm 12mm;
            size: A4;
        }
        * {
            box-sizing: border-box;
        }
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 12px;
            padding-bottom: 25px;
            font-size: 14px;
            line-height: 1.6;
            color: #000;
        }
        .header {
            background: linear-gradient(45deg, #2196F3 30%, #21CBF3 90%); /* ✅ BLUE GRADIENT - SAME AS OT */
            color: white;
            padding: 20px;
            margin-bottom: 20px;
            border-radius: 8px;
        }
        .header .header-text {
            text-align: left;
        }
        .header h1 {
            margin: 0;
            font-size: 28px;
            font-weight: bold;
            line-height: 1.3;
        }
        .header p {
            margin: 6px 0 0 0;
            font-size: 16px;
            line-height: 1.4;
        }
        .school-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 15px;
            gap: 15px;
        }
        .school-header-left,
        .school-header-center,
        .school-header-right {
            flex: 1 1 0;
        }
        .school-header-center {
            text-align: center;
            font-weight: bold;
            font-size: 19px;
            line-height: 1.4;
        }
        .school-header-right {
            text-align: right;
            font-size: 11px;
            line-height: 1.6;
        }
        .school-header-name {
            font-size: 21px;
            font-weight: bold;
            margin-bottom: 5px;
        }
        .school-header-subtitle {
            font-size: 13px;
            margin-top: 3px;
        }
        .school-header-info-line {
            margin: 3px 0;
        }
        .school-header-info-label {
            font-weight: bold;
            color: #555;
        }
        .school-header-logo {
            max-height: 70px;
            max-width: 170px;
            object-fit: contain;
        }
        .section-title {
            background: linear-gradient(45deg, #2196F3 30%, #21CBF3 90%); /* ✅ BLUE GRADIENT - SAME AS OT */
            color: white;
            padding: 12px 15px;
            margin: 20px 0 12px 0;
            font-size: 17px;
            font-weight: bold;
            border-radius: 4px;
            page-break-after: avoid;
            line-height: 1.3;
        }
        .subsection-title {
            background-color: #E3F2FD; /* ✅ LIGHT BLUE BACKGROUND - SAME AS OT */
            padding: 10px 12px;
            margin: 15px 0 10px 0;
            font-size: 15px;
            font-weight: bold;
            border-left: 4px solid #2196F3; /* ✅ BLUE BORDER - SAME AS OT */
            page-break-after: avoid;
            line-height: 1.3;
        }
        .info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-bottom: 18px;
            page-break-inside: avoid;
        }
        .info-item {
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: 4px;
            background-color: #f9f9f9;
            page-break-inside: avoid;
        }
        .info-item.full-width {
            grid-column: 1 / -1;
        }
        .info-label {
            font-weight: bold;
            color: #2196F3; /* ✅ BLUE TEXT - SAME AS OT */
            display: block;
            margin-bottom: 5px;
            font-size: 13px;
            line-height: 1.3;
        }
        .info-value {
            color: #333;
            word-wrap: break-word;
            font-size: 14px;
            line-height: 1.6;
        }
        .info-value strong {
            font-weight: 600;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 12px 0;
            page-break-inside: auto;
        }
        thead {
            display: table-header-group;
        }
        tr {
            page-break-inside: avoid;
            page-break-after: auto;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
            font-size: 13px;
            line-height: 1.5;
        }
        th {
            background: linear-gradient(45deg, #2196F3 30%, #21CBF3 90%); /* ✅ BLUE GRADIENT - SAME AS OT */
            color: white;
            font-weight: bold;
            font-size: 14px;
        }
        .page-break {
            page-break-after: always;
            clear: both;
        }
        .no-break {
            page-break-inside: avoid;
        }
        .print-button {
            background: linear-gradient(45deg, #2196F3 30%, #21CBF3 90%); /* ✅ BLUE GRADIENT - SAME AS OT */
            color: white;
            border: none;
            padding: 14px 28px;
            margin: 20px;
            cursor: pointer;
            border-radius: 8px;
            font-size: 16px;
            font-weight: bold;
        }
        .print-button:hover {
            opacity: 0.9;
        }
        body.modal-mode .print-button {
            position: absolute;
            left: -9999px;
            visibility: hidden;
        }
        @media print {
            .print-button {
                display: none;
            }
            body {
                margin: 0;
                padding: 10px;
                padding-bottom: 25px;
            }
            .page-break {
                page-break-after: always;
            }
        }
        .assessment-badge {
            display: inline-block;
            padding: 6px 15px;
            background: linear-gradient(45deg, #2196F3 30%, #21CBF3 90%); /* ✅ BLUE GRADIENT - SAME AS OT */
            color: white;
            border-radius: 12px;
            font-size: 13px;
            font-weight: bold;
            margin-left: 10px;
        }
        .summary-box {
            background: #F3F8FE; /* ✅ LIGHT BLUE BACKGROUND - SAME AS OT */
            border-left: 4px solid #2196F3; /* ✅ BLUE BORDER - SAME AS OT */
            padding: 16px;
            margin: 12px 0;
            border-radius: 4px;
            page-break-inside: avoid;
        }
    </style>
</head>
<body${modalMode ? ' class="modal-mode"' : ''}>
    <button class="print-button" onclick="downloadPDF()">Download PDF</button>

    <!-- School Header -->
    <div class="school-header">
        <div class="school-header-left">
            ${(() => {
                const logoSrc = schoolLogoDataUrl ||
                    (schoolLogoBase64 ?
                        `data:${schoolLogoContentType || 'image/png'};base64,${schoolLogoBase64}`
                        : null);
                return logoSrc ? `<img class="school-header-logo" src="${logoSrc}" alt="School Logo"/>` : '';
            })()}
        </div>
        <div class="school-header-center">
            <div class="school-header-name">${schoolName || ''}</div>
            <div class="school-header-subtitle">
                ${schoolType || ''}${schoolType && schoolRegNumber ? ' | ' : ''}${schoolRegNumber || ''}
            </div>
        </div>
        <div class="school-header-right">
            ${schoolRegNumber ? `<div class="school-header-info-line"><span class="school-header-info-label">Reg No:</span> ${schoolRegNumber}</div>` : ''}
            ${schoolBuildingNumber || schoolStreet ? `<div class="school-header-info-line"><span class="school-header-info-label">Address:</span> ${[schoolBuildingNumber, schoolStreet].filter(Boolean).join(', ')}</div>` : ''}
            ${schoolCityOrMandal || schoolDistrict ? `<div class="school-header-info-line">${[schoolCityOrMandal, schoolDistrict].filter(Boolean).join(', ')}</div>` : ''}
            ${schoolState || schoolPincode ? `<div class="school-header-info-line">${[schoolState, schoolPincode].filter(Boolean).join(' - ')}</div>` : ''}
            ${schoolCountry ? `<div class="school-header-info-line">${schoolCountry}</div>` : ''}
            ${schoolLandline || schoolContactNumber ? `<div class="school-header-info-line"><span class="school-header-info-label">Contact:</span> ${[schoolLandline, schoolContactNumber].filter(Boolean).join(' / ')}</div>` : ''}
        </div>
    </div>

    <div class="header">
        <div class="header-text">
            <h1>SPEECH-LANGUAGE ASSESSMENT (SLA)</h1>
            <p>Comprehensive Speech & Language Evaluation Report</p>
            <p>Registration No: ${selectedUser?.registrationNo || 'N/A'} | Name: ${selectedUser?.fullname || 'N/A'}</p>
        </div>
    </div>

    <!-- SECTION 1: BASIC INFORMATION -->
    <div class="section-title">SECTION 1: BASIC INFORMATION</div>
    <div class="info-grid">
        <div class="info-item">
            <span class="info-label">Child ID:</span>
            <span class="info-value">${getValue(assessmentData, 'childId')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Registration Number:</span>
            <span class="info-value">${getValue(assessmentData, 'childRegNumber')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Assessment Date:</span>
            <span class="info-value">${formatDateTime(assessmentData?.assessmentDate)}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Assessor Name:</span>
            <span class="info-value">${getValue(assessmentData, 'assessorName')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Created At:</span>
            <span class="info-value">${formatDateTime(assessmentData?.createdAt)}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Last Updated:</span>
            <span class="info-value">${formatDateTime(assessmentData?.updatedAt)}</span>
        </div>
    </div>

    <!-- SECTION 2: COMPLAINTS & HISTORY -->
    <div class="section-title">SECTION 2: COMPLAINTS & HISTORY</div>
    <div class="info-grid">
        <div class="info-item full-width">
            <span class="info-label">Chief Complaints:</span>
            <span class="info-value">${getValue(assessmentData, 'complaints')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Significant History:</span>
            <span class="info-value">${getValue(assessmentData, 'significantHistory')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Treatment History:</span>
            <span class="info-value">${getValue(assessmentData, 'treatmentHistory')}</span>
        </div>
    </div>

    <!-- SECTION 3: LANGUAGE INPUT & ENVIRONMENT -->
    <div class="section-title">SECTION 3: LANGUAGE INPUT & ENVIRONMENT</div>
    <div class="info-grid">
        <div class="info-item">
            <span class="info-label">Home Language:</span>
            <span class="info-value">${getValue(assessmentData, 'languageInput.homeLanguage')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">School Language:</span>
            <span class="info-value">${getValue(assessmentData, 'languageInput.schoolLanguage')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Preferred Language:</span>
            <span class="info-value">${getValue(assessmentData, 'languageInput.preferredLanguage')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Multilingual Exposure:</span>
            <span class="info-value">${getValue(assessmentData, 'languageInput.multilingualExposure')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Language Environment:</span>
            <span class="info-value">${getValue(assessmentData, 'languageInput.languageEnvironment')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Languages Exposed:</span>
            <span class="info-value">${getValue(assessmentData, 'languageInput.languagesExposed')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Language Exposure Details:</span>
            <span class="info-value">${getValue(assessmentData, 'languageInput.languagesExposedDetails')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Number of Models:</span>
            <span class="info-value">${getValue(assessmentData, 'languageInput.numberOfModels')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Model-Child Interaction:</span>
            <span class="info-value">${getValue(assessmentData, 'languageInput.modelChildInteraction')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Interaction Quantity:</span>
            <span class="info-value">${getValue(assessmentData, 'languageInput.interactionQuantity')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Quantity Details:</span>
            <span class="info-value">${getValue(assessmentData, 'languageInput.quantityDetails')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Interaction Quality:</span>
            <span class="info-value">${getValue(assessmentData, 'languageInput.interactionQuality')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Quality Details:</span>
            <span class="info-value">${getValue(assessmentData, 'languageInput.qualityDetails')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Behaviors Observed:</span>
            <span class="info-value">${getValue(assessmentData, 'languageInput.behaviorsObserved')}</span>
        </div>
    </div>

    <div class="page-break"></div>

    <!-- SECTION 4: SPEECH MECHANISM EXAMINATION -->
    <div class="section-title">SECTION 4: ORAL-MOTOR & SPEECH MECHANISM EXAMINATION</div>

    <div class="subsection-title">Lips Function</div>
    <table>
        <thead>
            <tr>
                <th>Function</th>
                <th>Status</th>
                <th>Observations</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Protruding</td>
                <td>${getValue(assessmentData, 'speechMechanism.lips.protruding.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.lips.protruding.observations', '-')}</td>
            </tr>
            <tr>
                <td>Retracting</td>
                <td>${getValue(assessmentData, 'speechMechanism.lips.retracting.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.lips.retracting.observations', '-')}</td>
            </tr>
            <tr>
                <td>Spreading</td>
                <td>${getValue(assessmentData, 'speechMechanism.lips.spreading.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.lips.spreading.observations', '-')}</td>
            </tr>
            <tr>
                <td>Rounding</td>
                <td>${getValue(assessmentData, 'speechMechanism.lips.rounding.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.lips.rounding.observations', '-')}</td>
            </tr>
        </tbody>
    </table>
    <div class="info-grid">
        <div class="info-item">
            <span class="info-label">Additional Findings:</span>
            <span class="info-value">${getValue(assessmentData, 'speechMechanism.lips.additionalOption')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">General Observations:</span>
            <span class="info-value">${getValue(assessmentData, 'speechMechanism.lips.generalObservations')}</span>
        </div>
    </div>

    <div class="subsection-title">Tongue Movement</div>
    <table>
        <thead>
            <tr>
                <th>Movement</th>
                <th>Status</th>
                <th>Observations</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Pulling Out</td>
                <td>${getValue(assessmentData, 'speechMechanism.tongue.pullingOut.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.tongue.pullingOut.observations', '-')}</td>
            </tr>
            <tr>
                <td>Taking Back</td>
                <td>${getValue(assessmentData, 'speechMechanism.tongue.takingBack.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.tongue.takingBack.observations', '-')}</td>
            </tr>
            <tr>
                <td>Lifting Up</td>
                <td>${getValue(assessmentData, 'speechMechanism.tongue.liftingUp.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.tongue.liftingUp.observations', '-')}</td>
            </tr>
            <tr>
                <td>Moving to Side</td>
                <td>${getValue(assessmentData, 'speechMechanism.tongue.movingToSide.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.tongue.movingToSide.observations', '-')}</td>
            </tr>
        </tbody>
    </table>
    <div class="info-grid">
        <div class="info-item">
            <span class="info-label">Additional Findings:</span>
            <span class="info-value">${getValue(assessmentData, 'speechMechanism.tongue.additionalOption')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">General Observations:</span>
            <span class="info-value">${getValue(assessmentData, 'speechMechanism.tongue.generalObservations')}</span>
        </div>
    </div>

    <div class="subsection-title">Teeth & Dental Structure</div>
    <table>
        <thead>
            <tr>
                <th>Aspect</th>
                <th>Status</th>
                <th>Observations</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Structure</td>
                <td>${getValue(assessmentData, 'speechMechanism.teeth.structure.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.teeth.structure.observations', '-')}</td>
            </tr>
            <tr>
                <td>Ability to Chew</td>
                <td>${getValue(assessmentData, 'speechMechanism.teeth.abilityToChew.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.teeth.abilityToChew.observations', '-')}</td>
            </tr>
            <tr>
                <td>Alignment</td>
                <td>${getValue(assessmentData, 'speechMechanism.teeth.alignment.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.teeth.alignment.observations', '-')}</td>
            </tr>
            <tr>
                <td>Occlusion</td>
                <td>${getValue(assessmentData, 'speechMechanism.teeth.occlusion.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.teeth.occlusion.observations', '-')}</td>
            </tr>
            <tr>
                <td>Spacing</td>
                <td>${getValue(assessmentData, 'speechMechanism.teeth.spacing.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.teeth.spacing.observations', '-')}</td>
            </tr>
        </tbody>
    </table>
    <div class="info-grid">
        <div class="info-item">
            <span class="info-label">Additional Findings:</span>
            <span class="info-value">${getValue(assessmentData, 'speechMechanism.teeth.additionalOption')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">General Observations:</span>
            <span class="info-value">${getValue(assessmentData, 'speechMechanism.teeth.generalObservations')}</span>
        </div>
    </div>

    <div class="subsection-title">Hard Palate</div>
    <table>
        <thead>
            <tr>
                <th>Aspect</th>
                <th>Status</th>
                <th>Observations</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Structure</td>
                <td>${getValue(assessmentData, 'speechMechanism.hardPalate.structure.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.hardPalate.structure.observations', '-')}</td>
            </tr>
            <tr>
                <td>Function</td>
                <td>${getValue(assessmentData, 'speechMechanism.hardPalate.hardPalateFunction.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.hardPalate.hardPalateFunction.observations', '-')}</td>
            </tr>
        </tbody>
    </table>
    <div class="info-grid">
        <div class="info-item">
            <span class="info-label">Additional Findings:</span>
            <span class="info-value">${getValue(assessmentData, 'speechMechanism.hardPalate.additionalOption')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">General Observations:</span>
            <span class="info-value">${getValue(assessmentData, 'speechMechanism.hardPalate.generalObservations')}</span>
        </div>
    </div>

    <div class="subsection-title">Soft Palate</div>
    <table>
        <thead>
            <tr>
                <th>Aspect</th>
                <th>Status</th>
                <th>Observations</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Structure</td>
                <td>${getValue(assessmentData, 'speechMechanism.softPalate.structure.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.softPalate.structure.observations', '-')}</td>
            </tr>
            <tr>
                <td>Movement During Production</td>
                <td>${getValue(assessmentData, 'speechMechanism.softPalate.movementDuringProduction.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.softPalate.movementDuringProduction.observations', '-')}</td>
            </tr>
        </tbody>
    </table>
    <div class="info-grid">
        <div class="info-item">
            <span class="info-label">Additional Findings:</span>
            <span class="info-value">${getValue(assessmentData, 'speechMechanism.softPalate.additionalOption')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">General Observations:</span>
            <span class="info-value">${getValue(assessmentData, 'speechMechanism.softPalate.generalObservations')}</span>
        </div>
    </div>

    <div class="subsection-title">Jaw</div>
    <table>
        <thead>
            <tr>
                <th>Aspect</th>
                <th>Status</th>
                <th>Observations</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Structure</td>
                <td>${getValue(assessmentData, 'speechMechanism.jaw.structure.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.jaw.structure.observations', '-')}</td>
            </tr>
            <tr>
                <td>Jaw Function</td>
                <td>${getValue(assessmentData, 'speechMechanism.jaw.jawFunction.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.jaw.jawFunction.observations', '-')}</td>
            </tr>
            <tr>
                <td>Ability to Swallow</td>
                <td>${getValue(assessmentData, 'speechMechanism.jaw.abilityToSwallow.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.jaw.abilityToSwallow.observations', '-')}</td>
            </tr>
            <tr>
                <td>Ability to Suck Through Straw</td>
                <td>${getValue(assessmentData, 'speechMechanism.jaw.abilityToSuckThroughStraw.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.jaw.abilityToSuckThroughStraw.observations', '-')}</td>
            </tr>
            <tr>
                <td>Ability to Blow</td>
                <td>${getValue(assessmentData, 'speechMechanism.jaw.abilityToBlow.status')}</td>
                <td>${getValue(assessmentData, 'speechMechanism.jaw.abilityToBlow.observations', '-')}</td>
            </tr>
        </tbody>
    </table>
    <div class="info-grid">
        <div class="info-item">
            <span class="info-label">Additional Findings:</span>
            <span class="info-value">${getValue(assessmentData, 'speechMechanism.jaw.additionalOption')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">General Observations:</span>
            <span class="info-value">${getValue(assessmentData, 'speechMechanism.jaw.generalObservations')}</span>
        </div>
    </div>

    <div class="page-break"></div>

    <!-- SECTION 5: HEARING ASSESSMENT -->
    <div class="section-title">SECTION 5: HEARING ASSESSMENT</div>
    
    <div class="info-grid">
        <div class="info-item full-width">
            <span class="info-label">General Observations:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.generalObservations')}</span>
        </div>
    </div>

    <div class="subsection-title">Hearing Screening - At Birth</div>
    <table>
        <thead>
            <tr>
                <th>Question</th>
                <th>Response</th>
                <th>Observations</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Does child awaken at loud sounds?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.atBirth.awakenAtLoudSounds.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.atBirth.awakenAtLoudSounds.observations', '-')}</td>
            </tr>
            <tr>
                <td>Does child startle or cry at noises?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.atBirth.startleOrCryAtNoises.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.atBirth.startleOrCryAtNoises.observations', '-')}</td>
            </tr>
            <tr>
                <td>Does child listen to speech?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.atBirth.listenToSpeech.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.atBirth.listenToSpeech.observations', '-')}</td>
            </tr>
        </tbody>
    </table>

    <div class="subsection-title">Hearing Screening - 3 Months</div>
    <table>
        <thead>
            <tr>
                <th>Question</th>
                <th>Response</th>
                <th>Observations</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Does child listen to soft sounds?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.threeMonths.listenToSoftSounds.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.threeMonths.listenToSoftSounds.observations', '-')}</td>
            </tr>
            <tr>
                <td>Does child recognize mother's voice?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.threeMonths.recogniseMotherVoice.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.threeMonths.recogniseMotherVoice.observations', '-')}</td>
            </tr>
            <tr>
                <td>Does child stop playing and listen?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.threeMonths.stopPlayingAndListen.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.threeMonths.stopPlayingAndListen.observations', '-')}</td>
            </tr>
            <tr>
                <td>Does child turn toward speaker?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.threeMonths.turnTowardSpeaker.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.threeMonths.turnTowardSpeaker.observations', '-')}</td>
            </tr>
        </tbody>
    </table>

    <div class="subsection-title">Hearing Screening - 6 Months</div>
    <table>
        <thead>
            <tr>
                <th>Question</th>
                <th>Response</th>
                <th>Observations</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Does child respond to "No" and name?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.sixMonths.respondToNoAndName.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.sixMonths.respondToNoAndName.observations', '-')}</td>
            </tr>
            <tr>
                <td>Does child turn head toward sound?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.sixMonths.turnHeadTowardSound.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.sixMonths.turnHeadTowardSound.observations', '-')}</td>
            </tr>
        </tbody>
    </table>

    <div class="subsection-title">Hearing Screening - 9 Months to 1 Year</div>
    <table>
        <thead>
            <tr>
                <th>Question</th>
                <th>Response</th>
                <th>Observations</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Does child search for new sounds?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.nineMonthsOneYear.searchForNewSounds.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.nineMonthsOneYear.searchForNewSounds.observations', '-')}</td>
            </tr>
            <tr>
                <td>Does child turn to look when called?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.nineMonthsOneYear.turnToLookWhenCalled.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.nineMonthsOneYear.turnToLookWhenCalled.observations', '-')}</td>
            </tr>
            <tr>
                <td>Does child respond to requests?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.nineMonthsOneYear.respondToRequests.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.nineMonthsOneYear.respondToRequests.observations', '-')}</td>
            </tr>
        </tbody>
    </table>

    <div class="subsection-title">Hearing Screening - 2.5 to 4 Years</div>
    <table>
        <thead>
            <tr>
                <th>Question</th>
                <th>Response</th>
                <th>Observations</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Does child notice sounds?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.twoHalfToFourYears.noticeSounds.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.twoHalfToFourYears.noticeSounds.observations', '-')}</td>
            </tr>
            <tr>
                <td>Does child hear TV at same loudness as others?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.twoHalfToFourYears.hearTVAtSameLoudness.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.twoHalfToFourYears.hearTVAtSameLoudness.observations', '-')}</td>
            </tr>
            <tr>
                <td>Does child hear from another room?</td>
                <td>${getValue(assessmentData, 'hearingAssessment.twoHalfToFourYears.hearFromAnotherRoom.response')}</td>
                <td>${getValue(assessmentData, 'hearingAssessment.twoHalfToFourYears.hearFromAnotherRoom.observations', '-')}</td>
            </tr>
        </tbody>
    </table>

    <div class="subsection-title">Diagnostic Assessment</div>
    <div class="info-grid">
        <div class="info-item">
            <span class="info-label">Hearing Loss:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.hearingLoss')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Hearing Loss Observations:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.hearingLossObservations')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Diagnosis:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.diagnosis')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Hearing Diagnosis:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.hearingDiagnosis')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Auditory Test Details:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.auditoryTestDetails')}</span>
        </div>
    </div>

    <div class="subsection-title">Audiological Test Results</div>
    <table>
        <thead>
            <tr>
                <th>Test</th>
                <th>Results</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Pure Tone Audiometry</td>
                <td>${getValue(assessmentData, 'hearingAssessment.pureToneAudiometry.results')}</td>
            </tr>
            <tr>
                <td>Impedance Audiometry</td>
                <td>${getValue(assessmentData, 'hearingAssessment.impedanceAudiometry.results')}</td>
            </tr>
            <tr>
                <td>ABR (Auditory Brainstem Response)</td>
                <td>${getValue(assessmentData, 'hearingAssessment.abr.results')}</td>
            </tr>
            <tr>
                <td>OAE (Otoacoustic Emissions)</td>
                <td>${getValue(assessmentData, 'hearingAssessment.oae.results')}</td>
            </tr>
            <tr>
                <td>ASSR (Auditory Steady State Response)</td>
                <td>${getValue(assessmentData, 'hearingAssessment.assr.results')}</td>
            </tr>
        </tbody>
    </table>

    <div class="subsection-title">Additional Auditory Assessments</div>
    <div class="info-grid">
        <div class="info-item">
            <span class="info-label">Amplification Advised:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.amplificationAdvised')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Amplification Details:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.amplificationAdvisedObservations')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Auditory Localisation:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.auditoryLocalisation')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Localisation Details:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.auditoryLocalisationObservations')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Discrimination Ability:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.discriminationAbility')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Discrimination Details:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.discriminationAbilityObservations')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Auditory Closure:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.auditoryClosure')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Auditory Closure Details:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.auditoryClosureObservations')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Other Sensory Modalities:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.otherSensoryModalities')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Sensory Modalities Details:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.otherSensoryModalitiesObservations')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Motor Aspects:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.motorAspects')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Motor Aspects Details:</span>
            <span class="info-value">${getValue(assessmentData, 'hearingAssessment.motorAspectsObservations')}</span>
        </div>
    </div>

    <div class="page-break"></div>

    <!-- SECTION 6: DEVELOPMENTAL MILESTONES -->
    <div class="section-title">SECTION 6: DEVELOPMENTAL MILESTONES</div>
    <table>
        <thead>
            <tr>
                <th>Milestone</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Reflexive Utterances</td>
                <td>${getValue(assessmentData, 'developmentalMilestones.reflexiveUtterances')}</td>
            </tr>
            <tr>
                <td>Babbling</td>
                <td>${getValue(assessmentData, 'developmentalMilestones.babbling')}</td>
            </tr>
            <tr>
                <td>Jargon</td>
                <td>${getValue(assessmentData, 'developmentalMilestones.jargon')}</td>
            </tr>
            <tr>
                <td>First Words</td>
                <td>${getValue(assessmentData, 'developmentalMilestones.firstWords')}</td>
            </tr>
            <tr>
                <td>Phrases</td>
                <td>${getValue(assessmentData, 'developmentalMilestones.phrases')}</td>
            </tr>
            <tr>
                <td>Sentence Level</td>
                <td>${getValue(assessmentData, 'developmentalMilestones.sentenceLevel')}</td>
            </tr>
        </tbody>
    </table>

    <!-- SECTION 7: SPEECH CHARACTERISTICS -->
    <div class="section-title">SECTION 7: SPEECH CHARACTERISTICS</div>
    <table>
        <thead>
            <tr>
                <th>Characteristic</th>
                <th>Status</th>
                <th>Remarks</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Pitch</td>
                <td>${getValue(assessmentData, 'speechCharacteristics.pitch.status')}</td>
                <td>${getValue(assessmentData, 'speechCharacteristics.pitch.remarks', '-')}</td>
            </tr>
            <tr>
                <td>Loudness</td>
                <td>${getValue(assessmentData, 'speechCharacteristics.loudness.status')}</td>
                <td>${getValue(assessmentData, 'speechCharacteristics.loudness.remarks', '-')}</td>
            </tr>
            <tr>
                <td>Quality</td>
                <td>${getValue(assessmentData, 'speechCharacteristics.quality.status')}</td>
                <td>${getValue(assessmentData, 'speechCharacteristics.quality.remarks', '-')}</td>
            </tr>
            <tr>
                <td>Fluency</td>
                <td>${getValue(assessmentData, 'speechCharacteristics.fluency.status')}</td>
                <td>${getValue(assessmentData, 'speechCharacteristics.fluency.remarks', '-')}</td>
            </tr>
        </tbody>
    </table>
    <div class="info-grid">
        <div class="info-item full-width">
            <span class="info-label">Articulation Errors:</span>
            <span class="info-value">${getValue(assessmentData, 'speechCharacteristics.articulation.errors')}</span>
        </div>
    </div>

    <!-- SECTION 8: LANGUAGE ASSESSMENT -->
    <div class="section-title">SECTION 8: LANGUAGE ASSESSMENT</div>
    <div class="info-grid">
        <div class="info-item">
            <span class="info-label">LAT Delay:</span>
            <span class="info-value">${getValue(assessmentData, 'languageAssessment.latDelay')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Receptive Language Level:</span>
            <span class="info-value">${getValue(assessmentData, 'languageAssessment.receptiveLevel')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Expressive Language Level:</span>
            <span class="info-value">${getValue(assessmentData, 'languageAssessment.expressiveLevel')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Mode of Expression:</span>
            <span class="info-value">${getValue(assessmentData, 'languageAssessment.modeOfExpression')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Communicative Functions:</span>
            <span class="info-value">${getValue(assessmentData, 'languageAssessment.communicativeFunctions')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Topic Initiation:</span>
            <span class="info-value">${getValue(assessmentData, 'languageAssessment.topicInitiation')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Turn Taking:</span>
            <span class="info-value">${getValue(assessmentData, 'languageAssessment.turnTaking')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Topic Maintenance:</span>
            <span class="info-value">${getValue(assessmentData, 'languageAssessment.topicMaintenance')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Comprehensive Notes:</span>
            <span class="info-value">${getValue(assessmentData, 'languageAssessment.comprehensiveNotes')}</span>
        </div>
    </div>

    <!-- SECTION 9: PLAY DEVELOPMENT -->
    <div class="section-title">SECTION 9: PLAY DEVELOPMENT</div>
    <div class="info-grid">
        <div class="info-item">
            <span class="info-label">Session Length (minutes):</span>
            <span class="info-value">${getValue(assessmentData, 'playDevelopment.sessionLength')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Attention Span:</span>
            <span class="info-value">${getValue(assessmentData, 'playDevelopment.attentionSpan')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Exploratory Play:</span>
            <span class="info-value">${getValue(assessmentData, 'playDevelopment.exploratoryPlay')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Pretend Play:</span>
            <span class="info-value">${getValue(assessmentData, 'playDevelopment.pretendPlay')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Relational Play:</span>
            <span class="info-value">${getValue(assessmentData, 'playDevelopment.relationalPlay')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Constructive Play:</span>
            <span class="info-value">${getValue(assessmentData, 'playDevelopment.constructivePlay')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Social Interaction:</span>
            <span class="info-value">${getValue(assessmentData, 'playDevelopment.socialInteraction')}</span>
        </div>
    </div>

    <div class="page-break"></div>

    <!-- SECTION 10: CLINICAL IMPRESSION & INTERVENTION PLAN -->
    <div class="section-title">SECTION 10: CLINICAL IMPRESSION & INTERVENTION PLAN</div>

    <div class="summary-box">
        <div class="info-item full-width" style="background: white; margin-bottom: 15px;">
            <span class="info-label">Clinical Impression:</span>
            <span class="info-value">${getValue(assessmentData, 'clinicalImpression')}</span>
        </div>

        <div class="info-item full-width" style="background: white;">
            <span class="info-label">Intervention Plan:</span>
            <span class="info-value">${getValue(assessmentData, 'interventionPlan')}</span>
        </div>
    </div>

    <!-- Assessment Metadata -->
    <div class="subsection-title">Assessment Information</div>
    <div class="info-grid">
        <div class="info-item">
            <span class="info-label">Assessed By:</span>
            <span class="info-value">${getValue(assessmentData, 'assessorName')}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Assessment Date:</span>
            <span class="info-value">${formatDate(assessmentData?.assessmentDate)}</span>
        </div>
        <div class="info-item">
            <span class="info-label">Report Generated:</span>
            <span class="info-value">${formatDate(new Date())}</span>
        </div>
    </div>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
    <script>
        function downloadPDF() {
            const element = document.body;
            const opt = {
                margin: [0.4, 0.4, 0.65, 0.4],
                filename: 'SLA_Report_${selectedUser?.registrationNo || 'Unknown'}_${new Date().toISOString().split("T")[0]}.pdf',
                image: { type: 'jpeg', quality: 0.95 },
                html2canvas: { 
                    scale: 2.5,
                    useCORS: true,
                    logging: false,
                    letterRendering: true
                },
                jsPDF: { 
                    unit: 'in', 
                    format: 'a4', 
                    orientation: 'portrait',
                    compress: true
                },
                pagebreak: { 
                    mode: ['avoid-all', 'css', 'legacy'],
                    before: '.page-break',
                    avoid: ['.info-grid', '.info-item', 'table', 'tr', '.summary-box']
                }
            };
            
            html2pdf().set(opt).from(element).toPdf().get('pdf').then(function(pdf) {
                const totalPages = pdf.internal.getNumberOfPages();
                const pageWidth = pdf.internal.pageSize.getWidth();
                const pageHeight = pdf.internal.pageSize.getHeight();
                
                const currentDate = new Date();
                const day = String(currentDate.getDate()).padStart(2, '0');
                const month = String(currentDate.getMonth() + 1).padStart(2, '0');
                const year = currentDate.getFullYear();
                const formattedDate = day + '/' + month + '/' + year;
                
                for (let i = 1; i <= totalPages; i++) {
                    pdf.setPage(i);
                    pdf.setFontSize(8);
                    pdf.setTextColor(120);
                    
                    pdf.text(
                        'SLA Report Generated by System | ' + formattedDate, 
                        0.5, 
                        pageHeight - 0.3, 
                        { align: 'left' }
                    );
                    
                    pdf.text(
                        'Page ' + i + ' of ' + totalPages, 
                        pageWidth - 0.5, 
                        pageHeight - 0.3, 
                        { align: 'right' }
                    );
                }
            }).save();
        }

        window.focus();
    </script>
</body>
</html>`;

    // If modal mode, return the HTML content
    if (modalMode) {
        return reportContent;
    }

    // Open new window with the report
    const newWindow = window.open('', '_blank', 'width=800,height=600');
    if (newWindow) {
        newWindow.document.write(reportContent);
        newWindow.document.close();
    } else {
        // Fallback: create downloadable HTML file
        const blob = new Blob([reportContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `SLA_Report_${selectedUser?.registrationNo || 'Unknown'}_${new Date().toISOString().split('T')[0]}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
};

export default generateSpeechAssessmentReport;
