# Futuristic Teacher Tracking System

## Overview
A modern, web-based Teacher Tracking System with a futuristic glowing/neon theme. This application allows administrators to track teacher attendance, performance, and login activities through an intuitive dashboard interface.

## Features

### 🔐 Login/Signup Page
- Modern UI with glowing/neon theme
- Username/email + password input fields
- Login, Signup, and Skip buttons (Skip directly opens dashboard)
- Local storage-based authentication

### 📊 Dashboard Page
- **Sidebar Navigation:** Dashboard, Teachers, Attendance, Reports, Settings
- **Top Metrics:**
  - Total Teachers
  - Present Today
  - Absent Today
  - Average Login Rate
- **Visualizations:**
  - Line chart for monthly attendance
  - Pie chart for teacher performance (Excellent, Good, Average)
- **Data Tables:**
  - Recent Logins (Name, Subject, Time)
  - Teacher Attendance with status icons (Present/Absent)
- Back button to return to Login/Signup page
- User profile avatar in top right

## Tech Stack
- **Frontend:** HTML, CSS, JavaScript
- **Charts:** Chart.js
- **Authentication:** Local Storage
- **Design:** Responsive, mobile-friendly

## Navigation Logic
- Skip button → Directly go to dashboard
- Back button on dashboard → Return to login/signup
- Login state stored in localStorage

## Setup Instructions

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Use the following demo credentials:
   - Username: `admin`
   - Password: `admin123`
4. Or click "Skip to Dashboard" to enter demo mode

## Project Structure

```
teacher-management/
├── css/
│   ├── style.css        # Main styles
│   └── dashboard.css    # Dashboard-specific styles
├── js/
│   ├── auth.js          # Authentication functionality
│   └── dashboard.js     # Dashboard functionality and charts
├── index.html          # Login/Signup page
├── dashboard.html      # Dashboard page
└── README.md           # Project documentation
```

## Future Enhancements
- Backend integration with Node.js or Firebase
- Real-time data updates
- Teacher profile management
- Attendance tracking system
- Reporting and analytics features

## Credits
- [Chart.js](https://www.chartjs.org/) for data visualization
- [Font Awesome](https://fontawesome.com/) for icons