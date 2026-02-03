// User authentication functionality

// Sample user data (in a real app, this would be stored in a database or Firebase)
const users = [
    {
        id: 1,
        username: 'sanjit',
        email: 'sanjit@school.com',
        password: 'sanjit123',
        role: 'admin'
    },
    {
        id: 2,
        username: 'teacher1',
        email: 'teacher1@school.com',
        password: 'teacher123',
        role: 'teacher'
    }
];

// DOM Elements
const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const skipLoginBtn = document.getElementById('skip-login');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');

// Event Listeners
loginBtn.addEventListener('click', handleLogin);
signupBtn.addEventListener('click', handleSignup);
skipLoginBtn.addEventListener('click', handleSkipLogin);

// Check if user is already logged in
function checkAuthStatus() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        // User is already logged in, redirect to dashboard
        window.location.href = 'dashboard.html';
    }
}

// Handle login
function handleLogin() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    
    if (!username || !password) {
        showNotification('Please enter both username and password', 'error');
        return;
    }
    
    // Find user by username or email
    const user = users.find(u => 
        (u.username === username || u.email === username) && u.password === password
    );
    
    if (user) {
        // Store user info in localStorage (in a real app, you'd use a token)
        const userData = {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role
        };
        
        localStorage.setItem('currentUser', JSON.stringify(userData));
        localStorage.setItem('isLoggedIn', 'true');
        
        // Show success message and redirect
        showNotification('Login successful! Redirecting to dashboard...', 'success');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    } else {
        showNotification('Invalid username or password', 'error');
    }
}

// Handle signup (in a real app, this would create a new user)
function handleSignup() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    
    if (!username || !password) {
        showNotification('Please enter both username and password', 'error');
        return;
    }
    
    // Check if username already exists
    const userExists = users.some(u => u.username === username || u.email === username);
    
    if (userExists) {
        showNotification('Username or email already exists', 'error');
        return;
    }
    
    // In a real app, you would create a new user in the database
    // For this demo, we'll just show a success message
    showNotification('Account created successfully! Please login.', 'success');
    
    // Clear the form
    usernameInput.value = '';
    passwordInput.value = '';
}

// Handle skip login (demo mode)
function handleSkipLogin() {
    // Create a demo user
    const demoUser = {
        id: 999,
        username: 'demo',
        email: 'demo@school.com',
        role: 'demo'
    };
    
    localStorage.setItem('currentUser', JSON.stringify(demoUser));
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('isDemoMode', 'true');
    
    // Redirect to dashboard
    window.location.href = 'dashboard.html';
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
    
    // Add styles for the notification
    notification.style.backgroundColor = type === 'success' ? 'rgba(76, 175, 80, 0.9)' : 'rgba(244, 67, 54, 0.9)';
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

// Check auth status when page loads
document.addEventListener('DOMContentLoaded', checkAuthStatus);