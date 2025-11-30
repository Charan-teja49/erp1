// Application Data
const appData = {
  credentials: [
    {"username": "fedf13", "password": "student123", "role": "student"},
    {"username": "teacher1", "password": "teacher123", "role": "teacher"},
    {"username": "admin1", "password": "admin123", "role": "admin"},
    {"username": "administrator1", "password": "admin123", "role": "administrator"}
  ],
  students: [
    {
      username: "fedf13",
      name: "Frederick Edwin Davis Franklin",
      studentId: "STU2024013",
      email: "fedf13@university.edu",
      phone: "+1-555-0123",
      address: "123 Campus Drive, University City, UC 12345",
      dateOfBirth: "2002-03-15",
      enrollmentDate: "2022-08-20",
      program: "Computer Science Engineering",
      emergencyContact: "Martha Franklin (Mother) - +1-555-0124",
      courses: [
        { name: "CSE", credits: 5, grade: 10, semester: "even" },
        { name: "ECE", credits: 4, grade: 10, semester: "even" },
        { name: "EEE", credits: 5.5, grade: 10, semester: "even" }
      ],
      attendance: {
        requiredAttendance: 85,
        currentAttendance: 90,
        subjects: [
          { subject: "Mathematics", required: 85, current: 92 },
          { subject: "Physics", required: 85, current: 88 },
          { subject: "Computer Science", required: 85, current: 95 },
          { subject: "Electronics", required: 85, current: 87 }
        ]
      }
    },
    {
      username: "alice_j",
      name: "Alice Johnson",
      studentId: "STU2024014",
      email: "alice.j@university.edu",
      phone: "+1-555-0125",
      address: "456 University Ave, University City, UC 12345",
      dateOfBirth: "2001-07-22",
      enrollmentDate: "2021-08-20",
      program: "Electrical Engineering",
      emergencyContact: "Robert Johnson (Father) - +1-555-0126",
      courses: [
        { name: "EEE", credits: 5.5, grade: 9, semester: "even" },
        { name: "ECE", credits: 4, grade: 9.5, semester: "even" }
      ],
      attendance: {
        requiredAttendance: 85,
        currentAttendance: 88,
        subjects: [
          { subject: "Electronics", required: 85, current: 90 },
          { subject: "Circuit Analysis", required: 85, current: 86 },
          { subject: "Signal Processing", required: 85, current: 88 }
        ]
      }
    }
  ],
  teachers: [
    {
      username: "teacher1",
      name: "Dr. Sarah Johnson",
      subjects: ["Maths", "FEDF"],
      schedule: [
        { period: "Period-1", time: "09:00-10:00", room: "Room 5", subject: "Mathematics" },
        { period: "Period-3", time: "11:00-12:00", room: "Room 8", subject: "Physics" },
        { period: "Period-5", time: "14:00-15:00", room: "Room 12", subject: "FEDF" },
        { period: "Period-7", time: "16:00-17:00", room: "Room 13", subject: "Advanced Mathematics" }
      ]
    }
  ],
  erpSettings: {
    academicYear: "2024-2025",
    semesters: ["Even Sem 2025", "Odd Sem 2024", "Summer"],
    currentSemester: "Even Sem 2025"
  },
  roles: [
    {
      name: "Student",
      users: [
        { name: "Frederick Franklin", username: "fedf13", status: "Active" },
        { name: "Alice Johnson", username: "alice_j", status: "Active" }
      ]
    },
    {
      name: "Teacher", 
      users: [
        { name: "Dr. Sarah Johnson", username: "teacher1", status: "Active" }
      ]
    },
    {
      name: "Admin",
      users: [
        { name: "System Admin", username: "admin1", status: "Active" }
      ]
    },
    {
      name: "Administrator",
      users: [
        { name: "Super Admin", username: "administrator1", status: "Active" }
      ]
    }
  ]
};

// Application State
let currentUser = null;
let currentRole = null;

// DOM Elements
const pages = {
  login: document.getElementById('loginPage'),
  register: document.getElementById('registerPage'),
  studentDashboard: document.getElementById('studentDashboard'),
  teacherDashboard: document.getElementById('teacherDashboard'),
  adminDashboard: document.getElementById('adminDashboard')
};

// Utility Functions
function showPage(pageName) {
  Object.values(pages).forEach(page => page.classList.add('hidden'));
  if (pages[pageName]) {
    pages[pageName].classList.remove('hidden');
  }
}

function showNotification(message, isError = false) {
  const notification = document.getElementById('notification');
  const messageEl = document.getElementById('notificationMessage');
  
  messageEl.textContent = message;
  notification.classList.toggle('error', isError);
  notification.classList.remove('hidden');
  
  setTimeout(() => {
    notification.classList.add('hidden');
  }, 3000);
}

function showModal(modalId) {
  document.getElementById(modalId).classList.remove('hidden');
}

function hideModal(modalId) {
  document.getElementById(modalId).classList.add('hidden');
}

// Authentication Functions
function handleLogin(event) {
  event.preventDefault();
  
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  
  // Find matching credentials
  const credential = appData.credentials.find(cred => 
    cred.username === username && cred.password === password
  );
  
  if (credential) {
    currentRole = credential.role;
    
    // Set current user based on role
    if (credential.role === 'student') {
      currentUser = appData.students.find(s => s.username === username);
      if (currentUser) {
        showStudentDashboard();
        showNotification(`Welcome back, ${currentUser.name}!`);
      } else {
        showNotification('Student data not found', true);
      }
    } else if (credential.role === 'teacher') {
      currentUser = appData.teachers.find(t => t.username === username);
      if (currentUser) {
        showTeacherDashboard();
        showNotification(`Welcome back, ${currentUser.name}!`);
      } else {
        // Fallback for teacher data
        currentUser = { name: 'Dr. Sarah Johnson', username: username };
        showTeacherDashboard();
        showNotification(`Welcome back, ${currentUser.name}!`);
      }
    } else if (credential.role === 'admin' || credential.role === 'administrator') {
      // Set admin user data
      if (credential.role === 'admin') {
        currentUser = { name: 'System Admin', username: username, role: 'admin' };
      } else {
        currentUser = { name: 'Super Admin', username: username, role: 'administrator' };
      }
      showAdminDashboard();
      showNotification(`Welcome back, ${currentUser.name}!`);
    }
  } else {
    showNotification('Invalid username or password. Please try again.', true);
  }
}

function handleRegister(event) {
  event.preventDefault();
  
  const name = document.getElementById('registerName').value;
  const username = document.getElementById('registerUsername').value;
  const password = document.getElementById('registerPassword').value;
  const role = document.getElementById('registerRole').value;
  
  // Check if username already exists
  const existingCredential = appData.credentials.find(cred => cred.username === username);
  
  if (existingCredential) {
    showNotification('Username already exists. Please choose a different username.', true);
    return;
  }
  
  // Add new credential
  appData.credentials.push({
    username: username,
    password: password,
    role: role
  });
  
  // Add new user to appropriate role data
  const newUser = { name: name, username: username, status: 'Active' };
  const roleData = appData.roles.find(r => r.name.toLowerCase() === role);
  if (roleData) {
    roleData.users.push(newUser);
  }
  
  showNotification('Registration successful! Please login with your credentials.');
  showPage('login');
  document.getElementById('registerForm').reset();
}

function handleLogout() {
  currentUser = null;
  currentRole = null;
  showPage('login');
  document.getElementById('loginForm').reset();
  showNotification('Logged out successfully.');
}

// Student Dashboard Functions
function showStudentDashboard() {
  showPage('studentDashboard');
  document.getElementById('studentWelcome').textContent = `Welcome, ${currentUser.name}`;
  loadAcademicRecords();
  loadAttendanceRecords();
  loadStudentProfile();
}

function loadAcademicRecords() {
  const tableBody = document.getElementById('academicRecordsTable');
  tableBody.innerHTML = '';
  
  currentUser.courses.forEach(course => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${course.name}</td>
      <td>${course.credits}</td>
      <td>${course.grade}</td>
      <td>${course.semester}</td>
    `;
    tableBody.appendChild(row);
  });
}

function loadAttendanceRecords() {
  const tableBody = document.getElementById('attendanceRecordsTable');
  tableBody.innerHTML = '';
  
  currentUser.attendance.subjects.forEach(subject => {
    const row = document.createElement('tr');
    const status = subject.current >= subject.required ? 'Good' : 'Below Required';
    const statusClass = subject.current >= subject.required ? 'status--success' : 'status--warning';
    
    row.innerHTML = `
      <td>${currentUser.name}</td>
      <td>${subject.subject}</td>
      <td>${subject.required}%</td>
      <td>${subject.current}%</td>
      <td><span class="status ${statusClass}">${status}</span></td>
    `;
    tableBody.appendChild(row);
  });
}

function loadStudentProfile() {
  const container = document.getElementById('studentProfileContainer');
  container.innerHTML = `
    <div class="profile-section">
      <h4>Personal Information</h4>
      <div class="profile-item">
        <span class="profile-label">Full Name:</span>
        <span class="profile-value">${currentUser.name}</span>
      </div>
      <div class="profile-item">
        <span class="profile-label">Student ID:</span>
        <span class="profile-value">${currentUser.studentId}</span>
      </div>
      <div class="profile-item">
        <span class="profile-label">Email:</span>
        <span class="profile-value">${currentUser.email}</span>
      </div>
      <div class="profile-item">
        <span class="profile-label">Phone:</span>
        <span class="profile-value">${currentUser.phone}</span>
      </div>
      <div class="profile-item">
        <span class="profile-label">Date of Birth:</span>
        <span class="profile-value">${currentUser.dateOfBirth}</span>
      </div>
    </div>
    <div class="profile-section">
      <h4>Academic Information</h4>
      <div class="profile-item">
        <span class="profile-label">Program:</span>
        <span class="profile-value">${currentUser.program}</span>
      </div>
      <div class="profile-item">
        <span class="profile-label">Enrollment Date:</span>
        <span class="profile-value">${currentUser.enrollmentDate}</span>
      </div>
      <div class="profile-item">
        <span class="profile-label">Overall Attendance:</span>
        <span class="profile-value">${currentUser.attendance.currentAttendance}%</span>
      </div>
    </div>
    <div class="profile-section">
      <h4>Contact Information</h4>
      <div class="profile-item">
        <span class="profile-label">Address:</span>
        <span class="profile-value">${currentUser.address}</span>
      </div>
      <div class="profile-item">
        <span class="profile-label">Emergency Contact:</span>
        <span class="profile-value">${currentUser.emergencyContact}</span>
      </div>
    </div>
  `;
}

// Teacher Dashboard Functions
function showTeacherDashboard() {
  showPage('teacherDashboard');
  document.getElementById('teacherWelcome').textContent = `Welcome, ${currentUser.name}`;
  loadClassSchedule();
  loadManageStudents();
}

function loadClassSchedule() {
  const tableBody = document.getElementById('classScheduleTable');
  tableBody.innerHTML = '';
  
  const teacher = appData.teachers.find(t => t.username === currentUser.username);
  if (teacher && teacher.schedule) {
    teacher.schedule.forEach(period => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${period.period}</td>
        <td>${period.time}</td>
        <td>${period.room}</td>
        <td>${period.subject}</td>
      `;
      tableBody.appendChild(row);
    });
  } else {
    // Fallback schedule data
    const fallbackSchedule = [
      { period: "Period-1", time: "09:00-10:00", room: "Room 5", subject: "Mathematics" },
      { period: "Period-3", time: "11:00-12:00", room: "Room 8", subject: "Physics" },
      { period: "Period-5", time: "14:00-15:00", room: "Room 12", subject: "FEDF" },
      { period: "Period-7", time: "16:00-17:00", room: "Room 13", subject: "Advanced Mathematics" }
    ];
    
    fallbackSchedule.forEach(period => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${period.period}</td>
        <td>${period.time}</td>
        <td>${period.room}</td>
        <td>${period.subject}</td>
      `;
      tableBody.appendChild(row);
    });
  }
}

function loadManageStudents() {
  const tableBody = document.getElementById('manageStudentsTable');
  tableBody.innerHTML = '';
  
  appData.students.forEach(student => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.studentId}</td>
      <td>${student.program}</td>
      <td><span class="status status--success">Active</span></td>
      <td><button class="btn btn--secondary btn--sm view-profile-btn" data-student="${student.username}">View Profile</button></td>
    `;
    tableBody.appendChild(row);
  });
}

// Admin Dashboard Functions
function showAdminDashboard() {
  showPage('adminDashboard');
  document.getElementById('adminWelcome').textContent = `Welcome, ${currentUser.name}`;
  loadERPSettings();
}

function loadERPSettings() {
  document.getElementById('academicYearInput').value = appData.erpSettings.academicYear;
  document.getElementById('currentSemesterSelect').value = appData.erpSettings.currentSemester;
}

function saveERPSettings() {
  const academicYear = document.getElementById('academicYearInput').value;
  const currentSemester = document.getElementById('currentSemesterSelect').value;
  
  appData.erpSettings.academicYear = academicYear;
  appData.erpSettings.currentSemester = currentSemester;
  
  showNotification('ERP settings saved successfully!');
}

// Modal Functions
function showGradingDetails(subject) {
  const modalTitle = document.getElementById('gradingModalTitle');
  const modalBody = document.getElementById('gradingModalBody');
  
  modalTitle.textContent = `${subject.toUpperCase()} - Grade Details`;
  
  let content = '';
  if (subject === 'maths') {
    content = `
      <div class="grade-distribution">
        <h5>Grade Distribution</h5>
        <div class="grade-stats">
          <div class="grade-stat">
            <div class="grade-stat-value">8.5</div>
            <div class="grade-stat-label">Average Grade</div>
          </div>
          <div class="grade-stat">
            <div class="grade-stat-value">25</div>
            <div class="grade-stat-label">Total Students</div>
          </div>
          <div class="grade-stat">
            <div class="grade-stat-value">92%</div>
            <div class="grade-stat-label">Pass Rate</div>
          </div>
          <div class="grade-stat">
            <div class="grade-stat-value">5</div>
            <div class="grade-stat-label">Assignments</div>
          </div>
        </div>
      </div>
      <div class="assignment-section">
        <h5>Recent Assignments</h5>
        <ul class="assignment-list">
          <li class="assignment-item">
            <div class="assignment-title">Calculus Integration Test</div>
            <div class="assignment-meta">
              <span>Due: 2024-12-20</span>
              <span>Submitted: 22/25</span>
            </div>
          </li>
          <li class="assignment-item">
            <div class="assignment-title">Linear Algebra Assignment</div>
            <div class="assignment-meta">
              <span>Due: 2024-12-25</span>
              <span>Submitted: 25/25</span>
            </div>
          </li>
          <li class="assignment-item">
            <div class="assignment-title">Statistics Problem Set</div>
            <div class="assignment-meta">
              <span>Due: 2024-12-30</span>
              <span>Submitted: 20/25</span>
            </div>
          </li>
        </ul>
      </div>
    `;
  } else if (subject === 'fedf') {
    content = `
      <div class="grade-distribution">
        <h5>Grade Distribution</h5>
        <div class="grade-stats">
          <div class="grade-stat">
            <div class="grade-stat-value">9.2</div>
            <div class="grade-stat-label">Average Grade</div>
          </div>
          <div class="grade-stat">
            <div class="grade-stat-value">18</div>
            <div class="grade-stat-label">Total Students</div>
          </div>
          <div class="grade-stat">
            <div class="grade-stat-value">100%</div>
            <div class="grade-stat-label">Pass Rate</div>
          </div>
          <div class="grade-stat">
            <div class="grade-stat-value">3</div>
            <div class="grade-stat-label">Projects</div>
          </div>
        </div>
      </div>
      <div class="assignment-section">
        <h5>Recent Projects</h5>
        <ul class="assignment-list">
          <li class="assignment-item">
            <div class="assignment-title">Engineering Design Project</div>
            <div class="assignment-meta">
              <span>Due: 2024-12-22</span>
              <span>Submitted: 18/18</span>
            </div>
          </li>
          <li class="assignment-item">
            <div class="assignment-title">Function Analysis Report</div>
            <div class="assignment-meta">
              <span>Due: 2024-12-28</span>
              <span>Submitted: 15/18</span>
            </div>
          </li>
          <li class="assignment-item">
            <div class="assignment-title">System Design Presentation</div>
            <div class="assignment-meta">
              <span>Due: 2025-01-05</span>
              <span>Submitted: 0/18</span>
            </div>
          </li>
        </ul>
      </div>
    `;
  }
  
  modalBody.innerHTML = content;
  showModal('gradingModal');
}

function showStudentProfileModal(username) {
  const student = appData.students.find(s => s.username === username);
  const modalBody = document.getElementById('studentProfileModalBody');
  
  if (student) {
    modalBody.innerHTML = `
      <div class="profile-container">
        <div class="profile-section">
          <h4>Personal Information</h4>
          <div class="profile-item">
            <span class="profile-label">Full Name:</span>
            <span class="profile-value">${student.name}</span>
          </div>
          <div class="profile-item">
            <span class="profile-label">Student ID:</span>
            <span class="profile-value">${student.studentId}</span>
          </div>
          <div class="profile-item">
            <span class="profile-label">Email:</span>
            <span class="profile-value">${student.email}</span>
          </div>
          <div class="profile-item">
            <span class="profile-label">Phone:</span>
            <span class="profile-value">${student.phone}</span>
          </div>
        </div>
        <div class="profile-section">
          <h4>Academic Information</h4>
          <div class="profile-item">
            <span class="profile-label">Program:</span>
            <span class="profile-value">${student.program}</span>
          </div>
          <div class="profile-item">
            <span class="profile-label">Enrollment Date:</span>
            <span class="profile-value">${student.enrollmentDate}</span>
          </div>
          <div class="profile-item">
            <span class="profile-label">Overall Attendance:</span>
            <span class="profile-value">${student.attendance.currentAttendance}%</span>
          </div>
        </div>
        <div class="profile-section">
          <h4>Contact Information</h4>
          <div class="profile-item">
            <span class="profile-label">Address:</span>
            <span class="profile-value">${student.address}</span>
          </div>
          <div class="profile-item">
            <span class="profile-label">Emergency Contact:</span>
            <span class="profile-value">${student.emergencyContact}</span>
          </div>
        </div>
      </div>
    `;
  }
  
  showModal('studentProfileModal');
}

function showRoleUsersModal(roleName) {
  const role = appData.roles.find(r => r.name.toLowerCase() === roleName.toLowerCase());
  const modalTitle = document.getElementById('roleUsersModalTitle');
  const modalBody = document.getElementById('roleUsersModalBody');
  
  modalTitle.textContent = `${role.name} Users`;
  
  let content = '<ul class="user-list">';
  role.users.forEach(user => {
    content += `
      <li class="user-item">
        <div class="user-info">
          <h5>${user.name}</h5>
          <p>Username: ${user.username}</p>
        </div>
        <span class="user-status active">${user.status}</span>
      </li>
    `;
  });
  content += '</ul>';
  
  modalBody.innerHTML = content;
  showModal('roleUsersModal');
}

// Navigation Functions
function setupNavigation() {
  // Dashboard navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = e.target.getAttribute('data-section');
      
      // Update active nav link
      e.target.closest('.nav-menu').querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      e.target.classList.add('active');
      
      // Show corresponding content section
      e.target.closest('.dashboard').querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
      document.getElementById(section).classList.add('active');
    });
  });
}

// Event Listeners
function setupEventListeners() {
  // Authentication
  document.getElementById('loginForm').addEventListener('submit', handleLogin);
  document.getElementById('registerForm').addEventListener('submit', handleRegister);
  document.getElementById('showRegister').addEventListener('click', (e) => {
    e.preventDefault();
    showPage('register');
  });
  document.getElementById('showLogin').addEventListener('click', (e) => {
    e.preventDefault();
    showPage('login');
  });
  
  // Logout buttons
  document.getElementById('logoutBtn').addEventListener('click', handleLogout);
  document.getElementById('teacherLogoutBtn').addEventListener('click', handleLogout);
  document.getElementById('adminLogoutBtn').addEventListener('click', handleLogout);
  
  // Modal close buttons
  document.getElementById('closeGradingModal').addEventListener('click', () => hideModal('gradingModal'));
  document.getElementById('closeStudentProfileModal').addEventListener('click', () => hideModal('studentProfileModal'));
  document.getElementById('closeRoleUsersModal').addEventListener('click', () => hideModal('roleUsersModal'));
  
  // Close modals when clicking outside
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.closest('.modal').classList.add('hidden');
      }
    });
  });
  
  // Teacher dashboard buttons
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('view-details-btn')) {
      const subject = e.target.getAttribute('data-subject');
      showGradingDetails(subject);
    }
    
    if (e.target.classList.contains('view-profile-btn')) {
      const studentUsername = e.target.getAttribute('data-student');
      showStudentProfileModal(studentUsername);
    }
    
    if (e.target.classList.contains('view-users-btn')) {
      const role = e.target.getAttribute('data-role');
      showRoleUsersModal(role);
    }
  });
  
  // Admin ERP settings
  document.getElementById('saveERPSettings').addEventListener('click', saveERPSettings);
  
  // Setup navigation
  setupNavigation();
}

// Initialize Application
function initApp() {
  setupEventListeners();
  showPage('login');
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);