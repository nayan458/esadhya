import React, { useState } from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Card,
    CardContent,
    Divider,
    Alert,
    Chip,
} from '@mui/material';
import {
    Print as PrintIcon,
    Download as DownloadIcon,
    ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { useUser } from '../../../../contexts/UserContext';
import { useBasicMR } from '../contexts/BasicMRContext';
import { assessmentDomains, behaviouralDomains, assessmentTypes } from '../data/assessmentData';

const BasicMRReports = ({ onBack }) => {
    const { selectedUser } = useUser();
    const { state } = useBasicMR();
    const [reportType, setReportType] = useState('comprehensive');

    const calculateAge = (dateOfBirth) => {
        const birthDate = new Date(dateOfBirth);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    const calculateDomainScores = (childId, assessmentType) => {
        const assessmentData = state.assessments[childId]?.[assessmentType] || {};
        const scores = {};

        // Calculate Part A scores
        Object.entries(assessmentDomains).forEach(([domainKey, domain]) => {
            const items = domain.subcategories
                ? Object.values(domain.subcategories).flatMap(sub => sub.items)
                : domain.items;

            const domainData = assessmentData[domainKey] || {};
            const totalScore = items.reduce((sum, item) => sum + (domainData[item.id] || 0), 0);
            const maxScore = items.length * 5;
            scores[domainKey] = {
                raw: totalScore,
                percentage: maxScore > 0 ? (totalScore / maxScore) * 100 : 0,
                maxScore,
                itemCount: items.length
            };
        });

        // Calculate Part B scores
        Object.entries(behaviouralDomains).forEach(([domainKey, domain]) => {
            const domainData = assessmentData[`partB_${domainKey}`] || {};
            const totalScore = domain.items.reduce((sum, item) => sum + (domainData[item.id] || 0), 0);
            const maxScore = domain.items.length * 2;
            scores[`partB_${domainKey}`] = {
                raw: totalScore,
                percentage: maxScore > 0 ? (totalScore / maxScore) * 100 : 0,
                maxScore,
                itemCount: domain.items.length,
                level: totalScore === 0 ? 'No Problems' :
                    totalScore <= maxScore * 0.3 ? 'Mild' :
                        totalScore <= maxScore * 0.6 ? 'Moderate' : 'Severe'
            };
        });

        return scores;
    };

    const generateProgressData = (childId) => {
        return assessmentTypes.map(({ key, label }) => {
            const scores = calculateDomainScores(childId, key);
            const totalScore = Object.values(assessmentDomains).reduce((sum, _, index) => {
                const domainKey = Object.keys(assessmentDomains)[index];
                return sum + (scores[domainKey]?.raw || 0);
            }, 0);
            const maxPossibleScore = Object.values(assessmentDomains).reduce((sum, domain) => {
                const items = domain.subcategories
                    ? Object.values(domain.subcategories).flatMap(sub => sub.items)
                    : domain.items;
                return sum + (items.length * 5);
            }, 0);

            return {
                assessment: label.replace(' Assessment', ''),
                score: totalScore,
                percentage: maxPossibleScore > 0 ? (totalScore / maxPossibleScore) * 100 : 0
            };
        });
    };

    const generateRadarData = (childId, assessmentType) => {
        const scores = calculateDomainScores(childId, assessmentType);
        return Object.entries(assessmentDomains).map(([domainKey, domain]) => ({
            domain: domain.name.replace(/\s*\([^)]*\)/, '').substring(0, 15),
            score: scores[domainKey]?.percentage || 0
        }));
    };

    const generateBarChartData = (childId, assessmentType) => {
        const scores = calculateDomainScores(childId, assessmentType);
        return Object.entries(assessmentDomains).map(([domainKey, domain]) => ({
            domain: domain.name.replace(/\s*\([^)]*\)/, ''),
            score: scores[domainKey]?.percentage || 0,
            raw: scores[domainKey]?.raw || 0
        }));
    };

    const handlePrint = () => {
        window.print();
    };

    const handleDownload = () => {
        // This would typically generate a PDF using a library like jsPDF
        alert('PDF download functionality would be implemented here using jsPDF');
    };

    if (!selectedUser) {
        return (
            <Box>
                <Typography variant="h4" gutterBottom>
                    BASIC-MR Reports
                </Typography>
                <Alert severity="info">
                    Please select a child to generate reports.
                </Alert>
            </Box>
        );
    }

    const childAssessments = state.assessments[selectedUser._id] || {};
    const hasAssessments = Object.keys(childAssessments).length > 0;

    if (!hasAssessments) {
        return (
            <Box>
                <Box display="flex" alignItems="center" gap={2} mb={3}>
                    <Button
                        startIcon={<ArrowBackIcon />}
                        onClick={onBack}
                        variant="outlined"
                    >
                        Back to Dashboard
                    </Button>
                    <Typography variant="h4">
                        BASIC-MR Reports
                    </Typography>
                </Box>
                <Alert severity="info">
                    No assessment data available for {selectedUser.fullname}. Please complete assessments first.
                </Alert>
            </Box>
        );
    }

    const latestAssessmentType = assessmentTypes.find(({ key }) =>
        childAssessments[key] && Object.keys(childAssessments[key]).length > 0
    )?.key || 'baseline';

    return (
        <Box>
            <Box display="flex" alignItems="center" gap={2} mb={3}>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={onBack}
                    variant="outlined"
                >
                    Back to Dashboard
                </Button>
                <Typography variant="h4">
                    BASIC-MR Assessment Reports
                </Typography>
            </Box>

            <Paper sx={{ p: 3, mb: 3 }}>
                <Grid container spacing={3} alignItems="center">
                    <Grid item xs={12} md={6}>
                        <FormControl fullWidth>
                            <InputLabel>Report Type</InputLabel>
                            <Select
                                value={reportType}
                                label="Report Type"
                                onChange={(e) => setReportType(e.target.value)}
                            >
                                <MenuItem value="comprehensive">Comprehensive Report</MenuItem>
                                <MenuItem value="progress">Progress Report</MenuItem>
                                <MenuItem value="behavioral">Behavioral Analysis</MenuItem>
                                <MenuItem value="functional">Functional Analysis</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Box display="flex" gap={2} justifyContent="flex-end">
                            <Button
                                variant="outlined"
                                startIcon={<PrintIcon />}
                                onClick={handlePrint}
                            >
                                Print Report
                            </Button>
                            <Button
                                variant="contained"
                                startIcon={<DownloadIcon />}
                                onClick={handleDownload}
                            >
                                Download PDF
                            </Button>
                        </Box>
                    </Grid>
                </Grid>
            </Paper>

            <Grid container spacing={3}>
                {/* Child Information */}
                <Grid item xs={12}>
                    <Card>
                        <CardContent>
                            <Typography variant="h5" gutterBottom color="primary">
                                Assessment Report - {selectedUser.fullname}
                            </Typography>
                            <Grid container spacing={2}>
                                <Grid item xs={12} md={6}>
                                    <Typography><strong>Age:</strong> {calculateAge(selectedUser.dateOfBirth)} years</Typography>
                                    <Typography><strong>Gender:</strong> {selectedUser.gender}</Typography>
                                    <Typography><strong>Class:</strong> {selectedUser.class_s}</Typography>
                                    <Typography><strong>Registration No:</strong> {selectedUser.registrationNo}</Typography>
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <Typography><strong>Academic Year:</strong> {selectedUser.academicYear}</Typography>
                                    <Typography><strong>Contact:</strong> {selectedUser.contactNo}</Typography>
                                    <Typography><strong>Email:</strong> {selectedUser.email}</Typography>
                                    <Typography><strong>Report Generated:</strong> {new Date().toLocaleDateString()}</Typography>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Progress Chart */}
                {(reportType === 'comprehensive' || reportType === 'progress') && (
                    <Grid item xs={12} md={8}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    Assessment Progress Over Time
                                </Typography>
                                <ResponsiveContainer width="100%" height={300}>
                                    <LineChart data={generateProgressData(selectedUser._id)}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="assessment" />
                                        <YAxis domain={[0, 100]} />
                                        <Tooltip formatter={(value) => [`${value.toFixed(1)}%`, 'Progress']} />
                                        <Legend />
                                        <Line
                                            type="monotone"
                                            dataKey="percentage"
                                            stroke="#1976d2"
                                            strokeWidth={3}
                                            dot={{ r: 6 }}
                                            name="Functional Skills Progress (%)"
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </Grid>
                )}

                {/* Summary Statistics */}
                <Grid item xs={12} md={4}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                Latest Assessment Summary
                            </Typography>
                            {(() => {
                                const scores = calculateDomainScores(selectedUser._id, latestAssessmentType);
                                const totalFunctional = Object.entries(assessmentDomains).reduce((sum, [domainKey]) =>
                                    sum + (scores[domainKey]?.raw || 0), 0
                                );
                                const totalBehavioral = Object.entries(behaviouralDomains).reduce((sum, [domainKey]) =>
                                    sum + (scores[`partB_${domainKey}`]?.raw || 0), 0
                                );
                                const maxFunctional = Object.entries(assessmentDomains).reduce((sum, [domainKey]) =>
                                    sum + (scores[domainKey]?.maxScore || 0), 0
                                );

                                return (
                                    <Box>
                                        <Typography variant="body1" sx={{ mb: 1 }}>
                                            <strong>Assessment Type:</strong> {assessmentTypes.find(t => t.key === latestAssessmentType)?.label}
                                        </Typography>
                                        <Typography variant="body1" sx={{ mb: 1 }}>
                                            <strong>Functional Score:</strong> {totalFunctional}/{maxFunctional} ({maxFunctional > 0 ? ((totalFunctional / maxFunctional) * 100).toFixed(1) : 0}%)
                                        </Typography>
                                        <Typography variant="body1" sx={{ mb: 1 }}>
                                            <strong>Behavioral Issues:</strong> {totalBehavioral} concerns
                                        </Typography>
                                        <Chip
                                            label={`Risk Level: ${totalBehavioral === 0 ? 'Low' :
                                                totalBehavioral <= 20 ? 'Mild' :
                                                    totalBehavioral <= 50 ? 'Moderate' : 'High'
                                                }`}
                                            color={
                                                totalBehavioral === 0 ? 'success' :
                                                    totalBehavioral <= 20 ? 'info' :
                                                        totalBehavioral <= 50 ? 'warning' : 'error'
                                            }
                                            sx={{ mt: 1 }}
                                        />
                                    </Box>
                                );
                            })()}
                        </CardContent>
                    </Card>
                </Grid>

                {/* Domain Comparison Chart */}
                {(reportType === 'comprehensive' || reportType === 'functional') && (
                    <Grid item xs={12}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    Functional Domain Performance
                                </Typography>
                                <ResponsiveContainer width="100%" height={400}>
                                    <BarChart data={generateBarChartData(selectedUser._id, latestAssessmentType)}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis
                                            dataKey="domain"
                                            angle={-45}
                                            textAnchor="end"
                                            height={120}
                                            fontSize={12}
                                        />
                                        <YAxis domain={[0, 100]} />
                                        <Tooltip formatter={(value) => [`${value.toFixed(1)}%`, 'Performance']} />
                                        <Legend />
                                        <Bar dataKey="score" fill="#1976d2" name="Performance (%)" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </Grid>
                )}

                {/* Radar Chart */}
                {(reportType === 'comprehensive' || reportType === 'functional') && (
                    <Grid item xs={12} md={6}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    Skill Profile Radar
                                </Typography>
                                <ResponsiveContainer width="100%" height={350}>
                                    <RadarChart data={generateRadarData(selectedUser._id, latestAssessmentType)}>
                                        <PolarGrid />
                                        <PolarAngleAxis dataKey="domain" fontSize={10} />
                                        <PolarRadiusAxis angle={0} domain={[0, 100]} fontSize={8} />
                                        <Radar
                                            dataKey="score"
                                            stroke="#1976d2"
                                            fill="#1976d2"
                                            fillOpacity={0.2}
                                            strokeWidth={2}
                                        />
                                        <Tooltip formatter={(value) => [`${value.toFixed(1)}%`, 'Performance']} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </Grid>
                )}

                {/* Detailed Scores Table */}
                <Grid item xs={12} md={6}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                Detailed Domain Scores
                            </Typography>
                            <TableContainer sx={{ maxHeight: 350 }}>
                                <Table size="small" stickyHeader>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell><strong>Domain</strong></TableCell>
                                            <TableCell align="right"><strong>Raw Score</strong></TableCell>
                                            <TableCell align="right"><strong>Percentage</strong></TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {(() => {
                                            const scores = calculateDomainScores(selectedUser._id, latestAssessmentType);
                                            return Object.entries(assessmentDomains).map(([domainKey, domain]) => (
                                                <TableRow key={domainKey}>
                                                    <TableCell>{domain.name}</TableCell>
                                                    <TableCell align="right">
                                                        {scores[domainKey]?.raw || 0} / {scores[domainKey]?.maxScore || 0}
                                                    </TableCell>
                                                    <TableCell align="right">
                                                        <Chip
                                                            label={`${(scores[domainKey]?.percentage || 0).toFixed(1)}%`}
                                                            size="small"
                                                            color={
                                                                (scores[domainKey]?.percentage || 0) >= 80 ? 'success' :
                                                                    (scores[domainKey]?.percentage || 0) >= 60 ? 'info' :
                                                                        (scores[domainKey]?.percentage || 0) >= 40 ? 'warning' : 'error'
                                                            }
                                                        />
                                                    </TableCell>
                                                </TableRow>
                                            ));
                                        })()}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Behavioral Issues Summary */}
                {(reportType === 'comprehensive' || reportType === 'behavioral') && (
                    <Grid item xs={12}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    Behavioral Assessment Summary
                                </Typography>
                                <Grid container spacing={2}>
                                    {Object.entries(behaviouralDomains).map(([domainKey, domain]) => {
                                        const scores = calculateDomainScores(selectedUser._id, latestAssessmentType);
                                        const domainScore = scores[`partB_${domainKey}`];

                                        return (
                                            <Grid item xs={12} md={6} lg={4} key={domainKey}>
                                                <Paper variant="outlined" sx={{ p: 2 }}>
                                                    <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                                        {domain.name}
                                                    </Typography>
                                                    <Box display="flex" justifyContent="space-between" alignItems="center">
                                                        <Typography variant="body2" color="textSecondary">
                                                            Score: {domainScore?.raw || 0} / {domainScore?.maxScore || 0}
                                                        </Typography>
                                                        <Chip
                                                            label={domainScore?.level || 'No Problems'}
                                                            size="small"
                                                            color={
                                                                domainScore?.level === 'No Problems' ? 'success' :
                                                                    domainScore?.level === 'Mild' ? 'info' :
                                                                        domainScore?.level === 'Moderate' ? 'warning' : 'error'
                                                            }
                                                        />
                                                    </Box>
                                                </Paper>
                                            </Grid>
                                        );
                                    })}
                                </Grid>
                            </CardContent>
                        </Card>
                    </Grid>
                )}

                {/* Recommendations */}
                <Grid item xs={12}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                Assessment Recommendations
                            </Typography>
                            {(() => {
                                const scores = calculateDomainScores(selectedUser._id, latestAssessmentType);
                                const recommendations = [];

                                // Functional recommendations
                                Object.entries(assessmentDomains).forEach(([domainKey, domain]) => {
                                    const score = scores[domainKey];
                                    if (score && score.percentage < 60) {
                                        recommendations.push({
                                            type: 'Functional',
                                            domain: domain.name,
                                            recommendation: `Focus on improving ${domain.name.toLowerCase()} skills. Current performance is ${score.percentage.toFixed(1)}%.`
                                        });
                                    }
                                });

                                // Behavioral recommendations
                                Object.entries(behaviouralDomains).forEach(([domainKey, domain]) => {
                                    const score = scores[`partB_${domainKey}`];
                                    if (score && score.raw > 0) {
                                        recommendations.push({
                                            type: 'Behavioral',
                                            domain: domain.name,
                                            recommendation: `Address ${domain.name.toLowerCase()}. Current concern level: ${score.level}.`
                                        });
                                    }
                                });

                                return recommendations.length > 0 ? (
                                    <Box>
                                        {recommendations.map((rec, index) => (
                                            <Alert
                                                key={index}
                                                severity={rec.type === 'Behavioral' ? 'warning' : 'info'}
                                                sx={{ mb: 1 }}
                                            >
                                                <strong>{rec.domain}:</strong> {rec.recommendation}
                                            </Alert>
                                        ))}
                                    </Box>
                                ) : (
                                    <Alert severity="success">
                                        Excellent progress! Continue with current intervention strategies.
                                    </Alert>
                                );
                            })()}
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default BasicMRReports;
