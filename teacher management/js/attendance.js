// Attendance Page JavaScript

// Check authentication status when page loads
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    loadAttendanceData();
    setupEventListeners();
    initializeChart();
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

// Sample attendance data (will be stored in localStorage)
const sampleAttendanceData = [
    {
        id: 1,
        teacherId: 1,
        teacherName: 'Sanjit Kumar',
        subject: 'Mathematics',
        date: '2023-06-15',
        status: 'Present',
        classTime: '09:00 AM - 10:00 AM',
        notes: 'Arrived on time'
    },
    {
        id: 2,
        teacherId: 2,
        teacherName: 'Sonam GUpta',
        subject: 'English Literature',
        date: '2023-06-15',
        status: 'Present',
        classTime: '10:15 AM - 11:15 AM',
        notes: 'Conducted extra session'
    },
    {
        id: 3,
        teacherId: 3,
        teacherName: 'Rakesh Kumar',
        subject: 'Physics',
        date: '2023-06-15',
        status: 'Absent',
        classTime: '11:30 AM - 12:30 PM',
        notes: 'Medical leave'
    },
    {
        id: 4,
        teacherId: 4,
        teacherName: 'Sonakshi Shina',
        subject: 'Biology',
        date: '2023-06-15',
        status: 'Present',
        classTime: '01:00 PM - 02:00 PM',
        notes: ''
    },
    {
        id: 5,
        teacherId: 5,
        teacherName: 'Karina Kapoor',
        subject: 'Chemistry',
        date: '2023-06-15',
        status: 'Late',
        classTime: '02:15 PM - 03:15 PM',
        notes: 'Arrived 15 minutes late due to traffic'
    },
    {
        id: 6,
        teacherId: 1,
        teacherName: 'Sanjit Kumar',
        subject: 'Mathematics',
        date: '2023-06-16',
        status: 'Present',
        classTime: '09:00 AM - 10:00 AM',
        notes: ''
    },
    {
        id: 7,
        teacherId: 2,
        teacherName: 'sonskshi ',
        subject: 'English Literature',
        date: '2023-06-16',
        status: 'Late',
        classTime: '10:15 AM - 11:15 AM',
        notes: 'Arrived 10 minutes late'
    },
    {
        id: 8,
        teacherId: 3,
        teacherName: 'Karina kapoor',
        subject: 'Physics',
        date: '2023-06-16',
        status: 'Absent',
        classTime: '11:30 AM - 12:30 PM',
        notes: 'Medical leave continued'
    }
];

// Load attendance data from localStorage or use sample data if none exists
function loadAttendanceData() {
    let attendanceData = JSON.parse(localStorage.getItem('attendanceData'));
    
    // If no attendance data in localStorage, use sample data and save it
    if (!attendanceData) {
        attendanceData = sampleAttendanceData;
        localStorage.setItem('attendanceData', JSON.stringify(attendanceData));
    }
    
    // Update attendance stats
    updateAttendanceStats(attendanceData);
    
    // Display attendance data
    displayAttendanceData(attendanceData);
}

// Update attendance statistics
function updateAttendanceStats(attendanceData) {
    // Get today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split('T')[0];
    
    // Filter attendance records for today
    const todayRecords = attendanceData.filter(record => record.date === today);
    
    // Count by status
    const presentCount = todayRecords.filter(record => record.status === 'Present').length;
    const absentCount = todayRecords.filter(record => record.status === 'Absent').length;
    const lateCount = todayRecords.filter(record => record.status === 'Late').length;
    const totalCount = todayRecords.length;
    
    // Update the UI
    document.getElementById('present-count').textContent = presentCount;
    document.getElementById('absent-count').textContent = absentCount;
    document.getElementById('late-count').textContent = lateCount;
    document.getElementById('total-count').textContent = totalCount;
}

// Display attendance data in the table
function displayAttendanceData(attendanceData) {
    const tableBody = document.getElementById('attendance-list');
    tableBody.innerHTML = '';
    
    if (attendanceData.length === 0) {
        // Display a message when no attendance records are found
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">No attendance records found</td>
            </tr>
        `;
        return;
    }
    
    attendanceData.forEach(record => {
        const row = document.createElement('tr');
        
        // Format the date
        const date = new Date(record.date);
        const formattedDate = date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        
        // Create status badge class based on status
        const statusClass = record.status.toLowerCase();
        
        row.innerHTML = `
            <td>${record.teacherName}</td>
            <td>${record.subject}</td>
            <td>${formattedDate}</td>
            <td><span class="status-badge ${statusClass}">${record.status}</span></td>
            <td>${record.classTime}</td>
            <td>
                <div class="action-buttons">
                    <button class="view-btn" data-id="${record.id}" title="View Details"><i class="fas fa-eye"></i></button>
                    <button class="edit-btn" data-id="${record.id}" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="delete-btn" data-id="${record.id}" title="Delete"><i class="fas fa-trash"></i></button>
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
    
    // Add Attendance button
    const addAttendanceBtn = document.getElementById('add-attendance-btn');
    if (addAttendanceBtn) {
        addAttendanceBtn.addEventListener('click', openAddAttendanceModal);
    }
    
    // Close modal buttons
    const closeModalBtns = document.querySelectorAll('.close-modal, .cancel-btn');
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', closeModals);
    });
    
    // Close delete modal
    const closeDeleteModalBtns = document.querySelectorAll('.close-delete-modal, #cancel-delete-btn');
    closeDeleteModalBtns.forEach(btn => {
        btn.addEventListener('click', closeDeleteModal);
    });
    
    // Close chart modal
    const closeChartModalBtns = document.querySelectorAll('.close-chart-modal');
    closeChartModalBtns.forEach(btn => {
        btn.addEventListener('click', closeChartModal);
    });
    
    // Submit attendance form
    const attendanceForm = document.getElementById('attendance-form');
    if (attendanceForm) {
        attendanceForm.addEventListener('submit', handleAttendanceFormSubmit);
    }
    
    // Confirm delete button
    const confirmDeleteBtn = document.getElementById('confirm-delete-btn');
    if (confirmDeleteBtn) {
        confirmDeleteBtn.addEventListener('click', confirmDeleteAttendance);
    }
    
    // Search input
    const searchInput = document.getElementById('attendance-search');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Filter selectors
    const subjectFilter = document.getElementById('subject-filter');
    if (subjectFilter) {
        subjectFilter.addEventListener('change', handleFilter);
    }
    
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', handleFilter);
    }
    
    // Date range filters
    const dateFromFilter = document.getElementById('date-from');
    const dateToFilter = document.getElementById('date-to');
    
    if (dateFromFilter) {
        dateFromFilter.addEventListener('change', handleFilter);
    }
    
    if (dateToFilter) {
        dateToFilter.addEventListener('change', handleFilter);
    }
    
    // Set today's date as default for date filters
    const today = new Date().toISOString().split('T')[0];
    if (dateFromFilter && dateToFilter) {
        dateFromFilter.value = today;
        dateToFilter.value = today;
    }
    
    // Populate teacher select dropdown
    populateTeacherSelect();
}

// Populate teacher select dropdown from teachers data
function populateTeacherSelect() {
    const teacherSelect = document.getElementById('teacher-select');
    if (!teacherSelect) return;
    
    // Get teachers from localStorage
    const teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    
    // Clear existing options except the first one
    while (teacherSelect.options.length > 1) {
        teacherSelect.remove(1);
    }
    
    // Add teacher options
    teachers.forEach(teacher => {
        const option = document.createElement('option');
        option.value = teacher.id;
        option.textContent = teacher.name;
        teacherSelect.appendChild(option);
    });
}

// Add event listeners to action buttons
function addActionButtonListeners() {
    // View buttons
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const attendanceId = parseInt(this.getAttribute('data-id'));
            viewAttendanceDetails(attendanceId);
        });
    });
    
    // Edit buttons
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const attendanceId = parseInt(this.getAttribute('data-id'));
            openEditAttendanceModal(attendanceId);
        });
    });
    
    // Delete buttons
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const attendanceId = parseInt(this.getAttribute('data-id'));
            openDeleteConfirmationModal(attendanceId);
        });
    });
}

// View attendance details
function viewAttendanceDetails(attendanceId) {
    const attendanceData = JSON.parse(localStorage.getItem('attendanceData')) || [];
    const record = attendanceData.find(r => r.id === attendanceId);
    
    if (!record) {
        showNotification('Attendance record not found', 'error');
        return;
    }
    
    // Format the date
    const date = new Date(record.date);
    const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Create a modal to show details
    const modal = document.getElementById('chart-modal');
    const modalTitle = document.querySelector('#chart-modal .modal-header h2');
    const modalBody = document.querySelector('#chart-modal .modal-body');
    
    modalTitle.textContent = `Attendance Details: ${record.teacherName}`;
    
    modalBody.innerHTML = `
        <div class="attendance-details">
            <div class="detail-item">
                <strong>Teacher:</strong> ${record.teacherName}
            </div>
            <div class="detail-item">
                <strong>Subject:</strong> ${record.subject}
            </div>
            <div class="detail-item">
                <strong>Date:</strong> ${formattedDate}
            </div>
            <div class="detail-item">
                <strong>Status:</strong> <span class="status-badge ${record.status.toLowerCase()}">${record.status}</span>
            </div>
            <div class="detail-item">
                <strong>Class Time:</strong> ${record.classTime}
            </div>
            <div class="detail-item">
                <strong>Notes:</strong> ${record.notes || 'No notes provided'}
            </div>
        </div>
    `;
    
    // Show the modal
    modal.style.display = 'block';
}

// Open the Add Attendance modal
function openAddAttendanceModal() {
    const modal = document.getElementById('attendance-modal');
    const modalTitle = document.querySelector('#attendance-modal .modal-header h2');
    const form = document.getElementById('attendance-form');
    
    // Clear the form
    form.reset();
    form.removeAttribute('data-edit-id');
    
    // Set modal title
    modalTitle.textContent = 'Add New Attendance';
    
    // Set today's date as default
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('attendance-date').value = today;
    
    // Show the modal
    modal.style.display = 'block';
}

// Open the Edit Attendance modal
function openEditAttendanceModal(attendanceId) {
    const attendanceData = JSON.parse(localStorage.getItem('attendanceData')) || [];
    const record = attendanceData.find(r => r.id === attendanceId);
    
    if (!record) {
        showNotification('Attendance record not found', 'error');
        return;
    }
    
    const modal = document.getElementById('attendance-modal');
    const modalTitle = document.querySelector('#attendance-modal .modal-header h2');
    const form = document.getElementById('attendance-form');
    
    // Set form data
    document.getElementById('teacher-select').value = record.teacherId;
    document.getElementById('subject').value = record.subject;
    document.getElementById('attendance-date').value = record.date;
    document.getElementById('status').value = record.status;
    document.getElementById('class-time').value = record.classTime;
    document.getElementById('notes').value = record.notes || '';
    
    // Set form edit ID
    form.setAttribute('data-edit-id', attendanceId);
    
    // Set modal title
    modalTitle.textContent = 'Edit Attendance';
    
    // Show the modal
    modal.style.display = 'block';
}

// Open delete confirmation modal
function openDeleteConfirmationModal(attendanceId) {
    const attendanceData = JSON.parse(localStorage.getItem('attendanceData')) || [];
    const record = attendanceData.find(r => r.id === attendanceId);
    
    if (!record) {
        showNotification('Attendance record not found', 'error');
        return;
    }
    
    const modal = document.getElementById('delete-modal');
    const teacherNameSpan = document.getElementById('delete-teacher-name');
    
    // Set teacher name in confirmation message
    teacherNameSpan.textContent = record.teacherName;
    
    // Set attendance ID for deletion
    document.getElementById('confirm-delete-btn').setAttribute('data-id', attendanceId);
    
    // Show the modal
    modal.style.display = 'block';
}

// Close all modals
function closeModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
}

// Close delete modal
function closeDeleteModal() {
    const modal = document.getElementById('delete-modal');
    modal.style.display = 'none';
}

// Close chart modal
function closeChartModal() {
    const modal = document.getElementById('chart-modal');
    modal.style.display = 'none';
}

// Handle attendance form submission (add or edit)
function handleAttendanceFormSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const teacherSelect = document.getElementById('teacher-select');
    const teacherId = parseInt(teacherSelect.value);
    const teacherName = teacherSelect.options[teacherSelect.selectedIndex].text;
    const subject = document.getElementById('subject').value;
    const date = document.getElementById('attendance-date').value;
    const status = document.getElementById('status').value;
    const classTime = document.getElementById('class-time').value;
    const notes = document.getElementById('notes').value;
    
    // Validate form data
    if (!teacherId || !subject || !date || !status || !classTime) {
        showNotification('Please fill all required fields', 'error');
        return;
    }
    
    // Get attendance data from localStorage
    let attendanceData = JSON.parse(localStorage.getItem('attendanceData')) || [];
    
    // Check if editing or adding
    const editId = this.getAttribute('data-edit-id');
    
    if (editId) {
        // Edit existing attendance record
        const attendanceId = parseInt(editId);
        const recordIndex = attendanceData.findIndex(r => r.id === attendanceId);
        
        if (recordIndex !== -1) {
            attendanceData[recordIndex] = {
                ...attendanceData[recordIndex],
                teacherId: teacherId,
                teacherName: teacherName,
                subject: subject,
                date: date,
                status: status,
                classTime: classTime,
                notes: notes
            };
            
            showNotification('Attendance record updated successfully', 'success');
        }
    } else {
        // Add new attendance record
        const newId = attendanceData.length > 0 ? Math.max(...attendanceData.map(r => r.id)) + 1 : 1;
        
        const newRecord = {
            id: newId,
            teacherId: teacherId,
            teacherName: teacherName,
            subject: subject,
            date: date,
            status: status,
            classTime: classTime,
            notes: notes
        };
        
        attendanceData.push(newRecord);
        showNotification('Attendance record added successfully', 'success');
    }
    
    // Save to localStorage
    localStorage.setItem('attendanceData', JSON.stringify(attendanceData));
    
    // Close modal
    closeModals();
    
    // Update attendance stats
    updateAttendanceStats(attendanceData);
    
    // Refresh the table
    displayAttendanceData(attendanceData);
    
    // Update chart
    updateChart(attendanceData);
}

// Confirm delete attendance record
function confirmDeleteAttendance() {
    const attendanceId = parseInt(this.getAttribute('data-id'));
    let attendanceData = JSON.parse(localStorage.getItem('attendanceData')) || [];
    
    // Find and remove the attendance record
    const updatedAttendanceData = attendanceData.filter(r => r.id !== attendanceId);
    
    if (updatedAttendanceData.length < attendanceData.length) {
        // Save updated list
        localStorage.setItem('attendanceData', JSON.stringify(updatedAttendanceData));
        
        // Show notification
        showNotification('Attendance record deleted successfully', 'success');
        
        // Close modal
        closeDeleteModal();
        
        // Update attendance stats
        updateAttendanceStats(updatedAttendanceData);
        
        // Refresh the table
        displayAttendanceData(updatedAttendanceData);
        
        // Update chart
        updateChart(updatedAttendanceData);
    } else {
        showNotification('Attendance record not found', 'error');
    }
}

// Handle search functionality
function handleSearch() {
    const searchTerm = this.value.toLowerCase();
    
    // Apply all filters together
    applyFilters(searchTerm);
}

// Handle filter functionality
function handleFilter() {
    const searchTerm = document.getElementById('attendance-search').value.toLowerCase();
    
    // Apply all filters together
    applyFilters(searchTerm);
}

// Apply all filters and search
function applyFilters(searchTerm) {
    const attendanceData = JSON.parse(localStorage.getItem('attendanceData')) || [];
    
    // Get filter values
    const subjectFilter = document.getElementById('subject-filter').value;
    const statusFilter = document.getElementById('status-filter').value;
    const dateFromFilter = document.getElementById('date-from').value;
    const dateToFilter = document.getElementById('date-to').value;
    
    // Apply filters
    const filteredData = attendanceData.filter(record => {
        // Search term filter
        const matchesSearch = searchTerm ? 
            record.teacherName.toLowerCase().includes(searchTerm) || 
            record.subject.toLowerCase().includes(searchTerm) : true;
        
        // Subject filter
        const matchesSubject = subjectFilter ? record.subject === subjectFilter : true;
        
        // Status filter
        const matchesStatus = statusFilter ? record.status === statusFilter : true;
        
        // Date range filter
        const recordDate = new Date(record.date);
        const fromDate = dateFromFilter ? new Date(dateFromFilter) : null;
        const toDate = dateToFilter ? new Date(dateToFilter) : null;
        
        // Set time to midnight for accurate date comparison
        if (fromDate) fromDate.setHours(0, 0, 0, 0);
        if (toDate) toDate.setHours(23, 59, 59, 999);
        
        const matchesDateRange = 
            (!fromDate || recordDate >= fromDate) && 
            (!toDate || recordDate <= toDate);
        
        return matchesSearch && matchesSubject && matchesStatus && matchesDateRange;
    });
    
    // Display filtered results
    displayAttendanceData(filteredData);
}

// Initialize Chart.js chart
function initializeChart() {
    const ctx = document.getElementById('attendance-chart');
    if (!ctx) return;
    
    // Get attendance data
    const attendanceData = JSON.parse(localStorage.getItem('attendanceData')) || [];
    
    // Create the chart
    window.attendanceChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Present', 'Absent', 'Late'],
            datasets: [{
                label: 'Attendance Status',
                data: [0, 0, 0], // Will be updated by updateChart()
                backgroundColor: [
                    'rgba(76, 175, 80, 0.6)',  // Present - Green
                    'rgba(244, 67, 54, 0.6)',  // Absent - Red
                    'rgba(255, 152, 0, 0.6)'   // Late - Orange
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
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: 'Attendance Distribution',
                    color: '#f4f4f4',
                    font: {
                        size: 16
                    }
                }
            }
        }
    });
    
    // Update chart with data
    updateChart(attendanceData);
}

// Update chart with new data
function updateChart(attendanceData) {
    if (!window.attendanceChart) return;
    
    // Count by status
    const presentCount = attendanceData.filter(record => record.status === 'Present').length;
    const absentCount = attendanceData.filter(record => record.status === 'Absent').length;
    const lateCount = attendanceData.filter(record => record.status === 'Late').length;
    
    // Update chart data
    window.attendanceChart.data.datasets[0].data = [presentCount, absentCount, lateCount];
    window.attendanceChart.update();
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