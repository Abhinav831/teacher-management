// Settings Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Check authentication status
    checkAuthStatus();
    
    // Add navigation links event listeners
    setupNavigationListeners();
    
    // Initialize settings page
    initSettingsTabs();
    initProfileSettings();
    initAccountSettings();
    initSystemSettings();
    initDashboardSettings();
    initDataSettings();
    initHelpSupport();
    loadSavedSettings();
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

// Setup navigation event listeners
function setupNavigationListeners() {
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
}

// Tab Navigation
function initSettingsTabs() {
    const tabLinks = document.querySelectorAll('.settings-nav li');
    const tabContents = document.querySelectorAll('.settings-tab');

    tabLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Remove active class from all tabs
            tabLinks.forEach(item => item.classList.remove('active'));
            tabContents.forEach(item => item.classList.remove('active'));
            
            // Add active class to clicked tab
            link.classList.add('active');
            const tabId = `${link.dataset.tab}-settings`;
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// Profile Settings
function initProfileSettings() {
    const profileUpload = document.getElementById('profile-upload');
    const changePictureBtn = document.getElementById('change-picture-btn');
    const profileImage = document.getElementById('profile-image');
    const profileImagePreview = document.getElementById('profile-image-preview');
    const themeToggle = document.getElementById('theme-toggle');
    const saveProfileBtn = document.getElementById('save-profile-btn');
    const cancelProfileBtn = document.getElementById('cancel-profile-btn');

    // Profile picture upload
    if (changePictureBtn && profileUpload) {
        changePictureBtn.addEventListener('click', () => {
            profileUpload.click();
        });

        profileUpload.addEventListener('change', (e) => {
            if (e.target.files && e.target.files[0]) {
                const reader = new FileReader();
                
                reader.onload = function(event) {
                    profileImage.src = event.target.result;
                    profileImagePreview.src = event.target.result;
                    
                    // Save to localStorage
                    localStorage.setItem('userProfileImage', event.target.result);
                    showNotification('Profile picture updated successfully!');
                };
                
                reader.readAsDataURL(e.target.files[0]);
            }
        });
    }

    // Theme toggle
    if (themeToggle) {
        themeToggle.addEventListener('change', () => {
            if (themeToggle.checked) {
                document.body.classList.add('dark-mode');
                document.body.classList.remove('light-mode');
                localStorage.setItem('theme', 'dark');
            } else {
                document.body.classList.add('light-mode');
                document.body.classList.remove('dark-mode');
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // Save profile changes
    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', () => {
            const displayName = document.getElementById('display-name').value;
            const email = document.getElementById('email').value;
            const currentPassword = document.getElementById('current-password').value;
            const newPassword = document.getElementById('new-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;

            // Validate inputs
            if (!displayName || !email) {
                showNotification('Name and email are required!', 'error');
                return;
            }

            // Password change validation
            if (newPassword) {
                if (!currentPassword) {
                    showNotification('Current password is required to set a new password!', 'error');
                    return;
                }
                if (newPassword !== confirmPassword) {
                    showNotification('New passwords do not match!', 'error');
                    return;
                }
                // Here you would typically verify the current password with the server
                // For demo purposes, we'll just simulate success
            }

            // Save to localStorage
            const userData = {
                displayName,
                email,
                // Don't store passwords in localStorage in a real app
                // This is just for demo purposes
                passwordChanged: newPassword ? true : false
            };

            localStorage.setItem('userData', JSON.stringify(userData));
            showNotification('Profile updated successfully!');

            // Update displayed name
            document.querySelectorAll('.profile span').forEach(span => {
                span.textContent = displayName;
            });

            // Clear password fields
            document.getElementById('current-password').value = '';
            document.getElementById('new-password').value = '';
            document.getElementById('confirm-password').value = '';
        });
    }

    // Cancel profile changes
    if (cancelProfileBtn) {
        cancelProfileBtn.addEventListener('click', () => {
            loadUserData(); // Reload saved data
            showNotification('Changes cancelled');
        });
    }
}

// Account Settings
function initAccountSettings() {
    const twoFactorToggle = document.getElementById('2fa-toggle');
    const logoutBtn = document.getElementById('logout-btn');
    const deviceRemoveBtns = document.querySelectorAll('.device-item .danger-btn');

    // 2FA toggle
    if (twoFactorToggle) {
        twoFactorToggle.addEventListener('change', () => {
            if (twoFactorToggle.checked) {
                // In a real app, this would trigger the 2FA setup process
                showNotification('Two-factor authentication enabled!');
                localStorage.setItem('2fa-enabled', 'true');
            } else {
                showNotification('Two-factor authentication disabled!');
                localStorage.setItem('2fa-enabled', 'false');
            }
        });
    }

    // Logout button
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to logout from all devices?')) {
                showNotification('Logged out from all devices!');
                // In a real app, this would call an API to invalidate all sessions
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            }
        });
    }

    // Remove device buttons
    deviceRemoveBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const deviceItem = e.target.closest('.device-item');
            if (confirm('Are you sure you want to remove this device?')) {
                deviceItem.style.opacity = '0';
                setTimeout(() => {
                    deviceItem.remove();
                    showNotification('Device removed successfully!');
                }, 300);
            }
        });
    });
}

// System Preferences
function initSystemSettings() {
    const languageSelect = document.getElementById('language-select');
    const notificationOptions = document.querySelectorAll('input[name="notification"]');
    const timezoneSelect = document.getElementById('timezone-select');
    const saveSystemBtn = document.getElementById('save-system-btn');
    const resetSystemBtn = document.getElementById('reset-system-btn');

    // Save system preferences
    if (saveSystemBtn) {
        saveSystemBtn.addEventListener('click', () => {
            const language = languageSelect.value;
            const timezone = timezoneSelect.value;
            let notificationType = '';
            
            notificationOptions.forEach(option => {
                if (option.checked) {
                    notificationType = option.value;
                }
            });

            // Save to localStorage
            const systemPreferences = {
                language,
                notificationType,
                timezone
            };

            localStorage.setItem('systemPreferences', JSON.stringify(systemPreferences));
            showNotification('System preferences saved successfully!');
        });
    }

    // Reset system preferences
    if (resetSystemBtn) {
        resetSystemBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset system preferences to default?')) {
                // Reset to defaults
                languageSelect.value = 'en';
                document.getElementById('notification-email').checked = true;
                timezoneSelect.value = 'UTC-05:00';
                
                // Clear from localStorage
                localStorage.removeItem('systemPreferences');
                showNotification('System preferences reset to default!');
            }
        });
    }
}

// Dashboard Customization
function initDashboardSettings() {
    const layoutOptions = document.querySelectorAll('input[name="layout"]');
    const chartsToggle = document.getElementById('charts-toggle');
    const widgetItems = document.querySelectorAll('.widget-item');
    const saveDashboardBtn = document.getElementById('save-dashboard-btn');
    const resetDashboardBtn = document.getElementById('reset-dashboard-btn');

    // Initialize drag and drop for widgets
    initDragAndDrop();

    // Save dashboard settings
    if (saveDashboardBtn) {
        saveDashboardBtn.addEventListener('click', () => {
            let layoutStyle = '';
            layoutOptions.forEach(option => {
                if (option.checked) {
                    layoutStyle = option.value;
                }
            });

            const showCharts = chartsToggle.checked;
            
            // Get widget order
            const widgetOrder = [];
            document.querySelectorAll('.widget-item').forEach(widget => {
                widgetOrder.push(widget.querySelector('span').textContent);
            });

            // Save to localStorage
            const dashboardSettings = {
                layoutStyle,
                showCharts,
                widgetOrder
            };

            localStorage.setItem('dashboardSettings', JSON.stringify(dashboardSettings));
            showNotification('Dashboard settings saved successfully!');
        });
    }

    // Reset dashboard settings
    if (resetDashboardBtn) {
        resetDashboardBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset dashboard layout to default?')) {
                // Reset to defaults
                document.getElementById('layout-expanded').checked = true;
                chartsToggle.checked = true;
                
                // Reset widget order (would need to reload the page in a real app)
                // For demo, we'll just show a notification
                showNotification('Dashboard layout reset to default!');
                localStorage.removeItem('dashboardSettings');
            }
        });
    }
}

// Initialize drag and drop for widgets
function initDragAndDrop() {
    const widgetOrder = document.querySelector('.widget-order');
    let draggedItem = null;

    document.querySelectorAll('.widget-item').forEach(item => {
        // Drag start
        item.addEventListener('dragstart', function() {
            draggedItem = this;
            setTimeout(() => {
                this.style.opacity = '0.4';
            }, 0);
        });

        // Drag end
        item.addEventListener('dragend', function() {
            draggedItem = null;
            this.style.opacity = '1';
        });

        // Drag over
        item.addEventListener('dragover', function(e) {
            e.preventDefault();
        });

        // Drag enter
        item.addEventListener('dragenter', function(e) {
            e.preventDefault();
            this.classList.add('drag-over');
        });

        // Drag leave
        item.addEventListener('dragleave', function() {
            this.classList.remove('drag-over');
        });

        // Drop
        item.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('drag-over');
            if (draggedItem !== this) {
                const allItems = Array.from(document.querySelectorAll('.widget-item'));
                const draggedIndex = allItems.indexOf(draggedItem);
                const droppedIndex = allItems.indexOf(this);

                if (draggedIndex < droppedIndex) {
                    widgetOrder.insertBefore(draggedItem, this.nextSibling);
                } else {
                    widgetOrder.insertBefore(draggedItem, this);
                }
            }
        });
    });
}

// Data Settings
function initDataSettings() {
    const exportButtons = document.querySelectorAll('.export-options button');
    const clearCacheBtn = document.getElementById('clear-cache-btn');
    const resetDataBtn = document.getElementById('reset-data-btn');

    // Export buttons
    exportButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const exportType = btn.id.includes('pdf') ? 'PDF' : 'Excel';
            const dataType = btn.id.includes('attendance') ? 'attendance' : 'reports';
            
            // In a real app, this would trigger a download
            showNotification(`Exporting ${dataType} data as ${exportType}...`);
            setTimeout(() => {
                showNotification(`${dataType} data exported successfully as ${exportType}!`);
            }, 1500);
        });
    });

    // Clear cache button
    if (clearCacheBtn) {
        clearCacheBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to clear the application cache?')) {
                // In a real app, this would clear the cache
                showNotification('Clearing cache...');
                setTimeout(() => {
                    showNotification('Cache cleared successfully!');
                }, 1000);
            }
        });
    }

    // Reset data button
    if (resetDataBtn) {
        resetDataBtn.addEventListener('click', () => {
            if (confirm('WARNING: This will reset all your user data and preferences. Are you sure you want to continue?')) {
                // Clear all localStorage data
                showNotification('Resetting user data...');
                setTimeout(() => {
                    localStorage.clear();
                    showNotification('User data reset successfully! Redirecting to login...');
                    setTimeout(() => {
                        window.location.href = 'index.html';
                    }, 1500);
                }, 1000);
            }
        });
    }
}

// Help & Support
function initHelpSupport() {
    const supportForm = document.getElementById('support-form');

    if (supportForm) {
        supportForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const subject = document.getElementById('support-subject').value;
            const message = document.getElementById('support-message').value;

            if (!subject || !message) {
                showNotification('Please fill in all fields!', 'error');
                return;
            }

            // In a real app, this would send the message to support
            showNotification('Sending message...');
            setTimeout(() => {
                showNotification('Message sent successfully! Our team will get back to you soon.');
                document.getElementById('support-subject').value = '';
                document.getElementById('support-message').value = '';
            }, 1000);
        });
    }
}

// Load saved settings from localStorage
function loadSavedSettings() {
    loadUserData();
    loadThemeSettings();
    loadSystemPreferences();
    loadDashboardSettings();
    load2FASettings();
}

// Load user data
function loadUserData() {
    const userData = JSON.parse(localStorage.getItem('userData'));
    if (userData) {
        document.getElementById('display-name').value = userData.displayName || 'Admin';
        document.getElementById('email').value = userData.email || 'admin@teachertracking.com';
        
        // Update displayed name
        document.querySelectorAll('.profile span').forEach(span => {
            span.textContent = userData.displayName || 'Admin';
        });
    }

    // Load profile image
    const profileImage = localStorage.getItem('userProfileImage');
    if (profileImage) {
        document.getElementById('profile-image').src = profileImage;
        document.getElementById('profile-image-preview').src = profileImage;
    }
}

// Load theme settings
function loadThemeSettings() {
    const theme = localStorage.getItem('theme');
    const themeToggle = document.getElementById('theme-toggle');
    
    if (theme === 'light') {
        document.body.classList.add('light-mode');
        document.body.classList.remove('dark-mode');
        if (themeToggle) themeToggle.checked = false;
    } else {
        document.body.classList.add('dark-mode');
        document.body.classList.remove('light-mode');
        if (themeToggle) themeToggle.checked = true;
    }
}

// Load system preferences
function loadSystemPreferences() {
    const systemPreferences = JSON.parse(localStorage.getItem('systemPreferences'));
    if (systemPreferences) {
        document.getElementById('language-select').value = systemPreferences.language || 'en';
        document.getElementById('timezone-select').value = systemPreferences.timezone || 'UTC-05:00';
        
        // Set notification type
        const notificationType = systemPreferences.notificationType || 'email';
        document.getElementById(`notification-${notificationType}`).checked = true;
    }
}

// Load dashboard settings
function loadDashboardSettings() {
    const dashboardSettings = JSON.parse(localStorage.getItem('dashboardSettings'));
    if (dashboardSettings) {
        // Set layout style
        const layoutStyle = dashboardSettings.layoutStyle || 'expanded';
        document.getElementById(`layout-${layoutStyle}`).checked = true;
        
        // Set charts toggle
        document.getElementById('charts-toggle').checked = dashboardSettings.showCharts !== false;
        
        // Set widget order (would need more complex logic in a real app)
    }
}

// Load 2FA settings
function load2FASettings() {
    const twoFactorEnabled = localStorage.getItem('2fa-enabled');
    if (twoFactorEnabled === 'true') {
        document.getElementById('2fa-toggle').checked = true;
    } else {
        document.getElementById('2fa-toggle').checked = false;
    }
}

// Show notification
function showNotification(message, type = 'success') {
    // Check if notification container exists, if not create it
    let notificationContainer = document.querySelector('.notification-container');
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.className = 'notification-container';
        document.body.appendChild(notificationContainer);
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-icon">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        </div>
        <div class="notification-message">${message}</div>
    `;

    // Add to container
    notificationContainer.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    // Remove after delay
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add notification styles if not already in the document
function addNotificationStyles() {
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification-container {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            
            .notification {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 15px;
                background-color: rgba(30, 30, 30, 0.9);
                border-radius: 8px;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
                color: white;
                transform: translateX(100%);
                opacity: 0;
                transition: all 0.3s ease;
                max-width: 350px;
            }
            
            .notification.show {
                transform: translateX(0);
                opacity: 1;
            }
            
            .notification.success .notification-icon i {
                color: var(--success-color);
            }
            
            .notification.error .notification-icon i {
                color: var(--danger-color);
            }
            
            .notification-icon i {
                font-size: 1.5rem;
            }
            
            .notification-message {
                font-size: 0.9rem;
            }
        `;
        document.head.appendChild(style);
    }
}

// Call to add notification styles
addNotificationStyles();