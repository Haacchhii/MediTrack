// Simple JS Router for SPA
import { 
  getDashboardContent, getPatientsContent, getAppointmentsContent
} from './dashboard.js';
import { 
  getPrescriptionsContent, getTelemedicineContent, getVitalsContent, 
  getMedicationsContent, getEmergencyContent, getBiometricContent,
  getSymptomCheckerContent, getTimelineContent, getLabsContent 
} from './features.js';
import {
  getHealthAnalyticsContent, getCareTimelineContent, 
  getMedicationManagerContent, getWellnessTrackerContent
} from './patientPortal.js';

// Mock users for authentication
const users = [
  { username: 'doctor', password: 'doc123', role: 'doctor' },
  { username: 'patient1', password: 'patient123', role: 'patient' },
  { username: 'patient2', password: 'patient123', role: 'patient' },
  { username: 'jose', password: 'jose123', role: 'patient' },
  { username: 'nicole', password: 'nicole123', role: 'patient' }
];

// Current route state
let currentRoute = '';

function setUser(user) {
  localStorage.setItem('currentUser', JSON.stringify(user));
}

function getUser() {
  return JSON.parse(localStorage.getItem('currentUser'));
}

function logout() {
  localStorage.removeItem('currentUser');
  currentRoute = '';
  router();
}

// Navigation function
function navigate(route) {
  currentRoute = route;
  router();
}

// Role-based dashboard components
function getDoctorDashboard() {
  return `
    <div class="nav-bar">
      <span class="accent-cyan" style="font-size: 1.5em; font-weight: 700;">MediTrack EMR</span>
      <div class="nav-links">
        <a href="#" onclick="navigate('dashboard')" class="nav-link ${!currentRoute || currentRoute === 'dashboard' ? 'active' : ''}">Dashboard</a>
        <a href="#" onclick="navigate('patients')" class="nav-link ${currentRoute === 'patients' ? 'active' : ''}">Patients</a>
        <a href="#" onclick="navigate('appointments')" class="nav-link ${currentRoute === 'appointments' ? 'active' : ''}">Appointments</a>
        <a href="#" onclick="navigate('prescriptions')" class="nav-link ${currentRoute === 'prescriptions' ? 'active' : ''}">Prescriptions</a>
        <a href="#" onclick="navigate('symptom-checker')" class="nav-link ${currentRoute === 'symptom-checker' ? 'active' : ''}">AI Diagnosis</a>
        <a href="#" onclick="navigate('telemedicine')" class="nav-link ${currentRoute === 'telemedicine' ? 'active' : ''}">Telemedicine</a>
        <button class="btn" onclick="logout()" style="font-size: 0.9em; padding: 0.4em 1em;">Logout</button>
      </div>
    </div>
    <div class="dashboard-content">
      ${getRouteContent()}
    </div>
  `;
}

function getPatientDashboard() {
  return `
    <div class="nav-bar">
      <span class="accent-cyan" style="font-size: 1.5em; font-weight: 700;">🏥 MediTrack EMR - Patient Portal</span>
      <div class="nav-links">
        <a href="#" onclick="navigate('dashboard')" class="nav-link ${!currentRoute || currentRoute === 'dashboard' ? 'active' : ''}">🏠 My Health Hub</a>
        <a href="#" onclick="navigate('health-analytics')" class="nav-link ${currentRoute === 'health-analytics' ? 'active' : ''}">📊 Health Analytics</a>
        <a href="#" onclick="navigate('care-timeline')" class="nav-link ${currentRoute === 'care-timeline' ? 'active' : ''}">📅 Care Timeline</a>
        <a href="#" onclick="navigate('medication-manager')" class="nav-link ${currentRoute === 'medication-manager' ? 'active' : ''}">💊 Medication Manager</a>
        <a href="#" onclick="navigate('wellness-tracker')" class="nav-link ${currentRoute === 'wellness-tracker' ? 'active' : ''}">🎯 Wellness Tracker</a>
        <a href="#" onclick="navigate('symptom-checker')" class="nav-link ${currentRoute === 'symptom-checker' ? 'active' : ''}">🩺 AI Health Assistant</a>
        <a href="#" onclick="navigate('telemedicine')" class="nav-link ${currentRoute === 'telemedicine' ? 'active' : ''}">💻 Video Consultation</a>
        <button class="btn" onclick="logout()" style="font-size: 0.9em; padding: 0.4em 1em;">Logout</button>
      </div>
    </div>
    <div class="dashboard-content">
      ${getRouteContent()}
    </div>
  `;
}

function getRouteContent() {
  const user = getUser();
  const route = currentRoute || 'dashboard';
  
  switch(route) {
    case 'dashboard':
      return getDashboardContent(user.role);
    case 'patients':
      return getPatientsContent();
    case 'appointments':
      return getAppointmentsContent();
    case 'prescriptions':
      return getPrescriptionsContent();
    case 'telemedicine':
      return getTelemedicineContent();
    case 'symptom-checker':
      return getSymptomCheckerContent();
    case 'timeline':
      return getTimelineContent();
    case 'labs':
      return getLabsContent();
    // New Patient-specific routes
    case 'health-analytics':
      return getHealthAnalyticsContent();
    case 'care-timeline':
      return getCareTimelineContent();
    case 'medication-manager':
      return getMedicationManagerContent();
    case 'wellness-tracker':
      return getWellnessTrackerContent();
    default:
      return getDashboardContent(user.role);
  }
}

// Global functions for navigation
window.navigate = navigate;
window.logout = logout;

export function router() {
  const user = getUser();
  if (!user) {
    // Show login form
    document.getElementById('app').innerHTML = `
      <div class='glass-card' style='margin:2em auto;max-width:420px;padding:2em;text-align:center;'>
        <h1 class='accent-cyan'>MediTrack EMR</h1>
        <p style='margin: 1em 0; opacity: 0.8;'>Futuristic Medical Records System</p>
        <form id='loginForm' autocomplete='off' style='margin-top:2em;'>
          <input type='text' id='username' placeholder='Username' required style='width:90%;margin-bottom:1em;'/><br/>
          <input type='password' id='password' placeholder='Password' required style='width:90%;margin-bottom:1em;'/><br/>
          <select id='role' style='width:95%;margin-bottom:1em;'>
            <option value='doctor'>Doctor</option>
            <option value='patient'>Patient</option>
          </select><br/>
          <button class='btn' type='submit' style='width:100%;'>Login</button>
        </form>
        <div style='margin-top: 2em; font-size: 0.9em; opacity: 0.7;'>
          <p><strong>Demo Credentials:</strong></p>
          <p>Doctor: doctor / doc123</p>
          <p>Patient: jose / jose123</p>
          <p>Patient: nicole / nicole123</p>
          <p>Patient: patient1 / patient123</p>
        </div>
      </div>
    `;
    document.getElementById('loginForm').onsubmit = function(e) {
      e.preventDefault();
      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value;
      const role = document.getElementById('role').value;
      const found = users.find(u => u.username === username && u.password === password && u.role === role);
      if (found) {
        setUser(found);
        router();
      } else {
        alert('Invalid credentials or role.');
      }
    };
    return;
  }

  // Role-based dashboard
  let dashboardHTML = '';
  switch(user.role) {
    case 'doctor':
      dashboardHTML = getDoctorDashboard();
      break;
    case 'patient':
      dashboardHTML = getPatientDashboard();
      break;
    default:
      dashboardHTML = getDoctorDashboard();
  }
  
  document.getElementById('app').innerHTML = dashboardHTML;
}
