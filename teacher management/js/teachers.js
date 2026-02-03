// Teachers Page JavaScript

// Check authentication status when page loads
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    loadTeachers();
    setupEventListeners();
});

// Check if user is logged in
function checkAuthStatus() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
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

// Sample teacher data (will be stored in localStorage)
const sampleTeachers = [
    {
        id: 1,
        name: 'John Smith',
        subject: 'Mathematics',
        class: '10A',
        classTime: '09:00 AM - 10:00 AM',
        joiningDate: '2023-01-15',
        status: 'present',
        contact: '+1 (555) 123-4567'
    },
    {
        id: 2,
        name: 'Sarah Johnson',
        subject: 'English Literature',
        class: '9B',
        classTime: '10:15 AM - 11:15 AM',
        joiningDate: '2022-08-10',
        status: 'present',
        contact: '+1 (555) 234-5678'
    },
    {
        id: 3,
        name: 'Michael Chen',
        subject: 'Physics',
        class: '12C',
        classTime: '11:30 AM - 12:30 PM',
        joiningDate: '2023-03-22',
        status: 'absent',
        contact: '+1 (555) 345-6789'
    },
    {
        id: 4,
        name: 'Emily Rodriguez',
        subject: 'Biology',
        class: '11A',
        classTime: '01:00 PM - 02:00 PM',
        joiningDate: '2022-11-05',
        status: 'present',
        contact: '+1 (555) 456-7890'
    },
    {
        id: 5,
        name: 'David Wilson',
        subject: 'Chemistry',
        class: '12B',
        classTime: '02:15 PM - 03:15 PM',
        joiningDate: '2023-02-18',
        status: 'absent',
        contact: '+1 (555) 567-8901'
    }
];

// Load teachers data from localStorage or use sample data if none exists
function loadTeachers() {
    let teachers = JSON.parse(localStorage.getItem('teachers'));
    
    // If no teachers data in localStorage, use sample data and save it
    if (!teachers) {
        teachers = sampleTeachers;
        localStorage.setItem('teachers', JSON.stringify(teachers));
    }
    
    displayTeachers(teachers);
}

// Display teachers in the table
function displayTeachers(teachers) {
    const tableBody = document.getElementById('teachers-table-body');
    tableBody.innerHTML = '';
    
    if (teachers.length === 0) {
        // Display a message when no teachers are found
        tableBody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center">No teachers found</td>
            </tr>
        `;
        return;
    }
    
    teachers.forEach(teacher => {
        const row = document.createElement('tr');
        
        // Format the joining date
        const joiningDate = new Date(teacher.joiningDate);
        const formattedDate = joiningDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        
        // Create status badge class based on status
        const statusClass = teacher.status.toLowerCase() === 'present' ? 'present' : 'absent';
        
        row.innerHTML = `
            <td>${teacher.name}</td>
            <td>${teacher.subject}</td>
            <td>${teacher.class}</td>
            <td>${teacher.classTime}</td>
            <td>${formattedDate}</td>
            <td><span class="status-badge ${statusClass}">${teacher.status}</span></td>
            <td>${teacher.contact}</td>
            <td>
                <div class="action-buttons">
                    <button class="edit-btn" data-id="${teacher.id}" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="delete-btn" data-id="${teacher.id}" title="Delete"><i class="fas fa-trash"></i></button>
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
    
    // Add Teacher button
    const addTeacherBtn = document.getElementById('add-teacher-btn');
    if (addTeacherBtn) {
        addTeacherBtn.addEventListener('click', openAddTeacherModal);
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
    
    // Submit teacher form
    const teacherForm = document.getElementById('teacher-form');
    if (teacherForm) {
        teacherForm.addEventListener('submit', handleTeacherFormSubmit);
    }
    
    // Confirm delete button
    const confirmDeleteBtn = document.getElementById('confirm-delete-btn');
    if (confirmDeleteBtn) {
        confirmDeleteBtn.addEventListener('click', confirmDeleteTeacher);
    }
    
    // Search input
    const searchInput = document.getElementById('search-teacher');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Sort selectors
    const sortSelect = document.getElementById('sort-by');
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSort);
    }
}

// Add event listeners to edit and delete buttons
function addActionButtonListeners() {
    // Edit buttons
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const teacherId = parseInt(this.getAttribute('data-id'));
            openEditTeacherModal(teacherId);
        });
    });
    
    // Delete buttons
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const teacherId = parseInt(this.getAttribute('data-id'));
            openDeleteConfirmationModal(teacherId);
        });
    });
}

// Open the Add Teacher modal
function openAddTeacherModal() {
    const modal = document.getElementById('teacher-modal');
    const modalTitle = document.querySelector('#teacher-modal .modal-header h2');
    const form = document.getElementById('teacher-form');
    
    // Clear the form
    form.reset();
    form.removeAttribute('data-edit-id');
    
    // Set modal title
    modalTitle.textContent = 'Add New Teacher';
    
    // Set today's date as default for joining date
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('joining-date').value = today;
    
    // Show the modal
    modal.style.display = 'block';
}

// Open the Edit Teacher modal
function openEditTeacherModal(teacherId) {
    const teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    const teacher = teachers.find(t => t.id === teacherId);
    
    if (!teacher) {
        showNotification('Teacher not found', 'error');
        return;
    }
    
    const modal = document.getElementById('teacher-modal');
    const modalTitle = document.querySelector('#teacher-modal .modal-header h2');
    const form = document.getElementById('teacher-form');
    
    // Set form data
    document.getElementById('teacher-name').value = teacher.name;
    document.getElementById('subject').value = teacher.subject;
    document.getElementById('class-assigned').value = teacher.class;
    document.getElementById('class-time').value = teacher.classTime;
    document.getElementById('joining-date').value = teacher.joiningDate;
    document.getElementById('status').value = teacher.status;
    document.getElementById('contact').value = teacher.contact;
    
    // Set form edit ID
    form.setAttribute('data-edit-id', teacherId);
    
    // Set modal title
    modalTitle.textContent = 'Edit Teacher';
    
    // Show the modal
    modal.style.display = 'block';
}

// Open delete confirmation modal
function openDeleteConfirmationModal(teacherId) {
    const teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    const teacher = teachers.find(t => t.id === teacherId);
    
    if (!teacher) {
        showNotification('Teacher not found', 'error');
        return;
    }
    
    const modal = document.getElementById('delete-modal');
    const teacherNameSpan = document.getElementById('delete-teacher-name');
    
    // Set teacher name in confirmation message
    teacherNameSpan.textContent = teacher.name;
    
    // Set teacher ID for deletion
    document.getElementById('confirm-delete-btn').setAttribute('data-id', teacherId);
    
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

// Handle teacher form submission (add or edit)
function handleTeacherFormSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const teacherName = document.getElementById('teacher-name').value;
    const subject = document.getElementById('subject').value;
    const classAssigned = document.getElementById('class-assigned').value;
    const classTime = document.getElementById('class-time').value;
    const joiningDate = document.getElementById('joining-date').value;
    const status = document.getElementById('status').value;
    const contact = document.getElementById('contact').value;
    
    // Validate form data
    if (!teacherName || !subject || !classAssigned || !classTime || !joiningDate || !status) {
        showNotification('Please fill all required fields', 'error');
        return;
    }
    
    // Get teachers from localStorage
    let teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    
    // Check if editing or adding
    const editId = this.getAttribute('data-edit-id');
    
    if (editId) {
        // Edit existing teacher
        const teacherId = parseInt(editId);
        const teacherIndex = teachers.findIndex(t => t.id === teacherId);
        
        if (teacherIndex !== -1) {
            teachers[teacherIndex] = {
                ...teachers[teacherIndex],
                name: teacherName,
                subject: subject,
                class: classAssigned,
                classTime: classTime,
                joiningDate: joiningDate,
                status: status,
                contact: contact
            };
            
            showNotification('Teacher updated successfully', 'success');
        }
    } else {
        // Add new teacher
        const newId = teachers.length > 0 ? Math.max(...teachers.map(t => t.id)) + 1 : 1;
        
        const newTeacher = {
            id: newId,
            name: teacherName,
            subject: subject,
            class: classAssigned,
            classTime: classTime,
            joiningDate: joiningDate,
            status: status,
            contact: contact
        };
        
        teachers.push(newTeacher);
        showNotification('Teacher added successfully', 'success');
    }
    
    // Save to localStorage
    localStorage.setItem('teachers', JSON.stringify(teachers));
    
    // Close modal
    closeModals();
    
    // Refresh the table
    displayTeachers(teachers);
}

// Confirm delete teacher
function confirmDeleteTeacher() {
    const teacherId = parseInt(this.getAttribute('data-id'));
    let teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    
    // Find and remove the teacher
    const updatedTeachers = teachers.filter(t => t.id !== teacherId);
    
    if (updatedTeachers.length < teachers.length) {
        // Save updated list
        localStorage.setItem('teachers', JSON.stringify(updatedTeachers));
        
        // Show notification
        showNotification('Teacher deleted successfully', 'success');
        
        // Close modal
        closeDeleteModal();
        
        // Refresh the table
        displayTeachers(updatedTeachers);
    } else {
        showNotification('Teacher not found', 'error');
    }
}

// Handle search functionality
function handleSearch() {
    const searchTerm = this.value.toLowerCase();
    const teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    
    if (!searchTerm) {
        // If search is empty, show all teachers
        displayTeachers(teachers);
        return;
    }
    
    // Filter teachers based on search term
    const filteredTeachers = teachers.filter(teacher => {
        return (
            teacher.name.toLowerCase().includes(searchTerm) ||
            teacher.subject.toLowerCase().includes(searchTerm) ||
            teacher.class.toLowerCase().includes(searchTerm)
        );
    });
    
    // Display filtered results
    displayTeachers(filteredTeachers);
}

// Handle sorting functionality
function handleSort() {
    const sortBy = this.value;
    let teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    
    // Sort teachers based on selected option
    switch (sortBy) {
        case 'name-asc':
            teachers.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            teachers.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'class-time-asc':
            teachers.sort((a, b) => {
                // Extract hours from time strings for comparison
                const timeA = a.classTime.split(' - ')[0];
                const timeB = b.classTime.split(' - ')[0];
                return timeA.localeCompare(timeB);
            });
            break;
        case 'class-time-desc':
            teachers.sort((a, b) => {
                const timeA = a.classTime.split(' - ')[0];
                const timeB = b.classTime.split(' - ')[0];
                return timeB.localeCompare(timeA);
            });
            break;
        case 'subject':
            teachers.sort((a, b) => a.subject.localeCompare(b.subject));
            break;
        case 'status':
            teachers.sort((a, b) => a.status.localeCompare(b.status));
            break;
        default:
            // Default sort by ID
            teachers.sort((a, b) => a.id - b.id);
    }
    
    // Display sorted teachers
    displayTeachers(teachers);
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

// Handle logout
function handleLogout() {
    // Clear current user from localStorage
    localStorage.removeItem('currentUser');
    
    // Redirect to login page
    window.location.href = 'index.html';
}