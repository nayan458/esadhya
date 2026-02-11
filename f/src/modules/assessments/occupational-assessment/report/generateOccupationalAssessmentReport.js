// generateOccupationalAssessmentReport.js

const generateOccupationalAssessmentReport = (data, modalMode = false) => {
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

    // Render status/remarks field
    const renderStatusRemarks = (data, label) => {
        if (!data) return `<div class="info-item full-width"><span class="info-label">${label}:</span><span class="info-value">Not assessed</span></div>`;
        return `
            <div class="info-item full-width">
                <span class="info-label">${label}:</span>
                <span class="info-value">
                    <strong>Status:</strong> ${data.status || 'N/A'} 
                    ${data.remarks ? `<br><strong>Remarks:</strong> ${data.remarks}` : ''}
                </span>
            </div>
        `;
    };

    // Render left/right/remarks field
    const renderLeftRightRemarks = (data, label) => {
        if (!data) return `<div class="info-item full-width"><span class="info-label">${label}:</span><span class="info-value">Not assessed</span></div>`;
        return `
            <div class="info-item full-width">
                <span class="info-label">${label}:</span>
                <span class="info-value">
                    <strong>Right:</strong> ${data.right || 'N/A'} | 
                    <strong>Left:</strong> ${data.left || 'N/A'}
                    ${data.remarks ? `<br><strong>Remarks:</strong> ${data.remarks}` : ''}
                </span>
            </div>
        `;
    };

    // Render reflex evaluation
    const renderReflex = (reflex, label) => {
        if (!reflex) return `<tr><td>${label}</td><td colspan="3">Not assessed</td></tr>`;
        return `
            <tr>
                <td>${label}</td>
                <td>${reflex.ageRange || 'N/A'}</td>
                <td>${reflex.status || 'N/A'}</td>
                <td>${reflex.remarks || '-'}</td>
            </tr>
        `;
    };

    const reportContent = `
<!DOCTYPE html>
<html>
<head>
    <title>Occupational Therapy Assessment - ${selectedUser?.registrationNo || 'Unknown'}</title>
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
            background: linear-gradient(45deg, #2196F3 30%, #21CBF3 90%); /* ✅ BLUE GRADIENT */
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
            background: linear-gradient(45deg, #2196F3 30%, #21CBF3 90%); /* ✅ BLUE GRADIENT */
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
            background-color: #E3F2FD; /* ✅ LIGHT BLUE BACKGROUND */
            padding: 10px 12px;
            margin: 15px 0 10px 0;
            font-size: 15px;
            font-weight: bold;
            border-left: 4px solid #2196F3; /* ✅ BLUE BORDER */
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
            color: #2196F3; /* ✅ BLUE TEXT */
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
            background: linear-gradient(45deg, #2196F3 30%, #21CBF3 90%); /* ✅ BLUE GRADIENT */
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
            background: linear-gradient(45deg, #2196F3 30%, #21CBF3 90%); /* ✅ BLUE GRADIENT */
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
            background: linear-gradient(45deg, #2196F3 30%, #21CBF3 90%); /* ✅ BLUE GRADIENT */
            color: white;
            border-radius: 12px;
            font-size: 13px;
            font-weight: bold;
            margin-left: 10px;
        }
        .reflex-table td:first-child {
            font-weight: 600;
            color: #333;
        }
        .motor-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
            margin: 12px 0;
        }
        .limb-box {
            border: 2px solid #2196F3; /* ✅ BLUE BORDER */
            border-radius: 8px;
            padding: 14px;
            background: #F3F8FE; /* ✅ LIGHT BLUE BACKGROUND */
            page-break-inside: avoid;
        }
        .limb-box-title {
            font-weight: bold;
            color: #2196F3; /* ✅ BLUE TEXT */
            margin-bottom: 10px;
            font-size: 15px;
        }
        .skills-list {
            margin: 10px 0;
            padding-left: 22px;
        }
        .skills-list li {
            margin: 5px 0;
            font-size: 14px;
            line-height: 1.5;
        }
        .summary-box {
            background: #F3F8FE; /* ✅ LIGHT BLUE BACKGROUND */
            border-left: 4px solid #2196F3; /* ✅ BLUE BORDER */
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
            <h1>OCCUPATIONAL THERAPY ASSESSMENT (OTA)</h1>
            <p>Comprehensive Occupational Therapy Evaluation Report</p>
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

    <!-- SECTION 2: MEDICAL HISTORY -->
    <div class="section-title">SECTION 2: MEDICAL HISTORY</div>
    
    <div class="info-grid">
        <div class="info-item full-width">
            <span class="info-label">Chief Complaints:</span>
            <span class="info-value">${getValue(assessmentData, 'medicalHistory.chiefComplaints')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Medical & Family History:</span>
            <span class="info-value">${getValue(assessmentData, 'medicalHistory.medicalFamilyHistory')}</span>
        </div>
        <div class="info-item full-width">
            <span class="info-label">Developmental History:</span>
            <span class="info-value">${getValue(assessmentData, 'medicalHistory.developmentalHistory')}</span>
        </div>
    </div>

    <div class="subsection-title">Clinical Observations</div>
    <div class="info-grid">
        ${renderStatusRemarks(assessmentData?.medicalHistory?.observations?.builtNourishment, 'Built & Nourishment')}
        ${renderStatusRemarks(assessmentData?.medicalHistory?.observations?.handDominance, 'Hand Dominance')}
        ${renderStatusRemarks(assessmentData?.medicalHistory?.observations?.activityLevel, 'Activity Level')}
    </div>

    <div class="subsection-title">Higher Functions</div>
    <div class="info-grid">
        ${renderStatusRemarks(assessmentData?.medicalHistory?.higherFunctions?.vision, 'Vision')}
        ${renderStatusRemarks(assessmentData?.medicalHistory?.higherFunctions?.hearing, 'Hearing')}
        ${renderStatusRemarks(assessmentData?.medicalHistory?.higherFunctions?.speech, 'Speech')}
    </div>

    <div class="page-break"></div>

    <!-- SECTION 3: REFLEX EVALUATION -->
    <div class="section-title">SECTION 3: REFLEX EVALUATION</div>

    <div class="subsection-title">Primitive Reflexes</div>
    <table class="reflex-table">
        <thead>
            <tr>
                <th>Reflex</th>
                <th>Age Range</th>
                <th>Status</th>
                <th>Remarks</th>
            </tr>
        </thead>
        <tbody>
            ${renderReflex(assessmentData?.reflexEvaluation?.primitive?.rooting, 'Rooting')}
            ${renderReflex(assessmentData?.reflexEvaluation?.primitive?.sucking, 'Sucking')}
            ${renderReflex(assessmentData?.reflexEvaluation?.primitive?.palmarGrasp, 'Palmar Grasp')}
            ${renderReflex(assessmentData?.reflexEvaluation?.primitive?.plantarGrasp, 'Plantar Grasp')}
        </tbody>
    </table>

    <div class="subsection-title">Spinal Reflexes</div>
    <table class="reflex-table">
        <thead>
            <tr>
                <th>Reflex</th>
                <th>Age Range</th>
                <th>Status</th>
                <th>Remarks</th>
            </tr>
        </thead>
        <tbody>
            ${renderReflex(assessmentData?.reflexEvaluation?.spinal?.flexorWithdrawal, 'Flexor Withdrawal')}
            ${renderReflex(assessmentData?.reflexEvaluation?.spinal?.extensorThrust, 'Extensor Thrust')}
            ${renderReflex(assessmentData?.reflexEvaluation?.spinal?.crossedExtension, 'Crossed Extension')}
        </tbody>
    </table>

    <div class="subsection-title">Brainstem Reflexes</div>
    <table class="reflex-table">
        <thead>
            <tr>
                <th>Reflex</th>
                <th>Age Range</th>
                <th>Status</th>
                <th>Remarks</th>
            </tr>
        </thead>
        <tbody>
            ${renderReflex(assessmentData?.reflexEvaluation?.brainstem?.atnr, 'ATNR (Asymmetrical Tonic Neck Reflex)')}
            ${renderReflex(assessmentData?.reflexEvaluation?.brainstem?.stnr, 'STNR (Symmetrical Tonic Neck Reflex)')}
            ${renderReflex(assessmentData?.reflexEvaluation?.brainstem?.tlr, 'TLR (Tonic Labyrinthine Reflex)')}
            ${renderReflex(assessmentData?.reflexEvaluation?.brainstem?.positiveSupportingReaction, 'Positive Supporting Reaction')}
            ${renderReflex(assessmentData?.reflexEvaluation?.brainstem?.negativeSupportingReaction, 'Negative Supporting Reaction')}
        </tbody>
    </table>

    <div class="subsection-title">Midbrain Reflexes</div>
    <table class="reflex-table">
        <thead>
            <tr>
                <th>Reflex</th>
                <th>Age Range</th>
                <th>Status</th>
                <th>Remarks</th>
            </tr>
        </thead>
        <tbody>
            ${renderReflex(assessmentData?.reflexEvaluation?.midbrain?.neckRighting, 'Neck Righting')}
            ${renderReflex(assessmentData?.reflexEvaluation?.midbrain?.bodyRightingOnBody, 'Body Righting on Body')}
            ${renderReflex(assessmentData?.reflexEvaluation?.midbrain?.bodyRightingOnHead, 'Body Righting on Head')}
            ${renderReflex(assessmentData?.reflexEvaluation?.midbrain?.labyrinthineRighting, 'Labyrinthine Righting')}
            ${renderReflex(assessmentData?.reflexEvaluation?.midbrain?.opticalRighting, 'Optical Righting')}
        </tbody>
    </table>

    <div class="subsection-title">Cortical-Equilibrium Reactions</div>
    <table class="reflex-table">
        <thead>
            <tr>
                <th>Position</th>
                <th>Age Range</th>
                <th>Status</th>
                <th>Remarks</th>
            </tr>
        </thead>
        <tbody>
            ${renderReflex(assessmentData?.reflexEvaluation?.corticalEquilibrium?.prone, 'Prone')}
            ${renderReflex(assessmentData?.reflexEvaluation?.corticalEquilibrium?.supine, 'Supine')}
            ${renderReflex(assessmentData?.reflexEvaluation?.corticalEquilibrium?.quadruped, 'Quadruped')}
            ${renderReflex(assessmentData?.reflexEvaluation?.corticalEquilibrium?.sitting, 'Sitting')}
            ${renderReflex(assessmentData?.reflexEvaluation?.corticalEquilibrium?.standing, 'Standing')}
            ${renderReflex(assessmentData?.reflexEvaluation?.corticalEquilibrium?.staggering, 'Staggering')}
        </tbody>
    </table>

    <div class="subsection-title">Automatic Reactions</div>
    <table class="reflex-table">
        <thead>
            <tr>
                <th>Reflex</th>
                <th>Age Range</th>
                <th>Status</th>
                <th>Remarks</th>
            </tr>
        </thead>
        <tbody>
            ${renderReflex(assessmentData?.reflexEvaluation?.automaticReactions?.moros, 'Moro\'s Reflex')}
            ${renderReflex(assessmentData?.reflexEvaluation?.automaticReactions?.landaus, 'Landau\'s Reflex')}
            ${renderReflex(assessmentData?.reflexEvaluation?.automaticReactions?.protectiveExtension, 'Protective Extension')}
        </tbody>
    </table>

    <div class="page-break"></div>

    <!-- SECTION 4: MOTOR EVALUATION -->
    <div class="section-title">SECTION 4: MOTOR EVALUATION</div>

    <div class="subsection-title">Muscle Tone</div>
    <div class="info-grid">
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.muscleTone?.upperExtremity, 'Upper Extremity')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.muscleTone?.lowerExtremity, 'Lower Extremity')}
    </div>

    <div class="subsection-title">Range of Motion</div>
    <div class="info-grid">
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.rangeOfMotion?.upperExtremity, 'Upper Extremity')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.rangeOfMotion?.lowerExtremity, 'Lower Extremity')}
    </div>

    <div class="subsection-title">Muscle Power</div>
    <div class="info-grid">
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.musclePower?.upperExtremity, 'Upper Extremity')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.musclePower?.lowerExtremity, 'Lower Extremity')}
    </div>

    <div class="subsection-title">Coordination</div>
    <div class="info-grid">
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.coordination?.eyeHand, 'Eye-Hand Coordination')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.coordination?.handToHand, 'Hand-to-Hand')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.coordination?.handToMouth, 'Hand-to-Mouth')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.coordination?.heelToKnee, 'Heel-to-Knee')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.coordination?.lowerExtremity, 'Lower Extremity')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.coordination?.footToObject, 'Foot-to-Object')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.coordination?.footToFoot, 'Foot-to-Foot')}
    </div>

    <div class="subsection-title">Associated & Involuntary Movements</div>
    <div class="info-grid">
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.associatedMovements?.upperExtremity, 'Associated Movements - Upper Extremity')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.associatedMovements?.lowerExtremity, 'Associated Movements - Lower Extremity')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.involuntaryMovements?.upperExtremity, 'Involuntary Movements - Upper Extremity')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.involuntaryMovements?.lowerExtremity, 'Involuntary Movements - Lower Extremity')}
    </div>

    <div class="subsection-title">Deep Tendon Reflexes (DTRs)</div>
    <table>
        <thead>
            <tr>
                <th>Reflex</th>
                <th>Right</th>
                <th>Left</th>
                <th>Remarks</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Biceps</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.biceps.right')}</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.biceps.left')}</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.biceps.remarks')}</td>
            </tr>
            <tr>
                <td>Triceps</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.triceps.right')}</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.triceps.left')}</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.triceps.remarks')}</td>
            </tr>
            <tr>
                <td>Supinator</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.supinator.right')}</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.supinator.left')}</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.supinator.remarks')}</td>
            </tr>
            <tr>
                <td>Knee</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.knee.right')}</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.knee.left')}</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.knee.remarks')}</td>
            </tr>
            <tr>
                <td>Ankle</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.ankle.right')}</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.ankle.left')}</td>
                <td>${getValue(assessmentData, 'motorEvaluation.reflexesDTRS.ankle.remarks')}</td>
            </tr>
        </tbody>
    </table>

    <div class="subsection-title">Clonus</div>
    <div class="info-grid">
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.clonus?.patellar, 'Patellar Clonus')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.clonus?.ankle, 'Ankle Clonus')}
    </div>

    <div class="subsection-title">Tightness, Contracture & Deformity</div>
    <div class="info-grid">
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.tightnessContractureDeformity?.upperExtremity, 'Upper Extremity')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.tightnessContractureDeformity?.lowerExtremity, 'Lower Extremity')}
    </div>

    <div class="subsection-title">Shortening & Wasting</div>
    <div class="info-grid">
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.shorteningWasting?.upperExtremity, 'Upper Extremity')}
        ${renderLeftRightRemarks(assessmentData?.motorEvaluation?.shorteningWasting?.lowerExtremity, 'Lower Extremity')}
    </div>

    <div class="subsection-title">Balance, Sensation & Posture</div>
    <div class="info-grid">
        ${renderStatusRemarks(assessmentData?.motorEvaluation?.balanceEvaluation, 'Balance Evaluation')}
        ${renderStatusRemarks(assessmentData?.motorEvaluation?.sensation, 'Sensation')}
        ${renderStatusRemarks(assessmentData?.motorEvaluation?.postureGaitEvaluation, 'Posture & Gait Evaluation')}
    </div>

    <div class="page-break"></div>

    <!-- SECTION 5: SENSORY EVALUATION -->
    <div class="section-title">SECTION 5: SENSORY SYSTEM EVALUATION</div>
    <div class="info-grid">
        ${renderStatusRemarks(assessmentData?.sensoryEvaluation?.visual, 'Visual')}
        ${renderStatusRemarks(assessmentData?.sensoryEvaluation?.auditory, 'Auditory')}
        ${renderStatusRemarks(assessmentData?.sensoryEvaluation?.olfactory, 'Olfactory')}
        ${renderStatusRemarks(assessmentData?.sensoryEvaluation?.gustatory, 'Gustatory')}
        ${renderStatusRemarks(assessmentData?.sensoryEvaluation?.tactile, 'Tactile')}
        ${renderStatusRemarks(assessmentData?.sensoryEvaluation?.proprioceptive, 'Proprioceptive')}
        ${renderStatusRemarks(assessmentData?.sensoryEvaluation?.vestibular, 'Vestibular')}
    </div>

    <div class="page-break"></div>

    <!-- SECTION 6: FUNCTIONAL EVALUATION -->
    <div class="section-title">SECTION 6: FUNCTIONAL EVALUATION</div>

    <div class="subsection-title">Gross Motor Skills</div>
    <div class="info-grid">
        ${renderStatusRemarks(assessmentData?.functionalEvaluation?.grossMotorSkills?.neckControl, 'Neck Control')}
        ${renderStatusRemarks(assessmentData?.functionalEvaluation?.grossMotorSkills?.comingUpToSit, 'Coming Up to Sit')}
        ${renderStatusRemarks(assessmentData?.functionalEvaluation?.grossMotorSkills?.sitting, 'Sitting')}
        ${renderStatusRemarks(assessmentData?.functionalEvaluation?.grossMotorSkills?.creeping, 'Creeping')}
        ${renderStatusRemarks(assessmentData?.functionalEvaluation?.grossMotorSkills?.crawling, 'Crawling')}
        ${renderStatusRemarks(assessmentData?.functionalEvaluation?.grossMotorSkills?.squatting, 'Squatting')}
        ${renderStatusRemarks(assessmentData?.functionalEvaluation?.grossMotorSkills?.kneeling, 'Kneeling')}
        ${renderStatusRemarks(assessmentData?.functionalEvaluation?.grossMotorSkills?.standing, 'Standing')}
        ${renderStatusRemarks(assessmentData?.functionalEvaluation?.grossMotorSkills?.stooping, 'Stooping')}
        ${renderStatusRemarks(assessmentData?.functionalEvaluation?.grossMotorSkills?.walking, 'Walking')}
        ${renderStatusRemarks(assessmentData?.functionalEvaluation?.grossMotorSkills?.stairClimbingUpstairs, 'Stair Climbing - Upstairs')}
        ${renderStatusRemarks(assessmentData?.functionalEvaluation?.grossMotorSkills?.stairClimbingDownstairs, 'Stair Climbing - Downstairs')}
    </div>

    <div class="subsection-title">Fine Motor Skills - Reach</div>
    <div class="info-grid">
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.reach?.forwards, 'Forwards')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.reach?.backwards, 'Backwards')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.reach?.sidewards, 'Sidewards')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.reach?.upwards, 'Upwards')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.reach?.downwards, 'Downwards')}
    </div>

    <div class="subsection-title">Fine Motor Skills - Grasp</div>
    <div class="info-grid">
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.grasp?.palmar, 'Palmar Grasp')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.grasp?.cylindrical, 'Cylindrical Grasp')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.grasp?.spherical, 'Spherical Grasp')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.grasp?.hook, 'Hook Grasp')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.grasp?.span, 'Span Grasp')}
    </div>

    <div class="subsection-title">Fine Motor Skills - Prehension</div>
    <div class="info-grid">
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.prehension?.pulpToPulp, 'Pulp-to-Pulp (Pincer)')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.prehension?.tipToTip, 'Tip-to-Tip (Fine Pincer)')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.prehension?.keyPinch, 'Key Pinch (Lateral)')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.prehension?.medialTripod, 'Medial Tripod')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.prehension?.lateralTripod, 'Lateral Tripod')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.prehension?.opponence, 'Opponence')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.prehension?.cascading, 'Cascading')}
    </div>

    <div class="subsection-title">In-Hand Manipulation & Strength</div>
    <div class="info-grid">
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.inHandManipulation?.translation, 'Translation')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.inHandManipulation?.rotation, 'Rotation')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.inHandManipulation?.shift, 'Shift')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.strength?.gripStrength, 'Grip Strength')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.strength?.pinchStrength, 'Pinch Strength')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.release, 'Release')}
        ${renderLeftRightRemarks(assessmentData?.functionalEvaluation?.fineMotorSkills?.handwritingSkills, 'Handwriting Skills')}
    </div>

    <div class="page-break"></div>

    <!-- SECTION 7: ORO-MOTOR EVALUATION -->
    <div class="section-title">SECTION 7: ORO-MOTOR EVALUATION</div>
    <div class="info-grid">
        ${renderStatusRemarks(assessmentData?.oroMotorEvaluation?.innerOralStatus, 'Inner Oral Status')}
        ${renderStatusRemarks(assessmentData?.oroMotorEvaluation?.outerOralStatus, 'Outer Oral Status')}
        ${renderStatusRemarks(assessmentData?.oroMotorEvaluation?.oroMotorAbilities, 'Oro-Motor Abilities')}
    </div>

    <div class="page-break"></div>

    <!-- SECTION 8: COGNITIVE & PERCEPTUAL EVALUATION -->
    <div class="section-title">SECTION 8: COGNITIVE & PERCEPTUAL EVALUATION</div>
    <div class="info-grid">
        ${renderStatusRemarks(assessmentData?.cognitivePerceptualEvaluation?.attentionConcentration, 'Attention & Concentration')}
        ${renderStatusRemarks(assessmentData?.cognitivePerceptualEvaluation?.orientation, 'Orientation')}
        ${renderStatusRemarks(assessmentData?.cognitivePerceptualEvaluation?.memory, 'Memory')}
        ${renderStatusRemarks(assessmentData?.cognitivePerceptualEvaluation?.conceptFormation, 'Concept Formation (Shape, Size, Color & Number)')}
        ${renderStatusRemarks(assessmentData?.cognitivePerceptualEvaluation?.figureGroundPerception, 'Figure-Ground Perception')}
        ${renderStatusRemarks(assessmentData?.cognitivePerceptualEvaluation?.bodyScheme, 'Body Scheme')}
        ${renderStatusRemarks(assessmentData?.cognitivePerceptualEvaluation?.judgment, 'Judgment')}
        ${renderStatusRemarks(assessmentData?.cognitivePerceptualEvaluation?.planningOrganization, 'Planning & Organization')}
        ${renderStatusRemarks(assessmentData?.cognitivePerceptualEvaluation?.problemSolving, 'Problem Solving')}
    </div>

    <div class="page-break"></div>

    <!-- SECTION 9: ACTIVITIES OF DAILY LIVING (ADL) EVALUATION -->
    <div class="section-title">SECTION 9: ACTIVITIES OF DAILY LIVING (ADL) EVALUATION</div>
    <div class="info-grid">
        ${renderStatusRemarks(assessmentData?.adlEvaluation?.selfCare, 'Self Care')}
        ${renderStatusRemarks(assessmentData?.adlEvaluation?.mobility, 'Mobility')}
        ${renderStatusRemarks(assessmentData?.adlEvaluation?.communication, 'Communication')}
        ${renderStatusRemarks(assessmentData?.adlEvaluation?.environmentalManipulation, 'Environmental Manipulation')}
        ${renderStatusRemarks(assessmentData?.adlEvaluation?.homeManagement, 'Home Management')}
        ${renderStatusRemarks(assessmentData?.adlEvaluation?.communityLivingSkills, 'Community Living Skills')}
    </div>

    <!-- SECTION 10: PLAY EVALUATION -->
    <div class="section-title">SECTION 10: PLAY EVALUATION</div>
    <div class="info-grid">
        ${renderStatusRemarks(assessmentData?.playEvaluation?.typeStageOfPlay, 'Type/Stage of Play')}
        ${renderStatusRemarks(assessmentData?.playEvaluation?.durationOfPlaySession, 'Duration of Play Session')}
    </div>

    <div class="page-break"></div>

    <!-- SECTION 11: SUMMARY & MANAGEMENT PLAN -->
    <div class="section-title">SECTION 11: SUMMARY, DIAGNOSIS & MANAGEMENT PLAN</div>

    <div class="summary-box">
        <div class="info-item full-width" style="background: white; margin-bottom: 15px;">
            <span class="info-label">Summary:</span>
            <span class="info-value">${getValue(assessmentData, 'summary')}</span>
        </div>

        <div class="info-item full-width" style="background: white; margin-bottom: 15px;">
            <span class="info-label">Provisional Diagnosis:</span>
            <span class="info-value">${getValue(assessmentData, 'provisionalDiagnosis')}</span>
        </div>

        <div class="info-item full-width" style="background: white;">
            <span class="info-label">Management Plan:</span>
            <span class="info-value">${getValue(assessmentData, 'managementPlan')}</span>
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
                filename: 'OTA_Report_${selectedUser?.registrationNo || 'Unknown'}_${new Date().toISOString().split("T")[0]}.pdf',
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
                    avoid: ['.info-grid', '.info-item', 'table', 'tr', '.summary-box', '.limb-box']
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
                        'OTA Report Generated by System | ' + formattedDate, 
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
        a.download = `OTA_Report_${selectedUser?.registrationNo || 'Unknown'}_${new Date().toISOString().split('T')[0]}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
};

export default generateOccupationalAssessmentReport;
