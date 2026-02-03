// Dashboard functionality

// Check if user is logged in
function checkAuthStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        // User is not logged in, redirect to login page
        window.location.href = 'index.html';
    }
    
    // Get user info
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    // Update UI with user info
    const profileElement = document.querySelector('.profile span');
    if (profileElement && currentUser.username) {
        profileElement.textContent = currentUser.username;
    }
    
    // Check if in demo mode
    const isDemoMode = localStorage.getItem('isDemoMode');
    if (isDemoMode) {
        showNotification('You are in demo mode. Some features may be limited.', 'info');
    }
}

// Initialize dashboard data
function initDashboard() {
    // Initialize charts
    initAttendanceChart();
    initPerformanceChart();
    
    // Initialize demo data
    updateMetrics();
}

// Update dashboard metrics
function updateMetrics() {
    // In a real app, these would be fetched from an API
    const metrics = {
        totalTeachers: 42,
        presentToday: 38,
        absentToday: 4,
        avgLoginRate: '90.5%'
    };
    
    // Update the UI
    document.getElementById('total-teachers').textContent = metrics.totalTeachers;
    document.getElementById('present-today').textContent = metrics.presentToday;
    document.getElementById('absent-today').textContent = metrics.absentToday;
    document.getElementById('avg-login-rate').textContent = metrics.avgLoginRate;
}

// Initialize attendance chart
function initAttendanceChart() {
    const ctx = document.getElementById('attendance-chart').getContext('2d');
    
    // Chart configuration
    const attendanceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Attendance Rate',
                data: [88, 92, 90, 85, 87, 94, 91, 89, 93, 95, 92, 96],
                borderColor: '#00bcd4',
                backgroundColor: 'rgba(0, 188, 212, 0.1)',
                borderWidth: 3,
                pointBackgroundColor: '#00bcd4',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7,
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: '#f4f4f4',
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(30, 30, 30, 0.8)',
                    titleColor: '#00bcd4',
                    bodyColor: '#f4f4f4',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    padding: 10,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `Attendance: ${context.parsed.y}%`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: '#aaa'
                    }
                },
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: '#aaa',
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// Initialize performance chart
function initPerformanceChart() {
    const ctx = document.getElementById('performance-chart').getContext('2d');
    
    // Chart configuration
    const performanceChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Excellent', 'Good', 'Average'],
            datasets: [{
                data: [15, 20, 7],
                backgroundColor: [
                    '#7c4dff',
                    '#00bcd4',
                    '#ff9800'
                ],
                borderColor: 'rgba(30, 30, 30, 0.8)',
                borderWidth: 2,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#f4f4f4',
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 30, 30, 0.8)',
                    titleColor: '#00bcd4',
                    bodyColor: '#f4f4f4',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    padding: 10,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((acc, data) => acc + data, 0);
                            const percentage = Math.round((value / total) * 100);
                            return `${label}: ${percentage}% (${value} teachers)`;
                        }
                    }
                }
            },
            animation: {
                animateScale: true,
                animateRotate: true
            }
        }
    });
}

// Show notification
function showNotification(message, type) {
    // Check if notification container exists, if not create it
    let notificationContainer = document.querySelector('.notification-container');
    
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.className = 'notification-container';
        document.body.appendChild(notificationContainer);
        
        // Add styles for the notification container
        notificationContainer.style.position = 'fixed';
        notificationContainer.style.top = '20px';
        notificationContainer.style.right = '20px';
        notificationContainer.style.zIndex = '1000';
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
        </div>
    `;
    
    // Set color based on type
    let bgColor;
    switch (type) {
        case 'success':
            bgColor = 'rgba(76, 175, 80, 0.9)';
            break;
        case 'error':
            bgColor = 'rgba(244, 67, 54, 0.9)';
            break;
        case 'info':
            bgColor = 'rgba(33, 150, 243, 0.9)';
            break;
        default:
            bgColor = 'rgba(0, 188, 212, 0.9)';
    }
    
    // Add styles for the notification
    notification.style.backgroundColor = bgColor;
    notification.style.color = 'white';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '8px';
    notification.style.marginBottom = '10px';
    notification.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    notification.style.transform = 'translateX(100%)';
    notification.style.opacity = '0';
    notification.style.transition = 'all 0.3s ease';
    
    // Add notification to container
    notificationContainer.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
        notification.style.opacity = '1';
    }, 10);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        notification.style.opacity = '0';
        
        setTimeout(() => {
            notificationContainer.removeChild(notification);
        }, 300);
    }, 3000);
}

// Handle logout
function handleLogout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('isDemoMode');
    
    // Redirect to login page
    window.location.href = 'index.html';
}

// Add event listeners for navigation
document.addEventListener('DOMContentLoaded', function() {
    // Back button event listener
    const backBtn = document.querySelector('.back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', handleLogout);
    }
    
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
    
    // Check auth status and initialize dashboard
    checkAuthStatus();
    initDashboard();
});