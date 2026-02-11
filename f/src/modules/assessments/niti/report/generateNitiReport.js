/**
 * generateNitiReport.js
 * Generates NIEPID Indian Test of Intelligence Report in HTML format
 * EXACTLY matching the official NIEPID report template
 */

export function generateNitiReport(data, includeDownloadScript = false) {

  // Debug logging
  console.log('===== generateNitiReport START =====');
  console.log('Received data:', data);
  console.log('childInfo:', data?.childInfo);
  console.log('subtestScores length:', data?.subtestScores?.length);
  console.log('fullScaleIQ:', data?.fullScaleIQ);
  console.log('sumOfScaledScores:', data?.sumOfScaledScores);
  console.log('===================================');

  const {
    childInfo = {},
    subtestScores = [],
    factorScores = [],
    sumOfScaledScores = 0,
    fullScaleIQ = 0,
    percentile = 0,
    confidenceInterval = {},
    profilePoints = [],
    schoolLogoDataUrl = null,
    schoolName = '',
    schoolRegNumber = '',
    schoolType = '',
    schoolBuildingNumber = '',
    schoolStreet = '',
    schoolDistrict = '',
    schoolState = '',
    schoolPincode = ''
  } = data;

  // Helper function to get subtest score by name
  const getSubtestByName = (name) => {
    return subtestScores.find(s => s.subtestName === name) || { rawScore: 0, scaledScore: 0 };
  };

  // Define dimension groups as per NIEPID template
  const dimensionGroups = [
    {
      title: 'Knowledge',
      dimensions: [
        { name: 'Vocabulary', key: 'Vocabulary' },
        { name: 'Information', key: 'Information' },
        { name: 'Comprehension', key: 'Comprehension' }
      ]
    },
    {
      title: 'Fluid Reasoning',
      dimensions: [
        { name: 'Verbal Analogies', key: 'Verbal Analogies' },
        { name: 'Object Series', key: 'Object Series' }
      ]
    },
    {
      title: 'Quantitative Reasoning',
      dimensions: [
        { name: 'Arithmetic', key: 'Arithmetic' }
      ]
    },
    {
      title: 'Visual Spatial Reasoning',
      dimensions: [
        { name: 'Spatial Concepts', key: 'Spatial Concepts' },
        { name: 'Square Construction', key: 'Square Construction' }
      ]
    },
    {
      title: 'Working Memory',
      dimensions: [
        { name: 'Digit Span Forward', key: 'Digit Span Forward' },
        { name: 'Digit Span Backward', key: 'Digit Span Backward' },
        { name: 'Number Name Sequence', key: 'Number Name Sequence' }
      ]
    }
  ];

  // All dimensions in order for profile grid (EXACT ORDER FROM JPG)
  const allDimensions = [
    { name: 'Vocabulary', key: 'Vocabulary', abbr: 'VC' },
    { name: 'Information', key: 'Information', abbr: 'IN' },
    { name: 'Comprehension', key: 'Comprehension', abbr: 'CO' },
    { name: 'Verbal Analogies', key: 'Verbal Analogies', abbr: 'VA' },
    { name: 'Object Series', key: 'Object Series', abbr: 'OS' },
    { name: 'Arithmetic', key: 'Arithmetic', abbr: 'AR' },
    { name: 'Spatial Concepts', key: 'Spatial Concepts', abbr: 'SC' },
    { name: 'Square Construction', key: 'Square Construction', abbr: 'SQ' },
    { name: 'Digit Span Forward', key: 'Digit Span Forward', abbr: 'DF' },
    { name: 'Digit Span Backward', key: 'Digit Span Backward', abbr: 'DB' },
    { name: 'Number Name Sequence', key: 'Number Name Sequence', abbr: 'NS' }
  ];

  // Generate the conversion table rows grouped by factor
  const generateConversionRows = () => {
    let rows = '';

    dimensionGroups.forEach((group, groupIndex) => {
      // Dimension rows
      group.dimensions.forEach((dim, dimIndex) => {
        const score = getSubtestByName(dim.key);
        const isFirst = dimIndex === 0;
        const rowspan = group.dimensions.length;

        rows += `<tr>`;
        rows += `<td class="dimension-name">${dim.name}</td>`;
        rows += `<td class="score-cell">${score.rawScore.toString().padStart(2, '0')}</td>`;
        rows += `<td class="score-cell">${score.scaledScore.toString().padStart(2, '0')}</td>`;

        // Factor sum column (only on first row of group)
        if (isFirst) {
          const factorScore = factorScores.find(f => f.factorName === group.title);
          const factorSum = factorScore ? factorScore.sumOfScaledScores : 0;
          rows += `<td class="factor-sum-cell" rowspan="${rowspan}">${factorSum}</td>`;
        }

        // Factor name column (only on first row of group)
        if (isFirst) {
          rows += `<td class="factor-name-cell" rowspan="${rowspan}">${group.title}</td>`;
        }

        rows += `</tr>`;
      });
    });

    // Total sum row
    rows += `
      <tr class="total-sum-row">
        <td colspan="2" class="total-sum-label">Sum of Scaled Scores</td>
        <td class="total-sum-value">${sumOfScaledScores}</td>
        <td colspan="2" class="full-scale-label">Full Scale</td>
      </tr>
    `;

    return rows;
  };

  // Generate profile grid with STARS and CONNECTED LINES
  const generateProfileGrid = () => {
  let rows = '';

  const scores = allDimensions.map(dim => {
    const score = getSubtestByName(dim.key);
    return score.scaledScore;
  });

  const scoresJson = JSON.stringify(scores);

  // Use ABBREVIATED category names
  const categoryGroups = [
    { name: 'Know-<br>ledge', span: 3 },           // VC, IN, CO
    { name: 'Fluid<br>Reason-<br>ing', span: 2 },  // VA, OS
    { name: 'Quanti-<br>tative<br>Reason-<br>ing', span: 1 }, // AR
    { name: 'Visual<br>Spatial<br>Reason-<br>ing', span: 2 }, // SC, SQ
    { name: 'Work-<br>ing<br>Memory', span: 3 }    // DF, DB, NS
  ];

  // Category header row with line breaks
  let categoryRow = '<tr class="profile-category-row"><th class="profile-sc-header"></th>';
  categoryGroups.forEach(cat => {
    categoryRow += `<th class="profile-category-header-multiline" colspan="${cat.span}">${cat.name}</th>`;
  });
  categoryRow += '</tr>';
  rows = categoryRow;

  // Column headers
  let headerRow = '<tr><th class="profile-sc-header">SC</th>';
  allDimensions.forEach(dim => {
    headerRow += `<th class="profile-header">${dim.abbr}</th>`;
  });
  headerRow += '</tr>';
  rows += headerRow;

  // Score rows (19 down to 1)
  for (let row = 19; row >= 1; row--) {
    rows += `<tr><td class="profile-row-label">${row}</td>`;

    allDimensions.forEach((dim, colIndex) => {
      const score = getSubtestByName(dim.key);
      const isMarked = score.scaledScore === row;
      rows += `<td class="profile-cell ${isMarked ? 'marked' : ''}" id="cell-${colIndex}-${row}"></td>`;
    });

    rows += '</tr>';
  }

  return {
    tableRows: rows,
    svgPaths: '',
    scoresData: scoresJson
  };
};



  // const profileData = generateProfileGrid();

  // Separate SVG generation with CORRECTED math
  function generateSVGForProfile(scores) {
    let paths = '';

    const cellWidth = 20;
    const cellHeight = 15;

    // Calculate positions based on cell centers
    const positions = scores.map((score, colIndex) => {
      if (score === 0) return null;

      // X position: First column (28px) + column * width + half width
      const x = 28 + (colIndex * cellWidth) + (cellWidth / 2);

      // Y position: Header (20px) + (19-score) * height + half height
      // Score 19 should be at row 0, Score 1 should be at row 18
      const rowIndex = 19 - score;  // This gives 0 for score 19, 18 for score 1
      const y = 20 + (rowIndex * cellHeight) + (cellHeight / 2);

      return { x, y, score, col: colIndex };
    });

    console.log('=== SVG Positions ===');
    positions.forEach((pos, i) => {
      if (pos) {
        console.log(`${allDimensions[i].abbr}: Score ${pos.score} at (${pos.x}, ${pos.y})`);
      }
    });

    // Draw lines
    for (let i = 0; i < positions.length - 1; i++) {
      const pos1 = positions[i];
      const pos2 = positions[i + 1];

      if (pos1 && pos2) {
        paths += `<line x1="${pos1.x}" y1="${pos1.y}" x2="${pos2.x}" y2="${pos2.y}" stroke="#0066CC" stroke-width="1.5" />`;
      }
    }

    // Draw circles
    positions.forEach((pos) => {
      if (pos) {
        paths += `<circle cx="${pos.x}" cy="${pos.y}" r="4" fill="#fff" stroke="#0066CC" stroke-width="2" />`;
      }
    });

    return paths;
  }



  // Format date helper
  const formatDate = (dateString) => {
    if (!dateString) return { year: '', month: '', day: '' };
    const date = new Date(dateString);
    return {
      year: date.getFullYear(),
      month: String(date.getMonth() + 1).padStart(2, '0'),
      day: String(date.getDate()).padStart(2, '0')
    };
  };

  const dob = formatDate(childInfo.dateOfBirth);
  const dot = formatDate(childInfo.dateOfTesting);
  const profileData = generateProfileGrid();

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>NITI Assessment Report - ${childInfo.name || 'N/A'}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    @page {
      size: A4;
      margin: 8mm;
    }

    body {
      font-family: Arial, sans-serif;
      font-size: 9pt;
      line-height: 1.2;
      color: #000;
      background: #fff;
    }

    .report-container {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      background: white;
      padding: 10mm;
      position: relative;
    }

    /* ========== HEADER ========== */
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
      padding-bottom: 5px;
      border-bottom: 3px solid #000;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .header-logo {
      width: 50px;
      height: 50px;
    }

    .header-title {
      font-size: 14pt;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      line-height: 1.3;
    }

    .record-form-btn {
      background: #0066CC;
      color: white;
      padding: 8px 20px;
      border-radius: 6px;
      font-weight: bold;
      font-size: 11pt;
    }

    /* ========== CHILD INFO ========== */
    .info-section {
      display: grid;
      grid-template-columns: 1fr 300px;
      gap: 20px;
      margin-bottom: 10px;
    }

    .info-left {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .info-row {
      display: flex;
      align-items: baseline;
      gap: 8px;
      padding: 2px 0;
      border-bottom: 1px solid #000;
    }

    .info-label {
      font-weight: normal;
      min-width: 70px;
    }

    .info-value {
      flex: 1;
      padding-left: 10px;
    }

    .info-right {
      display: flex;
      flex-direction: column;
      gap: 0;
    }

    .date-table {
      width: 100%;
      border-collapse: collapse;
      border: 2px solid #000;
    }

    .date-table th,
    .date-table td {
      border: 1px solid #000;
      padding: 4px 6px;
      text-align: center;
      font-size: 9pt;
    }

    .date-table th {
      background: #f5f5f5;
      font-weight: bold;
    }

    .date-table th:first-child {
      text-align: left;
      padding-left: 8px;
      width: 60px;
    }

    /* ========== MAIN CONTENT ========== */
    .main-content {
      display: grid;
      grid-template-columns: 470px 1fr;
      gap: 10px;
      margin-bottom: 10px;
    }

    /* Conversion Table */
    .conversion-section {
      border: 2px solid #000;
      padding: 0;
    }

    .section-title {
      font-weight: bold;
      font-size: 10pt;
      text-align: center;
      background: #0066CC;
      color: white;
      padding: 6px;
      margin: 0;
    }

    .conversion-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 8px;
    }

    .conversion-table th,
    .conversion-table td {
      border: 1px solid #000;
      padding: 5px 8px;
      font-size: 9pt;
    }

    .conversion-table th {
      background: #e0e0e0;
      font-weight: bold;
      text-align: center;
    }

    .dimension-name {
      text-align: left;
      padding-left: 12px !important;
    }

    .score-cell {
  text-align: center;
  font-weight: bold;  /* Change from 'normal' to 'bold' */
  width: 60px;
  color: #0066CC;  /* ADD THIS */
}


    .factor-sum-cell {
  text-align: center;
  font-weight: bold;
  width: 80px;
  background: #f8f8f8;
  color: #0066CC;  /* ADD THIS */
}


    .factor-name-cell {
      text-align: left;
      padding-left: 10px !important;
      background: #f8f8f8;
    }

    .total-sum-row {
      background: #f0f0f0;
      font-weight: bold;
    }

    .total-sum-label {
      text-align: left;
      padding-left: 12px !important;
    }

    .total-sum-value {
  text-align: center;
  font-weight: bold;  /* ADD THIS */
  color: #0066CC;  /* ADD THIS */
}


    .full-scale-label {
      text-align: left;
      padding-left: 10px !important;
    }

/* Profile Grid */
.profile-section {
  border: 2px solid #000;
  padding: 0;
  position: relative;
}

.profile-wrapper {
  position: relative;
  overflow: visible;
}

.profile-svg {
  position: absolute;
  top: 8px;  /* Match table margin-top */
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 10;
}

.profile-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 7pt;
  margin-top: 8px;
  position: relative;
  z-index: 0;
}

.profile-table th,
.profile-table td {
  border: 1px solid #999;
  padding: 0;
  text-align: center;
  vertical-align: middle;
}

.profile-sc-header {
  background: #e0e0e0;
  font-weight: bold;
  width: 28px;
  height: 20px;
  writing-mode: horizontal-tb !important;
}

.profile-header {
  background: #e0e0e0;
  font-weight: bold;
  font-size: 7pt;
  width: 20px;
  height: 20px;
  padding: 0;
}

.profile-row-label {
  font-weight: bold;
  background: #f5f5f5;
  width: 28px;
  height: 15px;
  font-size: 8pt;
  line-height: 15px;
}

.profile-cell {
  width: 20px;
  height: 15px;
  background: #fff;
  position: relative;
  line-height: 15px;
  vertical-align: middle;
}

/* Category headers above profile columns */
.profile-category-row {
  background: #f5f5f5;
  height: 60px; /* Taller row for vertical text */
}

.profile-category-header {
  background: #f5f5f5;
  font-weight: bold;
  font-size: 7pt;
  padding: 4px 1px;
  text-align: center;
  border-left: 1px solid #999;
  border-right: 1px solid #999;
  border-top: 1px solid #999;
  vertical-align: middle;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  line-height: 1.2;
  letter-spacing: 0.5px;
}

.profile-category-header-rotated {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: 7pt;
  padding: 8px 2px;
}

.profile-category-header-multiline {
  background: #f5f5f5;
  font-weight: bold;
  font-size: 6pt;
  padding: 3px 1px;
  text-align: center;
  border-left: 1px solid #999;
  border-right: 1px solid #999;
  border-top: 1px solid #999;
  vertical-align: middle;
  line-height: 1.1;
  height: 45px;
}

    /* ========== BOTTOM SUMMARY - PERFECT VERTICAL ALIGNMENT ========== */
.summary-section {
  margin-top: 10px;
}

.summary-grid {
  display: flex;
  gap: 0;
  align-items: stretch;
  height: 100px; /* Increased from 80px to 100px */
}

.summary-table {
  border-collapse: collapse;
  height: 100%;
}

.summary-table th,
.summary-table td {
  border: 2px solid #000;
  padding: 0;
  text-align: center;
  font-size: 9pt;
  vertical-align: middle;
}

.summary-table th {
  background: #d8d8d8;
  font-weight: bold;
  height: 44px; /* Keep header height */
}

.summary-table td {
  height: 72px; /* Increased from 52px to 72px */
  color: #0066CC;
}


/* Scale Column */
.scale-table {
  width: 180px;
}

.scale-table td {
  line-height: 1.2;
  font-size: 9pt;
  color: #000;  /* ADD THIS to override */
}


/* Sum of Scaled Scores Column */
.sum-table {
  width: 130px;
}

.sum-table th {
  line-height: 1.2;
  font-size: 8pt;
}

.sum-table td {
  font-size: 13pt;
  font-weight: bold;
}

/* Percentile Column */
.percentile-table {
  width: 100px;
}

.percentile-table td {
  font-size: 13pt;
  font-weight: bold;
}

/* Confidence Interval Column */
.confidence-table {
  width: 180px;
}

.confidence-table thead tr:first-child th {
  height: 14px; /* Half height for main header */
  line-height: 1;
  font-size: 8pt;
  padding: 2px;
}

.confidence-table thead tr:last-child th {
  height: 14px; /* Half height for sub headers */
  line-height: 1;
  font-size: 8pt;
  padding: 2px;
}

.confidence-table td {
  font-size: 9pt;
  font-weight: bold;
}

/* Full Scale IQ Column */
.fsiq-table {
  width: 140px;
}

.fsiq-table td {
  font-size: 24pt;
  font-weight: bold;
}


    /* School Footer */
    .school-footer {
      margin-top: 15px;
      padding-top: 8px;
      border-top: 1px solid #ccc;
      font-size: 7pt;
      text-align: center;
      color: #666;
    }

    /* Print Styles */
    @media print {
      body {
        margin: 0;
        padding: 0;
      }

      .report-container {
        margin: 0;
        padding: 8mm;
      }

      .record-form-btn {
        background: #0066CC !important;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }

      .section-title {
        background: #0066CC !important;
        color: white !important;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }

      .summary-table th {
        background: #d8d8d8 !important;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    }
  </style>
</head>
<body>
  <div class="report-container">
    
    <!-- [All previous sections remain the same: Header, Child Info, Main Content] -->
    
    <!-- ========== HEADER ========== -->
    <div class="header">
      <div class="header-left">
        ${schoolLogoDataUrl ? `<img src="${schoolLogoDataUrl}" alt="NIEPID Logo" class="header-logo" />` :
      `<svg width="50" height="50" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="45" fill="#0066CC" stroke="#000" stroke-width="2"/>
            <circle cx="50" cy="35" r="12" fill="#fff"/>
            <path d="M 25 70 Q 50 55 75 70" fill="#fff"/>
          </svg>`}
        <div class="header-title">NIEPID INDIAN TEST OF<br>INTELLIGENCE</div>
      </div>
      <div class="record-form-btn">Record Form</div>
    </div>

    <!-- ========== CHILD INFORMATION ========== -->
    <div class="info-section">
      <div class="info-left">
        <div class="info-row">
          <span class="info-label">Name :</span>
          <span class="info-value">${childInfo.name || 'N/A'}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Sex :</span>
          <span class="info-value">${childInfo.sex || 'N/A'}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Examiner :</span>
          <span class="info-value">${childInfo.examiner || 'N/A'}</span>
        </div>
      </div>

      <div class="info-right">
        <table class="date-table">
          <tr>
            <th></th>
            <th>Year</th>
            <th>Month</th>
            <th>Day</th>
          </tr>
          <tr>
            <th>DOT :</th>
            <td>${dot.year}</td>
            <td>${dot.month}</td>
            <td>${dot.day}</td>
          </tr>
          <tr>
            <th>DOB :</th>
            <td>${dob.year}</td>
            <td>${dob.month}</td>
            <td>${dob.day}</td>
          </tr>
          <tr>
            <th>Age :</th>
            <td>${childInfo.ageYears || 0}</td>
            <td>${childInfo.ageMonths || 0}</td>
            <td>${childInfo.ageDays || 0}</td>
          </tr>
        </table>
      </div>
    </div>

    <!-- ========== MAIN CONTENT ========== -->
    <div class="main-content">
      
      <div class="conversion-section">
        <div class="section-title">Total Raw Score to Scaled Score Conversions</div>
        
        <table class="conversion-table">
          <thead>
            <tr>
              <th style="width: 40%;">Dimensions</th>
              <th style="width: 15%;">Raw<br>Scores</th>
              <th style="width: 15%;">Scaled<br>Scores</th>
              <th style="width: 15%;">Sum of<br>Scaled Scores</th>
              <th style="width: 15%;">Factors</th>
            </tr>
          </thead>
          <tbody>
            ${generateConversionRows()}
          </tbody>
        </table>
      </div>

      <div class="profile-section">
  <div class="section-title">Dimension Scaled Score Profile</div>
  
  <div class="profile-wrapper">
    <svg class="profile-svg" id="profileSvg" xmlns="http://www.w3.org/2000/svg"></svg>
    
    <table class="profile-table" id="profileTable">
      <tbody>
        ${profileData.tableRows}
      </tbody>
    </table>
  </div>
</div>

<script>
  window.addEventListener('DOMContentLoaded', function() {
    const scores = ${profileData.scoresData};
    const dimensions = ${JSON.stringify(allDimensions.map(d => d.abbr))};
    
    console.log('Drawing profile with scores:', scores);
    
    const svg = document.getElementById('profileSvg');
    const table = document.getElementById('profileTable');
    
    let paths = '';
    const positions = [];
    
    scores.forEach((score, colIndex) => {
      if (score > 0) {
        const cell = document.getElementById('cell-' + colIndex + '-' + score);
        if (cell) {
          const cellRect = cell.getBoundingClientRect();
          const tableRect = table.getBoundingClientRect();
          
          const x = cellRect.left - tableRect.left + (cellRect.width / 2);
          const y = cellRect.top - tableRect.top + (cellRect.height / 4) - 4;
          
          positions.push({ x, y, score, col: colIndex });
          console.log(dimensions[colIndex] + ' (score ' + score + '): ' + x + ', ' + y);
        }
      } else {
        positions.push(null);
      }
    });
    
    // Draw lines
    for (let i = 0; i < positions.length - 1; i++) {
      const pos1 = positions[i];
      const pos2 = positions[i + 1];
      
      if (pos1 && pos2) {
        paths += '<line x1="' + pos1.x + '" y1="' + pos1.y + '" x2="' + pos2.x + '" y2="' + pos2.y + '" stroke="#0066CC" stroke-width="1.5" />';
      }
    }
    
    // Draw circles
    positions.forEach(function(pos) {
      if (pos) {
        paths += '<circle cx="' + pos.x + '" cy="' + pos.y + '" r="4" fill="#fff" stroke="#0066CC" stroke-width="2" />';
      }
    });
    
    svg.innerHTML = paths;
  });
</script>

    </div>

   <!-- ========== BOTTOM SUMMARY - PERFECT ALIGNMENT ========== -->
<div class="summary-section">
  <div class="summary-grid">
    
    <!-- Scale -->
    <table class="summary-table scale-table">
      <thead>
        <tr>
          <th>Scale</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>NIEPID Indian<br>Test of<br>Intelligence</strong></td>
        </tr>
      </tbody>
    </table>

    <!-- Sum of Scaled Scores -->
    <table class="summary-table sum-table">
      <thead>
        <tr>
          <th>Sum of<br>Scaled Scores</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>${sumOfScaledScores}</td>
        </tr>
      </tbody>
    </table>

    <!-- Percentile -->
    <table class="summary-table percentile-table">
      <thead>
        <tr>
          <th>Percentile</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>${percentile}</td>
        </tr>
      </tbody>
    </table>

    <!-- Confidence Interval -->
    <table class="summary-table confidence-table">
      <thead>
        <tr>
          <th colspan="2">Confidence<br>Interval</th>
        </tr>
        <tr>
          <th>90%</th>
          <th>95%</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>${confidenceInterval.confidence90Lower || ''}-${confidenceInterval.confidence90Upper || ''}</td>
          <td>${confidenceInterval.confidence95Lower || ''}-${confidenceInterval.confidence95Upper || ''}</td>
        </tr>
      </tbody>
    </table>

    <!-- Full Scale IQ -->
    <table class="summary-table fsiq-table">
      <thead>
        <tr>
          <th>Full Scale IQ</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>${fullScaleIQ}</td>
        </tr>
      </tbody>
    </table>

  </div>
</div>


    <!-- School Footer -->
    ${schoolName ? `
    <div class="school-footer">
      <strong>${schoolName}</strong><br>
      ${schoolRegNumber ? `Reg. No: ${schoolRegNumber} | ` : ''}
      ${schoolType ? `Type: ${schoolType} | ` : ''}
      ${schoolBuildingNumber || ''} ${schoolStreet || ''}, 
      ${schoolDistrict || ''}, ${schoolState || ''} - ${schoolPincode || ''}
    </div>
    ` : ''}

  </div>

  ${includeDownloadScript ? `
  <script>
    window.downloadPDF = function() {
      window.print();
    };
  </script>
  ` : ''}

</body>
</html>
  `;

  return html;
}

export default generateNitiReport;
