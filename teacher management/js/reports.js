// Reports Page JavaScript

// Check authentication status when page loads
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    loadTeacherPerformanceData();
    setupEventListeners();
    initializeCharts();
});

// Check if user is logged in
function checkAuthStatus() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    // Update UI based on authentication status
    if (currentUser) {
        // Update user info in the top navigation
        const userNameElement = document.querySelector('.profile span');
        if (userNameElement) {
            userNameElement.textContent = currentUser.username || 'Admin';
        }
    } else {
        // Redirect to login page if not authenticated
        window.location.href = 'index.html';
    }
}

// Sample teacher performance data (will be stored in localStorage)
const samplePerformanceData = [
    {
        id: 1,
        teacherId: 1,
        teacherName: 'John Smith',
        subject: 'Mathematics',
        teachingHours: 120,
        attendanceRate: 95,
        performanceRating: 'Excellent',
        classesConducted: 45,
        sessionLogs: [
            {
                date: '2023-06-15',
                scheduledTime: '09:00 AM',
                actualTime: '09:00 AM',
                status: 'On Time',
                delay: 0
            },
            {
                date: '2023-06-16',
                scheduledTime: '09:00 AM',
                actualTime: '09:05 AM',
                status: 'Slight Delay',
                delay: 5
            },
            {
                date: '2023-06-17',
                scheduledTime: '09:00 AM',
                actualTime: '09:00 AM',
                status: 'On Time',
                delay: 0
            }
        ],
        monthlyAttendance: {
            present: 20,
            absent: 1,
            late: 2
        }
    },
    {
        id: 2,
        teacherId: 2,
        teacherName: 'Sarah Johnson',
        subject: 'English Literature',
        teachingHours: 110,
        attendanceRate: 92,
        performanceRating: 'Good',
        classesConducted: 40,
        sessionLogs: [
            {
                date: '2023-06-15',
                scheduledTime: '10:15 AM',
                actualTime: '10:15 AM',
                status: 'On Time',
                delay: 0
            },
            {
                date: '2023-06-16',
                scheduledTime: '10:15 AM',
                actualTime: '10:25 AM',
                status: 'Delayed',
                delay: 10
            },
            {
                date: '2023-06-17',
                scheduledTime: '10:15 AM',
                actualTime: '10:20 AM',
                status: 'Slight Delay',
                delay: 5
            }
        ],
        monthlyAttendance: {
            present: 18,
            absent: 2,
            late: 3
        }
    },
    {
        id: 3,
        teacherId: 3,
        teacherName: 'Michael Chen',
        subject: 'Physics',
        teachingHours: 100,
        attendanceRate: 85,
        performanceRating: 'Average',
        classesConducted: 38,
        sessionLogs: [
            {
                date: '2023-06-15',
                scheduledTime: '11:30 AM',
                actualTime: 'Absent',
                status: 'Missed',
                delay: null
            },
            {
                date: '2023-06-16',
                scheduledTime: '11:30 AM',
                actualTime: 'Absent',
                status: 'Missed',
                delay: null
            },
            {
                date: '2023-06-17',
                scheduledTime: '11:30 AM',
                actualTime: '11:30 AM',
                status: 'On Time',
                delay: 0
            }
        ],
        monthlyAttendance: {
            present: 17,
            absent: 5,
            late: 1
        }
    },
    {
        id: 4,
        teacherId: 4,
        teacherName: 'Emily Rodriguez',
        subject: 'Biology',
        teachingHours: 115,
        attendanceRate: 98,
        performanceRating: 'Excellent',
        classesConducted: 42,
        sessionLogs: [
            {
                date: '2023-06-15',
                scheduledTime: '01:00 PM',
                actualTime: '01:00 PM',
                status: 'On Time',
                delay: 0
            },
            {
                date: '2023-06-16',
                scheduledTime: '01:00 PM',
                actualTime: '01:00 PM',
                status: 'On Time',
                delay: 0
            },
            {
                date: '2023-06-17',
                scheduledTime: '01:00 PM',
                actualTime: '01:00 PM',
                status: 'On Time',
                delay: 0
            }
        ],
        monthlyAttendance: {
            present: 22,
            absent: 0,
            late: 1
        }
    },
    {
        id: 5,
        teacherId: 5,
        teacherName: 'David Wilson',
        subject: 'Chemistry',
        teachingHours: 105,
        attendanceRate: 90,
        performanceRating: 'Good',
        classesConducted: 39,
        sessionLogs: [
            {
                date: '2023-06-15',
                scheduledTime: '02:15 PM',
                actualTime: '02:30 PM',
                status: 'Delayed',
                delay: 15
            },
            {
                date: '2023-06-16',
                scheduledTime: '02:15 PM',
                actualTime: '02:15 PM',
                status: 'On Time',
                delay: 0
            },
            {
                date: '2023-06-17',
                scheduledTime: '02:15 PM',
                actualTime: '02:20 PM',
                status: 'Slight Delay',
                delay: 5
            }
        ],
        monthlyAttendance: {
            present: 19,
            absent: 2,
            late: 2
        }
    }
];

// Load teacher performance data from localStorage or use sample data if none exists
function loadTeacherPerformanceData() {
    let performanceData = JSON.parse(localStorage.getItem('performanceData'));
    
    // If no performance data in localStorage, use sample data and save it
    if (!performanceData) {
        performanceData = samplePerformanceData;
        localStorage.setItem('performanceData', JSON.stringify(performanceData));
    }
    
    // Update performance stats
    updatePerformanceStats(performanceData);
    
    // Display performance data
    displayPerformanceData(performanceData);
}

// Update performance statistics
function updatePerformanceStats(performanceData) {
    // Count by performance rating
    const excellentCount = performanceData.filter(record => record.performanceRating === 'Excellent').length;
    const goodCount = performanceData.filter(record => record.performanceRating === 'Good').length;
    const averageCount = performanceData.filter(record => record.performanceRating === 'Average').length;
    const totalCount = performanceData.length;
    
    // Update the UI
    document.getElementById('excellent-count').textContent = excellentCount;
    document.getElementById('good-count').textContent = goodCount;
    document.getElementById('average-count').textContent = averageCount;
    document.getElementById('total-count').textContent = totalCount;
}

// Display performance data in the table
function displayPerformanceData(performanceData) {
    const tableBody = document.getElementById('performance-list');
    tableBody.innerHTML = '';
    
    if (performanceData.length === 0) {
        // Display a message when no performance records are found
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">No performance records found</td>
            </tr>
        `;
        return;
    }
    
    performanceData.forEach(record => {
        const row = document.createElement('tr');
        
        // Create performance badge class based on rating
        const ratingClass = record.performanceRating.toLowerCase();
        
        row.innerHTML = `
            <td>${record.teacherName}</td>
            <td>${record.subject}</td>
            <td>${record.teachingHours} hrs</td>
            <td>${record.attendanceRate}%</td>
            <td><span class="performance-badge ${ratingClass}">${record.performanceRating}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="view-btn" data-id="${record.id}" title="View Details"><i class="fas fa-eye"></i></button>
                    <button class="print-btn" data-id="${record.id}" title="Print Report"><i class="fas fa-print"></i></button>
                </div>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
    
    // Add event listeners to the newly created buttons
    addActionButtonListeners();
}

// Set up event listeners for the page
function setupEventListeners() {
    // Navigation links event listeners
    const navLinks = document.querySelectorAll('.sidebar-menu a');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href !== '#') {
            link.addEventListener('click', function(e) {
                console.log('Navigating to:', href);
                // No need to prevent default - let the browser handle the navigation
            });
        }
    });
    
    // Generate Report button
    const generateReportBtn = document.getElementById('generate-report-btn');
    if (generateReportBtn) {
        generateReportBtn.addEventListener('click', generateReport);
    }
    
    // Close modal buttons
    const closeModalBtns = document.querySelectorAll('.close-modal');
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', closeModals);
    });
    
    // Search input
    const searchInput = document.getElementById('teacher-search');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Filter selectors
    const subjectFilter = document.getElementById('subject-filter');
    if (subjectFilter) {
        subjectFilter.addEventListener('change', handleFilter);
    }
    
    const monthFilter = document.getElementById('month-filter');
    if (monthFilter) {
        monthFilter.addEventListener('change', handleFilter);
    }
    
    const performanceFilter = document.getElementById('performance-filter');
    if (performanceFilter) {
        performanceFilter.addEventListener('change', handleFilter);
    }
}

// Add event listeners to action buttons
function addActionButtonListeners() {
    // View buttons
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const performanceId = parseInt(this.getAttribute('data-id'));
            viewTeacherDetails(performanceId);
        });
    });
    
    // Print buttons
    const printButtons = document.querySelectorAll('.print-btn');
    printButtons.forEach(button => {
        button.addEventListener('click', function() {
            const performanceId = parseInt(this.getAttribute('data-id'));
            printTeacherReport(performanceId);
        });
    });
}

// View teacher performance details
function viewTeacherDetails(performanceId) {
    const performanceData = JSON.parse(localStorage.getItem('performanceData')) || [];
    const record = performanceData.find(r => r.id === performanceId);
    
    if (!record) {
        showNotification('Performance record not found', 'error');
        return;
    }
    
    // Update modal with teacher details
    document.getElementById('teacher-detail-name').textContent = `${record.teacherName} - Performance Details`;
    document.getElementById('detail-teacher-name').textContent = record.teacherName;
    document.getElementById('detail-teacher-subject').textContent = record.subject;
    document.getElementById('detail-performance-badge').textContent = record.performanceRating;
    document.getElementById('detail-performance-badge').className = `performance-badge ${record.performanceRating.toLowerCase()}`;
    
    document.getElementById('detail-teaching-hours').textContent = `${record.teachingHours} hrs`;
    document.getElementById('detail-attendance-rate').textContent = `${record.attendanceRate}%`;
    document.getElementById('detail-classes-conducted').textContent = record.classesConducted;
    
    // Populate session logs
    const sessionLogsTable = document.getElementById('session-logs-list');
    sessionLogsTable.innerHTML = '';
    
    record.sessionLogs.forEach(log => {
        const row = document.createElement('tr');
        
        // Format the date
        const date = new Date(log.date);
        const formattedDate = date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        
        // Determine status class
        let statusClass = '';
        if (log.status === 'On Time') statusClass = 'excellent';
        else if (log.status === 'Slight Delay') statusClass = 'good';
        else if (log.status === 'Delayed') statusClass = 'average';
        else statusClass = 'absent';
        
        row.innerHTML = `
            <td>${formattedDate}</td>
            <td>${log.scheduledTime}</td>
            <td>${log.actualTime}</td>
            <td><span class="performance-badge ${statusClass}">${log.status}</span></td>
            <td>${log.delay !== null ? log.delay : 'N/A'}</td>
        `;
        
        sessionLogsTable.appendChild(row);
    });
    
    // Update charts
    updateAttendanceChart(record);
    updateTimingChart(record);
    
    // Show the modal
    const modal = document.getElementById('teacher-detail-modal');
    modal.style.display = 'block';
}

// Print teacher report
function printTeacherReport(performanceId) {
    const performanceData = JSON.parse(localStorage.getItem('performanceData')) || [];
    const record = performanceData.find(r => r.id === performanceId);
    
    if (!record) {
        showNotification('Performance record not found', 'error');
        return;
    }
    
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    
    // Create the report content
    const reportContent = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Teacher Performance Report - ${record.teacherName}</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    line-height: 1.6;
                    color: #333;
                    max-width: 800px;
                    margin: 0 auto;
                    padding: 20px;
                }
                .header {
                    text-align: center;
                    margin-bottom: 30px;
                    border-bottom: 2px solid #333;
                    padding-bottom: 10px;
                }
                .teacher-info {
                    margin-bottom: 30px;
                }
                .teacher-info h2 {
                    margin-bottom: 5px;
                }
                .teacher-info p {
                    margin: 5px 0;
                }
                .performance-badge {
                    display: inline-block;
                    padding: 5px 10px;
                    border-radius: 15px;
                    font-weight: bold;
                }
                .excellent {
                    background-color: #e6f7e6;
                    color: #4CAF50;
                    border: 1px solid #4CAF50;
                }
                .good {
                    background-color: #e6f3ff;
                    color: #2196F3;
                    border: 1px solid #2196F3;
                }
                .average {
                    background-color: #fff8e6;
                    color: #FF9800;
                    border: 1px solid #FF9800;
                }
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 20px;
                    margin-bottom: 30px;
                }
                .stat-box {
                    border: 1px solid #ddd;
                    padding: 15px;
                    text-align: center;
                    border-radius: 5px;
                }
                .stat-value {
                    font-size: 24px;
                    font-weight: bold;
                    margin: 10px 0;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-bottom: 30px;
                }
                th, td {
                    border: 1px solid #ddd;
                    padding: 10px;
                    text-align: left;
                }
                th {
                    background-color: #f2f2f2;
                }
                .footer {
                    margin-top: 50px;
                    text-align: center;
                    font-size: 12px;
                    color: #777;
                }
                @media print {
                    body {
                        padding: 0;
                        margin: 0;
                    }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>Teacher Performance Report</h1>
                <p>Generated on ${new Date().toLocaleDateString()}</p>
            </div>
            
            <div class="teacher-info">
                <h2>${record.teacherName}</h2>
                <p><strong>Subject:</strong> ${record.subject}</p>
                <p><strong>Performance Rating:</strong> <span class="performance-badge ${record.performanceRating.toLowerCase()}">${record.performanceRating}</span></p>
            </div>
            
            <div class="stats-grid">
                <div class="stat-box">
                    <h3>Teaching Hours</h3>
                    <div class="stat-value">${record.teachingHours}</div>
                    <p>Total hours</p>
                </div>
                <div class="stat-box">
                    <h3>Attendance Rate</h3>
                    <div class="stat-value">${record.attendanceRate}%</div>
                    <p>Present days</p>
                </div>
                <div class="stat-box">
                    <h3>Classes Conducted</h3>
                    <div class="stat-value">${record.classesConducted}</div>
                    <p>Total classes</p>
                </div>
            </div>
            
            <h3>Monthly Attendance</h3>
            <table>
                <tr>
                    <th>Present</th>
                    <th>Absent</th>
                    <th>Late</th>
                </tr>
                <tr>
                    <td>${record.monthlyAttendance.present} days</td>
                    <td>${record.monthlyAttendance.absent} days</td>
                    <td>${record.monthlyAttendance.late} days</td>
                </tr>
            </table>
            
            <h3>Recent Session Logs</h3>
            <table>
                <tr>
                    <th>Date</th>
                    <th>Scheduled Time</th>
                    <th>Actual Time</th>
                    <th>Status</th>
                    <th>Delay (mins)</th>
                </tr>
                ${record.sessionLogs.map(log => {
                    const date = new Date(log.date);
                    const formattedDate = date.toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                    });
                    return `
                        <tr>
                            <td>${formattedDate}</td>
                            <td>${log.scheduledTime}</td>
                            <td>${log.actualTime}</td>
                            <td>${log.status}</td>
                            <td>${log.delay !== null ? log.delay : 'N/A'}</td>
                        </tr>
                    `;
                }).join('')}
            </table>
            
            <div class="footer">
                <p>This report is generated by Teacher Tracking System. For any queries, please contact the administrator.</p>
            </div>
        </body>
        </html>
    `;
    
    // Write the content to the new window
    printWindow.document.open();
    printWindow.document.write(reportContent);
    printWindow.document.close();
    
    // Wait for the content to load before printing
    printWindow.onload = function() {
        printWindow.print();
    };
    
    showNotification('Preparing report for printing...', 'info');
}

// Generate comprehensive report for all teachers
function generateReport() {
    const performanceData = JSON.parse(localStorage.getItem('performanceData')) || [];
    
    if (performanceData.length === 0) {
        showNotification('No performance data available to generate report', 'error');
        return;
    }
    
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    
    // Calculate overall statistics
    const totalTeachers = performanceData.length;
    const excellentCount = performanceData.filter(r => r.performanceRating === 'Excellent').length;
    const goodCount = performanceData.filter(r => r.performanceRating === 'Good').length;
    const averageCount = performanceData.filter(r => r.performanceRating === 'Average').length;
    
    const excellentPercentage = ((excellentCount / totalTeachers) * 100).toFixed(1);
    const goodPercentage = ((goodCount / totalTeachers) * 100).toFixed(1);
    const averagePercentage = ((averageCount / totalTeachers) * 100).toFixed(1);
    
    const avgTeachingHours = (performanceData.reduce((sum, r) => sum + r.teachingHours, 0) / totalTeachers).toFixed(1);
    const avgAttendanceRate = (performanceData.reduce((sum, r) => sum + r.attendanceRate, 0) / totalTeachers).toFixed(1);
    
    // Create the report content
    const reportContent = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Comprehensive Teacher Performance Report</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    line-height: 1.6;
                    color: #333;
                    max-width: 1000px;
                    margin: 0 auto;
                    padding: 20px;
                }
                .header {
                    text-align: center;
                    margin-bottom: 30px;
                    border-bottom: 2px solid #333;
                    padding-bottom: 10px;
                }
                .summary {
                    margin-bottom: 30px;
                }
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 20px;
                    margin-bottom: 30px;
                }
                .stat-box {
                    border: 1px solid #ddd;
                    padding: 15px;
                    text-align: center;
                    border-radius: 5px;
                }
                .stat-value {
                    font-size: 24px;
                    font-weight: bold;
                    margin: 10px 0;
                }
                .performance-badge {
                    display: inline-block;
                    padding: 5px 10px;
                    border-radius: 15px;
                    font-weight: bold;
                }
                .excellent {
                    background-color: #e6f7e6;
                    color: #4CAF50;
                    border: 1px solid #4CAF50;
                }
                .good {
                    background-color: #e6f3ff;
                    color: #2196F3;
                    border: 1px solid #2196F3;
                }
                .average {
                    background-color: #fff8e6;
                    color: #FF9800;
                    border: 1px solid #FF9800;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-bottom: 30px;
                }
                th, td {
                    border: 1px solid #ddd;
                    padding: 10px;
                    text-align: left;
                }
                th {
                    background-color: #f2f2f2;
                }
                .footer {
                    margin-top: 50px;
                    text-align: center;
                    font-size: 12px;
                    color: #777;
                }
                @media print {
                    body {
                        padding: 0;
                        margin: 0;
                    }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>Comprehensive Teacher Performance Report</h1>
                <p>Generated on ${new Date().toLocaleDateString()}</p>
            </div>
            
            <div class="summary">
                <h2>Performance Summary</h2>
                <p>Total Teachers: <strong>${totalTeachers}</strong></p>
                <p>Average Teaching Hours: <strong>${avgTeachingHours} hours</strong></p>
                <p>Average Attendance Rate: <strong>${avgAttendanceRate}%</strong></p>
            </div>
            
            <div class="stats-grid">
                <div class="stat-box">
                    <h3>Excellent</h3>
                    <div class="stat-value">${excellentCount}</div>
                    <p>${excellentPercentage}% of teachers</p>
                </div>
                <div class="stat-box">
                    <h3>Good</h3>
                    <div class="stat-value">${goodCount}</div>
                    <p>${goodPercentage}% of teachers</p>
                </div>
                <div class="stat-box">
                    <h3>Average</h3>
                    <div class="stat-value">${averageCount}</div>
                    <p>${averagePercentage}% of teachers</p>
                </div>
            </div>
            
            <h2>Teacher Performance Details</h2>
            <table>
                <tr>
                    <th>Teacher Name</th>
                    <th>Subject</th>
                    <th>Teaching Hours</th>
                    <th>Attendance Rate</th>
                    <th>Performance Rating</th>
                </tr>
                ${performanceData.map(record => `
                    <tr>
                        <td>${record.teacherName}</td>
                        <td>${record.subject}</td>
                        <td>${record.teachingHours} hrs</td>
                        <td>${record.attendanceRate}%</td>
                        <td><span class="performance-badge ${record.performanceRating.toLowerCase()}">${record.performanceRating}</span></td>
                    </tr>
                `).join('')}
            </table>
            
            <div class="footer">
                <p>This report is generated by Teacher Tracking System. For any queries, please contact the administrator.</p>
            </div>
        </body>
        </html>
    `;
    
    // Write the content to the new window
    printWindow.document.open();
    printWindow.document.write(reportContent);
    printWindow.document.close();
    
    // Wait for the content to load before printing
    printWindow.onload = function() {
        printWindow.print();
    };
    
    showNotification('Generating comprehensive report...', 'info');
}

// Close all modals
function closeModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
}

// Handle search functionality
function handleSearch() {
    const searchTerm = this.value.toLowerCase();
    
    // Apply all filters together
    applyFilters(searchTerm);
}

// Handle filter functionality
function handleFilter() {
    const searchTerm = document.getElementById('teacher-search').value.toLowerCase();
    
    // Apply all filters together
    applyFilters(searchTerm);
}

// Apply all filters and search
function applyFilters(searchTerm) {
    const performanceData = JSON.parse(localStorage.getItem('performanceData')) || [];
    
    // Get filter values
    const subjectFilter = document.getElementById('subject-filter').value;
    const monthFilter = document.getElementById('month-filter').value;
    const performanceFilter = document.getElementById('performance-filter').value;
    
    // Apply filters
    const filteredData = performanceData.filter(record => {
        // Search term filter
        const matchesSearch = searchTerm ? 
            record.teacherName.toLowerCase().includes(searchTerm) || 
            record.subject.toLowerCase().includes(searchTerm) : true;
        
        // Subject filter
        const matchesSubject = subjectFilter ? record.subject === subjectFilter : true;
        
        // Performance filter
        const matchesPerformance = performanceFilter ? record.performanceRating === performanceFilter : true;
        
        // Month filter (simplified for demo - would need actual month data in real implementation)
        const matchesMonth = monthFilter ? true : true; // Placeholder for month filtering
        
        return matchesSearch && matchesSubject && matchesPerformance && matchesMonth;
    });
    
    // Display filtered results
    displayPerformanceData(filteredData);
}

// Initialize charts
function initializeCharts() {
    // Charts will be initialized when viewing teacher details
}

// Update attendance chart with teacher data
function updateAttendanceChart(teacherData) {
    const ctx = document.getElementById('attendance-chart');
    if (!ctx) return;
    
    // Destroy existing chart if it exists
    if (window.attendanceChart) {
        window.attendanceChart.destroy();
    }
    
    // Create the chart
    window.attendanceChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Present', 'Absent', 'Late'],
            datasets: [{
                data: [
                    teacherData.monthlyAttendance.present,
                    teacherData.monthlyAttendance.absent,
                    teacherData.monthlyAttendance.late
                ],
                backgroundColor: [
                    'rgba(76, 175, 80, 0.7)',  // Present - Green
                    'rgba(244, 67, 54, 0.7)',  // Absent - Red
                    'rgba(255, 152, 0, 0.7)'   // Late - Orange
                ],
                borderColor: [
                    'rgba(76, 175, 80, 1)',
                    'rgba(244, 67, 54, 1)',
                    'rgba(255, 152, 0, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#f4f4f4'
                    }
                },
                title: {
                    display: false
                }
            }
        }
    });
}

// Update timing chart with teacher data
function updateTimingChart(teacherData) {
    const ctx = document.getElementById('timing-chart');
    if (!ctx) return;
    
    // Destroy existing chart if it exists
    if (window.timingChart) {
        window.timingChart.destroy();
    }
    
    // Extract data from session logs
    const labels = teacherData.sessionLogs.map(log => {
        const date = new Date(log.date);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    });
    
    const delays = teacherData.sessionLogs.map(log => log.delay !== null ? log.delay : 0);
    
    // Create the chart
    window.timingChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Delay (minutes)',
                data: delays,
                backgroundColor: delays.map(delay => {
                    if (delay === 0) return 'rgba(76, 175, 80, 0.7)';  // On time - Green
                    else if (delay <= 5) return 'rgba(255, 152, 0, 0.7)';  // Slight delay - Orange
                    else return 'rgba(244, 67, 54, 0.7)';  // Significant delay - Red
                }),
                borderColor: delays.map(delay => {
                    if (delay === 0) return 'rgba(76, 175, 80, 1)';  // On time - Green
                    else if (delay <= 5) return 'rgba(255, 152, 0, 1)';  // Slight delay - Orange
                    else return 'rgba(244, 67, 54, 1)';  // Significant delay - Red
                }),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#f4f4f4',
                        precision: 0
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        color: '#f4f4f4'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Show notification
function showNotification(message, type = 'info') {
    // Check if notification container exists, if not create it
    let notificationContainer = document.getElementById('notification-container');
    
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.id = 'notification-container';
        document.body.appendChild(notificationContainer);
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add to container
    notificationContainer.appendChild(notification);
    
    // Add close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', function() {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}