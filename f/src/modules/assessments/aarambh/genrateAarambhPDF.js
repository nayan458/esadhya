const generatePDF = (data) => {
    const { childInfo, baseline, firstAssessment, secondAssessment, thirdAssessment } = data;

    // Create a new window with the content
    const reportContent = `
<!DOCTYPE html>
<html>
<head>
    <title>AARAMBH Evaluation Report</title>
    <meta charset="utf-8">
    <style>
        @page {
            margin: 20px;
            size: A4;
        }
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            font-size: 12px;
            line-height: 1.4;
            color: #000;
        }
        .header {
            background-color: #2563eb;
            color: white;
            padding: 15px;
            text-align: center;
            font-size: 18px;
            font-weight: bold;
            margin-bottom: 20px;
        }
        .child-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 20px;
            font-weight: bold;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }
        th, td {
            border: 1px solid #000;
            padding: 8px;
            text-align: center;
        }
        th {
            background-color: #f0f0f0;
            font-weight: bold;
        }
        .assessment-title {
            background-color: #e5e7eb;
            font-weight: bold;
            text-align: center;
        }
        .qualitative-section {
            margin: 15px 0;
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
        }
        .qualitative-input {
            border: 1px solid #ccc;
            padding: 8px;
            min-height: 30px;
            width: 48%;
            box-sizing: border-box;
        }
        .remarks-table {
            margin-top: 20px;
        }
        .signatures {
            display: flex;
            justify-content: space-between;
            margin-top: 40px;
            padding-top: 20px;
        }
        .no-break {
            page-break-inside: avoid;
        }
        .print-button {
            background-color: #2563eb;
            color: white;
            border: none;
            padding: 10px 20px;
            margin: 20px;
            cursor: pointer;
            border-radius: 5px;
        }
        @media print {
            .print-button {
                display: none;
            }
            body {
                margin: 0;
                padding: 10px;
            }
        }
    </style>
</head>
<body>
   <button class="print-button" onclick="downloadPDF()">Download PDF</button>
    
    <div class="header">AARAMBH EVALUATION REPORT</div>
    
    <div class="child-info">
        <div>Name of the Child: ${childInfo.name}</div>
        <div>Date of birth: ${childInfo.dateOfBirth}</div>
    </div>
    <div style="margin-bottom: 20px; font-weight: bold;">Month: ${childInfo.month}</div>

    <!-- Baseline Assessment -->
    <table class="no-break">
        <tr>
            <th>SL. No</th>
            <th>Domain/Month</th>
            <th>Marks secured</th>
            <th>Maximum Marks</th>
        </tr>
        <tr class="assessment-title">
            <td colspan="4">Baseline</td>
        </tr>
        ${baseline.data.map((item, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${item.value}</td>
                <td>${item.securedMarks}</td>
                <td>${item.maxMarks}</td>
            </tr>
        `).join('')}
        <tr>
            <td colspan="2"><strong>Total Score</strong></td>
            <td><strong>${baseline.data.reduce((sum, item) => sum + item.securedMarks, 0)}</strong></td>
            <td></td>
        </tr>
    </table>

    <div class="qualitative-section">
        <div class="qualitative-input">Story: ${baseline.qualitativeReport.story || ''}</div>
        <div class="qualitative-input">Songs/Rhyme: ${baseline.qualitativeReport.songRhyme || ''}</div>
        <div class="qualitative-input">Conversation: ${baseline.qualitativeReport.conversation || ''}</div>
        <div class="qualitative-input">Creative Activities: ${baseline.qualitativeReport.creativeActivities || ''}</div>
        <div class="qualitative-input">Games: ${baseline.qualitativeReport.games || ''}</div>
    </div>

    ${firstAssessment ? `
    <!-- First Assessment -->
    <table class="no-break">
        <tr>
            <th>SL. No</th>
            <th>Domain/Month</th>
            <th>Marks secured</th>
            <th>Maximum Marks</th>
        </tr>
        <tr class="assessment-title">
            <td colspan="4">First Assessment</td>
        </tr>
        ${firstAssessment.data.map((item, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${item.value}</td>
                <td>${item.securedMarks}</td>
                <td>${item.maxMarks}</td>
            </tr>
        `).join('')}
        <tr>
            <td colspan="2"><strong>Total Score</strong></td>
            <td><strong>${firstAssessment.data.reduce((sum, item) => sum + item.securedMarks, 0)}</strong></td>
            <td></td>
        </tr>
    </table>

    <div class="qualitative-section">
        <div class="qualitative-input">Story: ${firstAssessment.qualitativeReport.story || ''}</div>
        <div class="qualitative-input">Songs/Rhyme: ${firstAssessment.qualitativeReport.songRhyme || ''}</div>
        <div class="qualitative-input">Conversation: ${firstAssessment.qualitativeReport.conversation || ''}</div>
        <div class="qualitative-input">Creative Activities: ${firstAssessment.qualitativeReport.creativeActivities || ''}</div>
        <div class="qualitative-input">Games: ${firstAssessment.qualitativeReport.games || ''}</div>
    </div>
    ` : ''}

    ${secondAssessment ? `
    <!-- Second Assessment -->
    <table class="no-break">
        <tr>
            <th>SL. No</th>
            <th>Domain/Month</th>
            <th>Marks secured</th>
            <th>Maximum Marks</th>
        </tr>
        <tr class="assessment-title">
            <td colspan="4">Second Assessment</td>
        </tr>
        ${secondAssessment.data.map((item, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${item.value}</td>
                <td>${item.securedMarks}</td>
                <td>${item.maxMarks}</td>
            </tr>
        `).join('')}
        <tr>
            <td colspan="2"><strong>Total Score</strong></td>
            <td><strong>${secondAssessment.data.reduce((sum, item) => sum + item.securedMarks, 0)}</strong></td>
            <td></td>
        </tr>
    </table>

    <div class="qualitative-section">
        <div class="qualitative-input">Story: ${secondAssessment.qualitativeReport.story || ''}</div>
        <div class="qualitative-input">Songs/Rhyme: ${secondAssessment.qualitativeReport.songRhyme || ''}</div>
        <div class="qualitative-input">Conversation: ${secondAssessment.qualitativeReport.conversation || ''}</div>
        <div class="qualitative-input">Creative Activities: ${secondAssessment.qualitativeReport.creativeActivities || ''}</div>
        <div class="qualitative-input">Games: ${secondAssessment.qualitativeReport.games || ''}</div>
    </div>
    ` : ''}

    ${thirdAssessment ? `
    <!-- Third Assessment -->
    <table class="no-break">
        <tr>
            <th>SL. No</th>
            <th>Domain/Month</th>
            <th>Marks secured</th>
            <th>Maximum Marks</th>
        </tr>
        <tr class="assessment-title">
            <td colspan="4">Third Assessment</td>
        </tr>
        ${thirdAssessment.data.map((item, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${item.value}</td>
                <td>${item.securedMarks}</td>
                <td>${item.maxMarks}</td>
            </tr>
        `).join('')}
        <tr>
            <td colspan="2"><strong>Total Score</strong></td>
            <td><strong>${thirdAssessment.data.reduce((sum, item) => sum + item.securedMarks, 0)}</strong></td>
            <td></td>
        </tr>
    </table>

    <div class="qualitative-section">
        <div class="qualitative-input">Story: ${thirdAssessment.qualitativeReport.story || ''}</div>
        <div class="qualitative-input">Songs/Rhyme: ${thirdAssessment.qualitativeReport.songRhyme || ''}</div>
        <div class="qualitative-input">Conversation: ${thirdAssessment.qualitativeReport.conversation || ''}</div>
        <div class="qualitative-input">Creative Activities: ${thirdAssessment.qualitativeReport.creativeActivities || ''}</div>
        <div class="qualitative-input">Games: ${thirdAssessment.qualitativeReport.games || ''}</div>
    </div>
    ` : ''}

    <!-- Remarks Table -->
    <table class="remarks-table no-break">
        <tr>
            <th rowspan="2">REMARKS:</th>
            <th>Conversation</th>
            <th>Games</th>
            <th>Song/Rhyme</th>
            <th>Story</th>
            <th>Creative Activities</th>
        </tr>
        <tr>
   
        </tr>
              ${baseline ? `
        <tr>
            <td>BaseLine</td>
            <td>${((baseline.data.find(d => d.domain === 'C')?.securedMarks || 0) / (baseline.data.find(d => d.domain === 'C')?.maxMarks || 1) * 100).toFixed(2)}</td>
            <td>${((baseline.data.find(d => d.domain === 'G')?.securedMarks || 0) / (baseline.data.find(d => d.domain === 'G')?.maxMarks || 1) * 100).toFixed(2)}</td>
            <td>${((baseline.data.find(d => d.domain === 'S/R')?.securedMarks || 0) / (baseline.data.find(d => d.domain === 'S/R')?.maxMarks || 1) * 100).toFixed(2)}</td>
            <td>${((baseline.data.find(d => d.domain === 'St')?.securedMarks || 0) / (baseline.data.find(d => d.domain === 'St')?.maxMarks || 1) * 100).toFixed(2)}</td>
            <td>${((baseline.data.find(d => d.domain === 'Cr')?.securedMarks || 0) / (baseline.data.find(d => d.domain === 'Cr')?.maxMarks || 1) * 100).toFixed(2)}</td>
        </tr>
        ` : ''}
        ${firstAssessment ? `
        <tr>
            <td>First Assessment</td>
            <td>${((firstAssessment.data.find(d => d.domain === 'C')?.securedMarks || 0) / (firstAssessment.data.find(d => d.domain === 'C')?.maxMarks || 1) * 100).toFixed(2)}</td>
            <td>${((firstAssessment.data.find(d => d.domain === 'G')?.securedMarks || 0) / (firstAssessment.data.find(d => d.domain === 'G')?.maxMarks || 1) * 100).toFixed(2)}</td>
            <td>${((firstAssessment.data.find(d => d.domain === 'S/R')?.securedMarks || 0) / (firstAssessment.data.find(d => d.domain === 'S/R')?.maxMarks || 1) * 100).toFixed(2)}</td>
            <td>${((firstAssessment.data.find(d => d.domain === 'St')?.securedMarks || 0) / (firstAssessment.data.find(d => d.domain === 'St')?.maxMarks || 1) * 100).toFixed(2)}</td>
            <td>${((firstAssessment.data.find(d => d.domain === 'Cr')?.securedMarks || 0) / (firstAssessment.data.find(d => d.domain === 'Cr')?.maxMarks || 1) * 100).toFixed(2)}</td>
        </tr>
        ` : ''}
        ${secondAssessment ? `
        <tr>
            <td>Second Assessment</td>
            <td>${((secondAssessment.data.find(d => d.domain === 'C')?.securedMarks || 0) / (secondAssessment.data.find(d => d.domain === 'C')?.maxMarks || 1) * 100).toFixed(2)}</td>
            <td>${((secondAssessment.data.find(d => d.domain === 'G')?.securedMarks || 0) / (secondAssessment.data.find(d => d.domain === 'G')?.maxMarks || 1) * 100).toFixed(2)}</td>
            <td>${((secondAssessment.data.find(d => d.domain === 'S/R')?.securedMarks || 0) / (secondAssessment.data.find(d => d.domain === 'S/R')?.maxMarks || 1) * 100).toFixed(2)}</td>
            <td>${((secondAssessment.data.find(d => d.domain === 'St')?.securedMarks || 0) / (secondAssessment.data.find(d => d.domain === 'St')?.maxMarks || 1) * 100).toFixed(2)}</td>
            <td>${((secondAssessment.data.find(d => d.domain === 'Cr')?.securedMarks || 0) / (secondAssessment.data.find(d => d.domain === 'Cr')?.maxMarks || 1) * 100).toFixed(2)}</td>
        </tr>
        ` : ''}
    </table>

    <div class="signatures">
        <div>
            <div>Date: _________________</div>
        </div>
        <div>
            <div>Parent Signature: _________________</div>
        </div>
        <div>
            <div>Teacher Signature: _________________</div>
        </div>
    </div>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
<script>
    function downloadPDF() {
        const element = document.body;
        const opt = {
            margin:       0.5,
            filename:     'AARAMBH_Report_${childInfo.name}_${new Date().toISOString().split("T")[0]}.pdf',
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2 },
            jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save();
    }

    window.focus(); // optional
</script>

    <script>
        // Auto-focus the new window and show print dialog after a short delay
        window.focus();
    
    </script>
</body>
</html>`;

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
        a.download = `AARAMBH_Report_${childInfo.name}_${new Date().toISOString().split('T')[0]}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
};

export default generatePDF;

