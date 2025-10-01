/**
 * @fileoverview Dashboard content components for MediTrack EMR
 * @type {module}
 */
// Dashboard content components
import { patients } from '../data/mockData.js';
import { formatDate, createChart, generateRandomVitals, showModal } from './utils.js';

export function getDashboardContent(role) {
  const patientData = JSON.parse(localStorage.getItem('patients')) || patients;
  
  switch(role) {
    case 'doctor':
      return `
        <div class="dashboard-grid">
          <div class="stat-card">
            <h3 class="accent-cyan">Today's Patients</h3>
            <div style="font-size: 2em; font-weight: bold; color: var(--green);">${patientData.length}</div>
            <p>Active cases</p>
          </div>
          <div class="stat-card">
            <h3 class="accent-cyan">Pending Prescriptions</h3>
            <div style="font-size: 2em; font-weight: bold; color: var(--green);">3</div>
            <p>Awaiting review</p>
          </div>
          <div class="stat-card">
            <h3 class="accent-cyan">Telemedicine Sessions</h3>
            <div style="font-size: 2em; font-weight: bold; color: var(--green);">5</div>
            <p>Scheduled today</p>
          </div>
          <div class="stat-card">
            <h3 class="accent-cyan">Emergency Alerts</h3>
            <div style="font-size: 2em; font-weight: bold; color: #ff4444;">1</div>
            <p class="pulse">Critical patient</p>
          </div>
        </div>
        <div style="padding: 2em;">
          <div class="glass-card" style="padding: 2em; margin-bottom: 2em;">
            <h3 class="accent-cyan">Quick Actions</h3>
            <div style="display: flex; gap: 1em; flex-wrap: wrap; margin-top: 1em;">
              <button class="btn" onclick="navigate('patients')">View Patients</button>
              <button class="btn" onclick="navigate('symptom-checker')">AI Symptom Checker</button>
              <button class="btn" onclick="navigate('prescriptions')">Voice Prescriptions</button>
              <button class="btn" onclick="navigate('telemedicine')">Start Telemedicine</button>
            </div>
          </div>
          <div class="glass-card" style="padding: 2em;">
            <h3 class="accent-cyan">Recent Patient Activity</h3>
            <div class="chart-container" id="activity-chart"></div>
          </div>
        </div>
      `;
    case 'patient':
      // Get current patient's data (for demo, use first patient)
      const currentPatient = patientData[0]; // In real app, this would be based on logged-in user
      return `
        <div class="dashboard-grid">
          <div class="stat-card">
            <h3 class="accent-cyan">Next Appointment</h3>
            <div style="font-size: 1.5em; font-weight: bold; color: var(--green);">Oct 5, 2025</div>
            <p>Dr. Smith - 9:00 AM</p>
          </div>
          <div class="stat-card">
            <h3 class="accent-cyan">Current Medications</h3>
            <div style="font-size: 2em; font-weight: bold; color: var(--green);">${currentPatient.medications.length}</div>
            <p>Active prescriptions</p>
          </div>
          <div class="stat-card">
            <h3 class="accent-cyan">Health Score</h3>
            <div style="font-size: 2em; font-weight: bold; color: var(--green);">85%</div>
            <p>Overall wellness</p>
          </div>
          <div class="stat-card">
            <h3 class="accent-cyan">Lab Results</h3>
            <div style="font-size: 2em; font-weight: bold; color: var(--cyan);">2</div>
            <p>Pending review</p>
          </div>
        </div>
        <div style="padding: 2em;">
          <div class="glass-card" style="padding: 2em; margin-bottom: 2em;">
            <h3 class="accent-cyan">Quick Health Check</h3>
            <div style="display: flex; gap: 1em; flex-wrap: wrap; margin-top: 1em;">
              <button class="btn" onclick="navigate('symptom-checker')">Check Symptoms</button>
              <button class="btn" onclick="navigate('my-records')">View Records</button>
              <button class="btn" onclick="navigate('my-appointments')">Book Appointment</button>
              <button class="btn" onclick="navigate('telemedicine')">Video Consultation</button>
            </div>
          </div>
          <div class="glass-card" style="padding: 2em; margin-bottom: 2em;">
            <h3 class="accent-cyan">Your Current Vitals</h3>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1em; margin-top: 1em;">
              <div class="stat-card">
                <h4 class="accent-green">Heart Rate</h4>
                <div style="font-size: 1.5em; font-weight: bold;">${currentPatient.vitals.hr} BPM</div>
              </div>
              <div class="stat-card">
                <h4 class="accent-green">Blood Pressure</h4>
                <div style="font-size: 1.5em; font-weight: bold;">${currentPatient.vitals.bp}</div>
              </div>
              <div class="stat-card">
                <h4 class="accent-green">Temperature</h4>
                <div style="font-size: 1.5em; font-weight: bold;">${currentPatient.vitals.temp}°C</div>
              </div>
              <div class="stat-card">
                <h4 class="accent-green">SpO2</h4>
                <div style="font-size: 1.5em; font-weight: bold;">${currentPatient.vitals.spo2}%</div>
              </div>
            </div>
          </div>
          <div class="glass-card" style="padding: 2em;">
            <h3 class="accent-cyan">Health Reminders</h3>
            <div style="margin-top: 1em;">
              <div class="stat-card" style="margin: 0.5em 0; padding: 1em;">
                <div style="display: flex; justify-content: between; align-items: center;">
                  <span>💊 Take Metformin - 9:00 AM</span>
                  <span class="accent-green">✓</span>
                </div>
              </div>
              <div class="stat-card" style="margin: 0.5em 0; padding: 1em;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span>🩺 Blood pressure check - Due</span>
                  <span class="accent-cyan">Pending</span>
                </div>
              </div>
              <div class="stat-card" style="margin: 0.5em 0; padding: 1em;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span>🏃 Exercise reminder - 30 min walk</span>
                  <span style="color: #ffaa00;">Scheduled</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    default:
      return '<p>Dashboard loading...</p>';
  }
}

export function getPatientsContent() {
  const patientData = JSON.parse(localStorage.getItem('patients')) || patients;
  
  return `
    <div style="padding: 2em;">
      <div class="glass-card" style="padding: 2em; margin-bottom: 2em;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1em;">
          <h2 class="accent-cyan">Patient Records</h2>
          <input type="text" id="patient-search" placeholder="Search patients..." style="width: 300px;" onkeyup="filterPatients()">
        </div>
        <div id="patient-list">
          ${patientData.map(patient => `
            <div class="stat-card" style="margin: 1em 0; cursor: pointer;" onclick="viewPatient('${patient.id}')">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <h4 class="accent-green">${patient.name}</h4>
                  <p>HR: ${patient.vitals.hr} | BP: ${patient.vitals.bp} | Temp: ${patient.vitals.temp}°C</p>
                  <p style="opacity: 0.8;">Allergies: ${patient.allergies.join(', ')}</p>
                </div>
                <div class="accent-cyan">
                  <button class="btn" onclick="event.stopPropagation(); navigate('timeline')">Timeline</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

export function getAppointmentsContent() {
  return `
    <div style="padding: 2em;">
      <div class="glass-card" style="padding: 2em;">
        <h2 class="accent-cyan">🚀 Advanced Appointment Management System</h2>
        <div style="display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 2em; margin-top: 2em;">
          
          <!-- Left Column: Interactive Calendar -->
          <div>
            <div class="glass-card" style="padding: 1.5em; margin-bottom: 1em;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1em;">
                <h3 class="accent-green">📅 Interactive Calendar - October 2025</h3>
                <div style="display: flex; gap: 1em; align-items: center;">
                  <button class="btn" onclick="changeMonth(-1)" style="padding: 0.5em 1em;">← Prev</button>
                  <select id="calendar-view" onchange="changeCalendarView()" style="padding: 0.5em;">
                    <option value="month">Month View</option>
                    <option value="week">Week View</option>
                    <option value="day">Day View</option>
                  </select>
                  <button class="btn" onclick="changeMonth(1)" style="padding: 0.5em 1em;">Next →</button>
                </div>
              </div>
              
              <div id="calendar-container">
                <div id="calendar-grid" style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.3em;">
                  <!-- Calendar header -->
                  ${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => 
                    `<div style="text-align: center; font-weight: bold; color: var(--cyan); padding: 0.5em; background: rgba(74,158,255,0.1); border-radius: 6px;">${day}</div>`
                  ).join('')}
                  
                  <!-- Calendar days with advanced features -->
                  ${Array.from({length: 35}, (_, i) => {
                    const day = i + 1;
                    const currentDay = 15; // Today is the 15th
                    const isToday = day === currentDay;
                    const hasAppointments = [3, 7, 15, 18, 22, 28].includes(day);
                    const appointmentCount = hasAppointments ? Math.floor(Math.random() * 4) + 1 : 0;
                    const isBooked = appointmentCount >= 3;
                    const hasConflicts = [7, 22].includes(day);
                    
                    let bgColor = 'var(--glass-bg)';
                    if (isToday) bgColor = 'rgba(74,158,255,0.2)';
                    else if (isBooked) bgColor = 'rgba(255,68,68,0.1)';
                    else if (hasAppointments) bgColor = 'rgba(82,196,26,0.1)';
                    
                    return `
                      <div class="calendar-day" 
                           style="min-height: 100px; padding: 0.5em; border-radius: 8px; background: ${bgColor}; 
                                  border: 1px solid ${isToday ? 'var(--cyan)' : hasConflicts ? '#ff4444' : 'rgba(74,158,255,0.2)'}; 
                                  cursor: pointer; transition: all 0.3s; position: relative;" 
                           onclick="selectCalendarDay(${day})"
                           onmouseover="showDayPreview(${day}, event)"
                           onmouseout="hideDayPreview()"
                           ondrop="dropAppointment(event, ${day})"
                           ondragover="allowDrop(event)">
                        <div style="font-weight: bold; color: ${isToday ? 'var(--cyan)' : 'var(--text-primary)'};">
                          ${day <= 31 ? day : ''}
                          ${isBooked && day <= 31 ? '<span style="color: #ff4444; font-size: 0.7em; margin-left: 0.3em;">FULL</span>' : ''}
                          ${hasConflicts && day <= 31 ? '<span style="color: #ff4444; font-size: 0.7em;">⚠️</span>' : ''}
                        </div>
                        ${hasAppointments && day <= 31 ? `
                          <div style="margin-top: 0.3em;">
                            ${Array.from({length: appointmentCount}, (_, j) => {
                              const times = ['9:00 AM', '11:30 AM', '2:00 PM', '4:15 PM'];
                              const types = ['Checkup', 'Follow-up', 'Consult', 'Procedure'];
                              const colors = ['#4a9eff', '#52c41a', '#ffaa00', '#ff4444'];
                              return `<div style="font-size: 0.7em; background: ${colors[j % 4]}; color: white; padding: 0.1em 0.3em; margin: 0.1em 0; border-radius: 3px; cursor: pointer;" 
                                           draggable="true" ondragstart="dragAppointment(event, '${times[j]}', '${types[j]}')"
                                           onclick="editAppointment('${times[j]}', '${types[j]}', ${day})">
                                ${times[j] || 'Apt'} - ${types[j] || 'Visit'}
                               </div>`;
                            }).join('')}
                          </div>
                        ` : ''}
                        ${isToday ? '<div style="font-size: 0.6em; color: var(--cyan); margin-top: 0.2em;">TODAY</div>' : ''}
                        ${day <= 31 ? `<div style="font-size: 0.6em; opacity: 0.6; margin-top: 0.2em;">${appointmentCount}/8 slots</div>` : ''}
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
              
              <!-- Calendar Controls -->
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1em; padding: 1em; background: rgba(74,158,255,0.1); border-radius: 8px;">
                <div style="display: flex; gap: 1em;">
                  <button class="btn" onclick="goToToday()" style="font-size: 0.9em;">📍 Today</button>
                  <button class="btn" onclick="findAvailableSlots()" style="font-size: 0.9em;">🔍 Find Slots</button>
                  <button class="btn" onclick="showConflicts()" style="font-size: 0.9em;">⚠️ Conflicts</button>
                </div>
                <div style="display: flex; gap: 1em; font-size: 0.8em;">
                  <div style="display: flex; align-items: center; gap: 0.3em;">
                    <div style="width: 12px; height: 12px; background: rgba(82,196,26,0.3); border-radius: 3px;"></div>
                    <span>Available</span>
                  </div>
                  <div style="display: flex; align-items: center; gap: 0.3em;">
                    <div style="width: 12px; height: 12px; background: rgba(255,170,0,0.3); border-radius: 3px;"></div>
                    <span>Busy</span>
                  </div>
                  <div style="display: flex; align-items: center; gap: 0.3em;">
                    <div style="width: 12px; height: 12px; background: rgba(255,68,68,0.3); border-radius: 3px;"></div>
                    <span>Full</span>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Today's Detailed Schedule -->
            <div class="glass-card" style="padding: 1.5em;">
              <h3 class="accent-cyan">📋 Today's Detailed Schedule</h3>
              <div id="daily-appointments" style="max-height: 300px; overflow-y: auto;">
                <div class="stat-card" style="margin: 0.5em 0; border-left: 3px solid var(--green); position: relative;">
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="flex: 1;">
                      <div style="display: flex; align-items: center; gap: 0.5em;">
                        <div style="width: 8px; height: 8px; background: var(--green); border-radius: 50%;"></div>
                        <strong>Jose Iturralde</strong> 
                        <span style="background: rgba(82,196,26,0.2); color: var(--green); padding: 0.1em 0.4em; border-radius: 8px; font-size: 0.7em;">Checkup</span>
                      </div>
                      <div style="font-size: 0.9em; opacity: 0.8; margin: 0.3em 0; margin-left: 1.3em;">
                        9:00 AM - 9:30 AM • Room 101 • Dr. Smith
                      </div>
                      <div style="font-size: 0.8em; opacity: 0.7; margin-left: 1.3em;">
                        📋 Annual physical, blood work review
                      </div>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 0.3em;">
                      <button class="btn" onclick="startAppointment('jose')" style="padding: 0.3em 0.8em; font-size: 0.8em; background: rgba(82,196,26,0.2); color: var(--green);">▶️ Start</button>
                      <button class="btn" onclick="rescheduleAppointment('jose')" style="padding: 0.3em 0.8em; font-size: 0.8em;">📅 Reschedule</button>
                    </div>
                  </div>
                </div>
                
                <div class="stat-card" style="margin: 0.5em 0; border-left: 3px solid var(--cyan);">
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="flex: 1;">
                      <div style="display: flex; align-items: center; gap: 0.5em;">
                        <div style="width: 8px; height: 8px; background: var(--cyan); border-radius: 50%;"></div>
                        <strong>Nicole Dayaday</strong>
                        <span style="background: rgba(74,158,255,0.2); color: var(--cyan); padding: 0.1em 0.4em; border-radius: 8px; font-size: 0.7em;">Follow-up</span>
                      </div>
                      <div style="font-size: 0.9em; opacity: 0.8; margin: 0.3em 0; margin-left: 1.3em;">
                        11:30 AM - 12:00 PM • Room 102 • Dr. Johnson
                      </div>
                      <div style="font-size: 0.8em; opacity: 0.7; margin-left: 1.3em;">
                        🔄 Post-surgery follow-up, wound check
                      </div>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 0.3em;">
                      <button class="btn" onclick="startAppointment('nicole')" style="padding: 0.3em 0.8em; font-size: 0.8em; background: rgba(74,158,255,0.2); color: var(--cyan);">▶️ Start</button>
                      <button class="btn" onclick="rescheduleAppointment('nicole')" style="padding: 0.3em 0.8em; font-size: 0.8em;">📅 Reschedule</button>
                    </div>
                  </div>
                </div>
                
                <div class="stat-card" style="margin: 0.5em 0; border-left: 3px solid #ffaa00;">
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="flex: 1;">
                      <div style="display: flex; align-items: center; gap: 0.5em;">
                        <div style="width: 8px; height: 8px; background: #ffaa00; border-radius: 50%;"></div>
                        <strong>Maria Santos</strong>
                        <span style="background: rgba(255,170,0,0.2); color: #ffaa00; padding: 0.1em 0.4em; border-radius: 8px; font-size: 0.7em;">Consultation</span>
                      </div>
                      <div style="font-size: 0.9em; opacity: 0.8; margin: 0.3em 0; margin-left: 1.3em;">
                        2:00 PM - 2:45 PM • Room 103 • Dr. Lee
                      </div>
                      <div style="font-size: 0.8em; opacity: 0.7; margin-left: 1.3em;">
                        🧠 Neurology consultation, headache evaluation
                      </div>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 0.3em;">
                      <button class="btn" onclick="startAppointment('maria')" style="padding: 0.3em 0.8em; font-size: 0.8em; background: rgba(255,170,0,0.2); color: #ffaa00;">▶️ Start</button>
                      <button class="btn" onclick="rescheduleAppointment('maria')" style="padding: 0.3em 0.8em; font-size: 0.8em;">📅 Reschedule</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Middle Column: Advanced Booking System -->
          <div>
            <div class="glass-card" style="padding: 1.5em;">
              <h3 class="accent-green">🎯 Smart Appointment Booking</h3>
              <form id="appointment-form">
                <div class="form-group">
                  <label class="form-label">Patient Search</label>
                  <input type="text" id="patient-search" placeholder="🔍 Search patients..." style="width: 100%;" 
                         oninput="searchPatients()" onkeydown="handlePatientSearch(event)">
                  <div id="patient-suggestions" style="max-height: 120px; overflow-y: auto; margin-top: 0.5em;"></div>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Appointment Type</label>
                  <select id="apt-type" style="width: 100%;" onchange="updateAppointmentSettings()">
                    <option value="">Select Type...</option>
                    <option value="checkup">🩺 General Checkup (30 min)</option>
                    <option value="followup">🔄 Follow-up (15 min)</option>
                    <option value="consultation">🧠 Consultation (45 min)</option>
                    <option value="procedure">⚕️ Procedure (60 min)</option>
                    <option value="emergency">🚨 Emergency (Variable)</option>
                    <option value="telemedicine">💻 Telemedicine (30 min)</option>
                  </select>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Preferred Doctor</label>
                  <select id="apt-doctor" style="width: 100%;" onchange="checkDoctorAvailability()">
                    <option value="">Any Available...</option>
                    <option value="dr-smith">👨‍⚕️ Dr. Smith (General)</option>
                    <option value="dr-johnson">👩‍⚕️ Dr. Johnson (Cardiology)</option>
                    <option value="dr-lee">👨‍⚕️ Dr. Lee (Neurology)</option>
                    <option value="dr-garcia">👩‍⚕️ Dr. Garcia (Pediatrics)</option>
                  </select>
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1em;">
                  <div class="form-group">
                    <label class="form-label">Preferred Date</label>
                    <input type="date" id="apt-date" style="width: 100%;" onchange="loadAvailableSlots()" min="${new Date().toISOString().split('T')[0]}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Priority</label>
                    <select id="apt-priority" style="width: 100%;">
                      <option value="routine">📅 Routine</option>
                      <option value="urgent">⚡ Urgent</option>
                      <option value="emergency">🚨 Emergency</option>
                    </select>
                  </div>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Available Time Slots</label>
                  <div id="available-slots" style="max-height: 120px; overflow-y: auto; padding: 0.5em; background: var(--glass-bg); border-radius: 6px;">
                    <em style="opacity: 0.7;">Select date and type to see available slots</em>
                  </div>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Reason for Visit</label>
                  <textarea id="apt-reason" placeholder="Brief description of symptoms or reason..." style="width: 100%; height: 60px;" oninput="updateAppointmentPreview()"></textarea>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Special Requirements</label>
                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5em; font-size: 0.9em;">
                    <label style="display: flex; align-items: center; gap: 0.3em;">
                      <input type="checkbox" id="wheelchair-access"> ♿ Wheelchair Access
                    </label>
                    <label style="display: flex; align-items: center; gap: 0.3em;">
                      <input type="checkbox" id="interpreter"> 🗣️ Interpreter
                    </label>
                    <label style="display: flex; align-items: center; gap: 0.3em;">
                      <input type="checkbox" id="fasting-required"> 🚫 Fasting Required
                    </label>
                    <label style="display: flex; align-items: center; gap: 0.3em;">
                      <input type="checkbox" id="bring-guardian"> 👨‍👩‍👧‍👦 Guardian Required
                    </label>
                  </div>
                </div>
                
                <!-- Smart Suggestions -->
                <div id="booking-suggestions" style="margin: 1em 0;"></div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1em; margin-top: 1em;">
                  <button type="button" class="btn" onclick="scheduleNewAppointment()" style="background: rgba(82,196,26,0.2); color: var(--green);">
                    📅 Book Appointment
                  </button>
                  <button type="button" class="btn" onclick="addToWaitingList()">
                    ⏳ Add to Waitlist
                  </button>
                </div>
              </form>
            </div>
          </div>
          
          <!-- Right Column: Analytics & Management -->
          <div>
            <!-- Advanced Statistics -->
            <div class="glass-card" style="padding: 1.5em; margin-bottom: 1em;">
              <h3 class="accent-green">📊 Advanced Analytics</h3>
              <div style="display: grid; gap: 1em;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5em;">
                  <div style="text-align: center; padding: 0.8em; background: rgba(82,196,26,0.1); border-radius: 6px;">
                    <div style="font-size: 1.2em; font-weight: bold; color: var(--green);">89%</div>
                    <div style="font-size: 0.7em;">Utilization Rate</div>
                  </div>
                  <div style="text-align: center; padding: 0.8em; background: rgba(74,158,255,0.1); border-radius: 6px;">
                    <div style="font-size: 1.2em; font-weight: bold; color: var(--cyan);">12</div>
                    <div style="font-size: 0.7em;">Today's Total</div>
                  </div>
                  <div style="text-align: center; padding: 0.8em; background: rgba(255,170,0,0.1); border-radius: 6px;">
                    <div style="font-size: 1.2em; font-weight: bold; color: #ffaa00;">3</div>
                    <div style="font-size: 0.7em;">Waiting List</div>
                  </div>
                  <div style="text-align: center; padding: 0.8em; background: rgba(255,68,68,0.1); border-radius: 6px;">
                    <div style="font-size: 1.2em; font-weight: bold; color: #ff4444;">2</div>
                    <div style="font-size: 0.7em;">No-Shows</div>
                  </div>
                </div>
                
                <!-- Real-time Chart Placeholder -->
                <div style="background: var(--glass-bg); padding: 1em; border-radius: 6px; text-align: center;">
                  <div style="font-size: 0.9em; margin-bottom: 0.5em; font-weight: bold;">📈 Today's Booking Trend</div>
                  <div style="height: 60px; background: linear-gradient(45deg, rgba(82,196,26,0.3) 0%, rgba(74,158,255,0.3) 100%); border-radius: 4px; display: flex; align-items: center; justify-content: center;">
                    <span style="font-size: 0.8em; opacity: 0.8;">📊 Interactive chart</span>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Resource Management -->
            <div class="glass-card" style="padding: 1.5em; margin-bottom: 1em;">
              <h3 class="accent-cyan">🏥 Resource Status</h3>
              <div style="display: grid; gap: 0.8em;">
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5em; background: rgba(82,196,26,0.1); border-radius: 4px;">
                  <span style="font-size: 0.9em;">🏠 Room 101</span>
                  <span style="color: var(--green); font-size: 0.8em; font-weight: bold;">✅ Available</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5em; background: rgba(255,170,0,0.1); border-radius: 4px;">
                  <span style="font-size: 0.9em;">🏠 Room 102</span>
                  <span style="color: #ffaa00; font-size: 0.8em; font-weight: bold;">⏰ In Use</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5em; background: rgba(74,158,255,0.1); border-radius: 4px;">
                  <span style="font-size: 0.9em;">🏠 Room 103</span>
                  <span style="color: var(--cyan); font-size: 0.8em; font-weight: bold;">🔄 Cleaning</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5em; background: rgba(82,196,26,0.1); border-radius: 4px;">
                  <span style="font-size: 0.9em;">📱 Telehealth</span>
                  <span style="color: var(--green); font-size: 0.8em; font-weight: bold;">✅ 5 Available</span>
                </div>
              </div>
            </div>
            
            <!-- Recent Appointments Output -->
            <div class="glass-card" style="padding: 1.5em;">
              <h3 class="accent-cyan">📋 Recent Bookings</h3>
              <div id="appointments-output">
                <div style="text-align: center; padding: 1.5em; opacity: 0.7;">
                  <div style="font-size: 1.1em; margin-bottom: 0.5em;">📅 No recent appointments</div>
                  <p style="font-size: 0.9em;">New appointments will appear here after scheduling</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Global functions for patient interactions
window.viewPatient = function(patientId) {
  const patientData = JSON.parse(localStorage.getItem('patients')) || patients;
  const patient = patientData.find(p => p.id === patientId);
  if (patient) {
    const content = `
      <div style="max-width: 600px;">
        <h2 class="accent-green">${patient.name}</h2>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1em; margin: 1em 0;">
          <div>
            <h4 class="accent-cyan">Vitals</h4>
            <p>Heart Rate: ${patient.vitals.hr} bpm</p>
            <p>Blood Pressure: ${patient.vitals.bp}</p>
            <p>Temperature: ${patient.vitals.temp}°C</p>
            <p>SpO2: ${patient.vitals.spo2}%</p>
          </div>
          <div>
            <h4 class="accent-cyan">Medications</h4>
            ${patient.medications.map(med => `<p>• ${med}</p>`).join('')}
            <h4 class="accent-cyan">Allergies</h4>
            ${patient.allergies.map(allergy => `<p>• ${allergy}</p>`).join('')}
          </div>
        </div>
        <div style="margin-top: 1em;">
          <button class="btn" onclick="navigate('symptom-checker')">AI Diagnosis</button>
          <button class="btn" onclick="navigate('timeline')" style="margin-left: 1em;">View Timeline</button>
          <button class="btn" onclick="navigate('labs')" style="margin-left: 1em;">Lab Results</button>
        </div>
      </div>
    `;
    showModal(content, `Patient Details`);
  }
};

window.filterPatients = function() {
  // Patient filtering implementation will be added
  console.log('Filtering patients...');
};

window.scheduleAppointment = function(day) {
  console.log('Scheduling appointment for day:', day);
};

window.scheduleNewAppointment = function() {
  const patient = document.getElementById('apt-patient').value;
  const date = document.getElementById('apt-date').value;
  const time = document.getElementById('apt-time').value;
  const type = document.getElementById('apt-type').value;
  const notes = document.getElementById('apt-notes').value;
  
  if (!patient || !date || !time || !type) {
    showNotification('Please fill all required fields', 'error');
    return;
  }
  
  // Get patient information
  const patientNames = {
    'jose': 'Jose Iturralde',
    'nicole': 'Nicole Dayaday',
    'maria': 'Maria Santos',
    'john': 'John Davis'
  };
  
  const typeNames = {
    'checkup': 'General Checkup',
    'followup': 'Follow-up',
    'consultation': 'Consultation',
    'emergency': 'Emergency',
    'procedure': 'Procedure'
  };
  
  // Create appointment record
  const appointment = {
    id: Date.now(),
    patientId: patient,
    patientName: patientNames[patient],
    date: date,
    time: time,
    type: type,
    typeName: typeNames[type],
    notes: notes,
    scheduledBy: 'Dr. Current User',
    scheduledAt: new Date().toLocaleString(),
    status: 'Scheduled'
  };
  
  // Store in localStorage
  let storedAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  storedAppointments.unshift(appointment);
  localStorage.setItem('appointments', JSON.stringify(storedAppointments));
  
  // Display the saved appointments
  displayRecentAppointments();
  
  // Clear form
  document.getElementById('apt-patient').value = '';
  document.getElementById('apt-date').value = '';
  document.getElementById('apt-time').value = '';
  document.getElementById('apt-type').value = '';
  document.getElementById('apt-notes').value = '';
  document.getElementById('appointment-preview').innerHTML = '<em style="opacity: 0.7;">Fill form to see appointment preview...</em>';
  
  // Success notification
  showNotification(`✅ Appointment scheduled for ${patientNames[patient]}!`, 'success');
  
  // Show success modal
  const formattedDate = new Date(date).toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  const formattedTime = new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
  
  showModal(`
    <div style="text-align: center;">
      <h3 class="accent-green">✅ Appointment Scheduled Successfully!</h3>
      <div style="background: rgba(82,196,26,0.1); padding: 1.5em; border-radius: 8px; margin: 1em 0; text-align: left;">
        <h4 style="color: var(--cyan); margin: 0 0 1em 0;">Appointment Details:</h4>
        <div style="display: grid; gap: 0.5em;">
          <div><strong>Patient:</strong> ${patientNames[patient]}</div>
          <div><strong>Date:</strong> ${formattedDate}</div>
          <div><strong>Time:</strong> ${formattedTime}</div>
          <div><strong>Type:</strong> ${typeNames[type]}</div>
          <div><strong>Scheduled by:</strong> ${appointment.scheduledBy}</div>
          <div><strong>Scheduled at:</strong> ${appointment.scheduledAt}</div>
        </div>
        ${notes ? `
          <div style="margin-top: 1em; padding: 1em; background: rgba(74,158,255,0.1); border-radius: 6px;">
            <strong>Notes:</strong><br>
            <em>"${notes}"</em>
          </div>
        ` : ''}
      </div>
      <div style="margin-top: 1em;">
        <button class="btn" onclick="closeModal(); navigate('appointments');">View All Appointments</button>
      </div>
    </div>
  `, 'Appointment Scheduled');
};

/**
 * Displays recent appointments in the appointments output section
 */
function displayRecentAppointments() {
  const storedAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  const outputContainer = document.getElementById('appointments-output');
  
  if (!outputContainer) return;
  
  if (storedAppointments.length === 0) {
    outputContainer.innerHTML = `
      <div style="text-align: center; padding: 1.5em; opacity: 0.7;">
        <div style="font-size: 1.1em; margin-bottom: 0.5em;">📅 No recent appointments</div>
        <p style="font-size: 0.9em;">New appointments will appear here after scheduling</p>
      </div>
    `;
    return;
  }
  
  // Show recent appointments (latest 3)
  const recentAppointments = storedAppointments.slice(0, 3);
  
  outputContainer.innerHTML = `
    <div class="recent-appointments">
      ${recentAppointments.map(appointment => {
        const formattedDate = new Date(appointment.date).toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric',
          year: 'numeric'
        });
        const formattedTime = new Date(`2000-01-01T${appointment.time}`).toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        });
        
        return `
          <div class="appointment-card" style="
            background: rgba(82,196,26,0.1);
            border: 1px solid rgba(82,196,26,0.3);
            border-radius: 8px;
            padding: 1em;
            margin-bottom: 1em;
            position: relative;
          ">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.8em;">
              <div>
                <h4 style="margin: 0; color: var(--green);">${appointment.patientName}</h4>
                <div style="font-size: 0.8em; opacity: 0.8;">${appointment.scheduledAt}</div>
              </div>
              <div style="
                background: rgba(82,196,26,0.2);
                color: var(--green);
                padding: 0.2em 0.6em;
                border-radius: 12px;
                font-size: 0.7em;
                font-weight: bold;
              ">${appointment.status}</div>
            </div>
            
            <div style="display: grid; gap: 0.4em; margin-bottom: 0.8em;">
              <div><strong>📅 Date:</strong> ${formattedDate}</div>
              <div><strong>⏰ Time:</strong> ${formattedTime}</div>
              <div><strong>🏥 Type:</strong> ${appointment.typeName}</div>
              <div><strong>👨‍⚕️ Scheduled by:</strong> ${appointment.scheduledBy}</div>
            </div>
            
            ${appointment.notes ? `
              <div style="
                background: rgba(0,0,0,0.2);
                padding: 0.8em;
                border-radius: 6px;
                margin-top: 0.8em;
                border-left: 3px solid var(--green);
              ">
                <strong style="color: var(--green);">Notes:</strong><br>
                <span style="font-style: italic; font-size: 0.9em;">"${appointment.notes}"</span>
              </div>
            ` : ''}
            
            <div style="margin-top: 0.8em; display: flex; gap: 0.5em;">
              <button class="btn" onclick="startAppointment('${appointment.patientId}')" style="
                background: rgba(74,158,255,0.2);
                border: 1px solid var(--cyan);
                color: var(--cyan);
                padding: 0.3em 0.8em;
                border-radius: 4px;
                font-size: 0.8em;
                cursor: pointer;
              ">Start</button>
              <button class="btn" onclick="rescheduleAppointment('${appointment.patientId}')" style="
                background: rgba(255,170,0,0.2);
                border: 1px solid #ffaa00;
                color: #ffaa00;
                padding: 0.3em 0.8em;
                border-radius: 4px;
                font-size: 0.8em;
                cursor: pointer;
              ">Reschedule</button>
            </div>
          </div>
        `;
      }).join('')}
      
      ${storedAppointments.length > 3 ? `
        <div style="text-align: center; margin-top: 1em;">
          <button class="btn" onclick="viewAllAppointments()" style="
            background: rgba(82,196,26,0.2);
            border: 1px solid var(--green);
            color: var(--green);
            padding: 0.5em 1em;
            border-radius: 6px;
            cursor: pointer;
          ">
            View All ${storedAppointments.length} Appointments →
          </button>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * View all appointments function
 */
window.viewAllAppointments = function() {
  const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  showModal(`
    <div>
      <h3>All Appointments</h3>
      <div id="all-appointments-list" style="max-height: 400px; overflow-y: auto;">
        ${appointments.map(appointment => {
          const formattedDate = new Date(appointment.date).toLocaleDateString('en-US');
          const formattedTime = new Date(`2000-01-01T${appointment.time}`).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
          });
          
          return `
            <div style="background: rgba(82,196,26,0.1); padding: 1em; margin-bottom: 1em; border-radius: 6px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 0.5em;">
                <strong>${appointment.patientName}</strong>
                <span style="font-size: 0.8em; opacity: 0.8;">${appointment.scheduledAt}</span>
              </div>
              <div><strong>Date:</strong> ${formattedDate}</div>
              <div><strong>Time:</strong> ${formattedTime}</div>
              <div><strong>Type:</strong> ${appointment.typeName}</div>
              ${appointment.notes ? `<div><strong>Notes:</strong> ${appointment.notes}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `, 'All Appointments');
};

// Patient-specific content functions
export function getMyRecordsContent() {
  const patientData = JSON.parse(localStorage.getItem('patients')) || patients;
  const currentPatient = patientData[0]; // In real app, this would be based on logged-in user
  
  return `
    <div style="padding: 2em;">
      <div class="glass-card" style="padding: 2em;">
        <h2 class="accent-cyan">🏥 My Comprehensive Medical Portal</h2>
        
        <!-- Patient Dashboard Header -->
        <div style="display: grid; grid-template-columns: 1fr 2fr 1fr; gap: 2em; margin: 2em 0;">
          <div class="glass-card" style="padding: 1.5em; text-align: center;">
            <div style="width: 80px; height: 80px; background: linear-gradient(45deg, var(--cyan), var(--green)); border-radius: 50%; margin: 0 auto 1em; display: flex; align-items: center; justify-content: center; font-size: 2em; color: white;">
              ${currentPatient.name.charAt(0)}
            </div>
            <h3 style="margin: 0; color: var(--cyan);">${currentPatient.name}</h3>
            <p style="opacity: 0.8; margin: 0.3em 0;">Patient ID: ${currentPatient.id}</p>
            <div style="background: rgba(82,196,26,0.2); color: var(--green); padding: 0.3em 0.8em; border-radius: 12px; font-size: 0.8em; margin-top: 0.5em;">
              ✅ Verified Account
            </div>
          </div>
          
          <div class="glass-card" style="padding: 1.5em;">
            <h3 class="accent-green">🔬 Health Overview Dashboard</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1em; margin-top: 1em;">
              <div style="text-align: center; padding: 1em; background: rgba(82,196,26,0.1); border-radius: 8px;">
                <div style="font-size: 1.8em; color: var(--green); margin-bottom: 0.3em;">98</div>
                <div style="font-size: 0.8em;">Health Score</div>
                <div style="font-size: 0.7em; opacity: 0.7;">Excellent</div>
              </div>
              <div style="text-align: center; padding: 1em; background: rgba(74,158,255,0.1); border-radius: 8px;">
                <div style="font-size: 1.8em; color: var(--cyan); margin-bottom: 0.3em;">3</div>
                <div style="font-size: 0.8em;">Active Prescriptions</div>
                <div style="font-size: 0.7em; opacity: 0.7;">All current</div>
              </div>
              <div style="text-align: center; padding: 1em; background: rgba(255,170,0,0.1); border-radius: 8px;">
                <div style="font-size: 1.8em; color: #ffaa00; margin-bottom: 0.3em;">2</div>
                <div style="font-size: 0.8em;">Upcoming Visits</div>
                <div style="font-size: 0.7em; opacity: 0.7;">This month</div>
              </div>
            </div>
            
            <!-- Health Trend Chart -->
            <div style="margin-top: 1em; padding: 1em; background: var(--glass-bg); border-radius: 8px;">
              <h4 style="margin: 0 0 0.5em 0; color: var(--cyan);">📈 Health Trend (Last 6 Months)</h4>
              <div style="height: 60px; background: linear-gradient(90deg, rgba(82,196,26,0.3) 0%, rgba(74,158,255,0.3) 50%, rgba(82,196,26,0.3) 100%); border-radius: 6px; display: flex; align-items: center; justify-content: center;">
                <span style="font-size: 0.9em; opacity: 0.8;">📊 Interactive Health Trends</span>
              </div>
            </div>
          </div>
          
          <div class="glass-card" style="padding: 1.5em;">
            <h3 class="accent-cyan">⚡ Quick Actions</h3>
            <div style="display: grid; gap: 0.8em;">
              <button class="btn" onclick="requestAppointment()" style="background: rgba(82,196,26,0.2); color: var(--green); padding: 0.8em; border-radius: 8px;">
                📅 Book Appointment
              </button>
              <button class="btn" onclick="navigate('telemedicine')" style="background: rgba(74,158,255,0.2); color: var(--cyan); padding: 0.8em; border-radius: 8px;">
                💻 Start Video Call
              </button>
              <button class="btn" onclick="requestPrescriptionRefill()" style="background: rgba(255,170,0,0.2); color: #ffaa00; padding: 0.8em; border-radius: 8px;">
                💊 Refill Prescription
              </button>
              <button class="btn" onclick="navigate('symptom-checker')" style="background: rgba(255,68,68,0.2); color: #ff4444; padding: 0.8em; border-radius: 8px;">
                🩺 Symptom Checker
              </button>
            </div>
          </div>
        </div>
        
        <!-- Detailed Medical Information -->
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 2em; margin-top: 2em;">
          
          <!-- Personal Health Profile -->
          <div class="glass-card" style="padding: 1.5em;">
            <h3 class="accent-green">👤 Personal Health Profile</h3>
            <div style="display: grid; gap: 1em; margin-top: 1em;">
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5em; font-size: 0.9em;">
                <div><strong>Age:</strong> ${Math.floor(Math.random() * 40) + 25} years</div>
                <div><strong>Gender:</strong> ${Math.random() > 0.5 ? 'Male' : 'Female'}</div>
                <div><strong>Height:</strong> ${Math.floor(Math.random() * 30) + 160} cm</div>
                <div><strong>Weight:</strong> ${Math.floor(Math.random() * 40) + 60} kg</div>
                <div><strong>BMI:</strong> ${(22 + Math.random() * 6).toFixed(1)}</div>
                <div><strong>Blood Type:</strong> ${['O+', 'A+', 'B+', 'AB+'][Math.floor(Math.random() * 4)]}</div>
              </div>
              
              <div style="margin-top: 1em;">
                <h4 style="color: var(--cyan); margin-bottom: 0.5em;">🚨 Medical Alerts</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 0.3em;">
                  ${currentPatient.allergies.map(allergy => `
                    <span style="background: #ff4444; color: white; padding: 0.2em 0.6em; border-radius: 12px; font-size: 0.8em;">
                      ⚠️ ${allergy}
                    </span>
                  `).join('')}
                </div>
              </div>
              
              <div style="margin-top: 1em;">
                <h4 style="color: var(--green); margin-bottom: 0.5em;">💊 Current Medications</h4>
                ${currentPatient.medications.map(med => `
                  <div style="background: rgba(82,196,26,0.1); padding: 0.8em; border-radius: 6px; margin: 0.5em 0; border-left: 3px solid var(--green);">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                      <div>
                        <strong>${med}</strong>
                        <div style="font-size: 0.8em; opacity: 0.8;">Take as prescribed</div>
                      </div>
                      <button onclick="setMedicationReminder('${med}')" style="background: none; border: 1px solid var(--green); color: var(--green); padding: 0.3em 0.6em; border-radius: 4px; cursor: pointer;">
                        ⏰ Remind
                      </button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
          
          <!-- Recent Lab Results & Vitals -->
          <div class="glass-card" style="padding: 1.5em;">
            <h3 class="accent-cyan">🔬 Lab Results & Vitals</h3>
            
            <!-- Latest Vitals -->
            <div style="margin: 1em 0;">
              <h4 style="color: var(--cyan); margin-bottom: 0.8em;">📊 Latest Vitals</h4>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.8em;">
                <div style="background: rgba(82,196,26,0.1); padding: 1em; border-radius: 6px; text-align: center;">
                  <div style="font-size: 1.5em; color: var(--green); margin-bottom: 0.3em;">${currentPatient.vitals.hr}</div>
                  <div style="font-size: 0.8em;">💓 Heart Rate</div>
                  <div style="font-size: 0.7em; opacity: 0.7;">BPM</div>
                </div>
                <div style="background: rgba(74,158,255,0.1); padding: 1em; border-radius: 6px; text-align: center;">
                  <div style="font-size: 1.2em; color: var(--cyan); margin-bottom: 0.3em;">${currentPatient.vitals.bp}</div>
                  <div style="font-size: 0.8em;">🩸 Blood Pressure</div>
                  <div style="font-size: 0.7em; opacity: 0.7;">mmHg</div>
                </div>
                <div style="background: rgba(255,170,0,0.1); padding: 1em; border-radius: 6px; text-align: center;">
                  <div style="font-size: 1.5em; color: #ffaa00; margin-bottom: 0.3em;">${currentPatient.vitals.temp}°</div>
                  <div style="font-size: 0.8em;">🌡️ Temperature</div>
                  <div style="font-size: 0.7em; opacity: 0.7;">Celsius</div>
                </div>
                <div style="background: rgba(74,158,255,0.1); padding: 1em; border-radius: 6px; text-align: center;">
                  <div style="font-size: 1.5em; color: var(--cyan); margin-bottom: 0.3em;">${currentPatient.vitals.spo2}%</div>
                  <div style="font-size: 0.8em;">🫁 SpO2</div>
                  <div style="font-size: 0.7em; opacity: 0.7;">Oxygen Sat</div>
                </div>
              </div>
            </div>
            
            <!-- Lab Results -->
            <div style="margin: 1.5em 0;">
              <h4 style="color: var(--green); margin-bottom: 0.8em;">🧪 Recent Lab Results</h4>
              ${currentPatient.labResults.map(lab => `
                <div style="background: rgba(74,158,255,0.1); padding: 0.8em; border-radius: 6px; margin: 0.5em 0; border-left: 3px solid var(--cyan);">
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                      <strong>${lab.name}</strong>
                      <div style="font-size: 1.1em; color: var(--cyan); margin: 0.2em 0;">${lab.value}</div>
                      <div style="font-size: 0.8em; opacity: 0.7;">${lab.timestamp}</div>
                    </div>
                    <div style="text-align: center;">
                      <div style="background: rgba(82,196,26,0.2); color: var(--green); padding: 0.2em 0.6em; border-radius: 8px; font-size: 0.7em;">
                        ✅ Normal
                      </div>
                    </div>
                  </div>
                </div>
              `).join('')}
              
              <button onclick="viewDetailedLabResults()" style="background: rgba(74,158,255,0.2); color: var(--cyan); border: 1px solid var(--cyan); padding: 0.8em 1.5em; border-radius: 6px; cursor: pointer; width: 100%; margin-top: 0.5em;">
                📊 View Detailed Lab Analysis
              </button>
            </div>
          </div>
          
          <!-- Medical History & Timeline -->
          <div class="glass-card" style="padding: 1.5em;">
            <h3 class="accent-green">📋 Medical History & Timeline</h3>
            
            <!-- Recent Medical Events -->
            <div style="margin: 1em 0;">
              <h4 style="color: var(--green); margin-bottom: 0.8em;">📅 Recent Medical Events</h4>
              <div style="max-height: 300px; overflow-y: auto;">
                ${currentPatient.history.map((event, index) => `
                  <div style="background: rgba(82,196,26,0.1); padding: 0.8em; border-radius: 6px; margin: 0.5em 0; border-left: 3px solid var(--green); position: relative;">
                    <div style="display: flex; justify-content: space-between; align-items: start;">
                      <div style="flex: 1;">
                        <strong>${event.event}</strong>
                        <div style="font-size: 0.8em; opacity: 0.8; margin: 0.3em 0;">${event.date}</div>
                        ${event.description ? `<div style="font-size: 0.9em; margin-top: 0.5em;">${event.description}</div>` : ''}
                      </div>
                      <div style="background: rgba(74,158,255,0.2); color: var(--cyan); padding: 0.2em 0.5em; border-radius: 8px; font-size: 0.7em;">
                        ${index === 0 ? 'Recent' : 'Historical'}
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
            
            <!-- Health Insights -->
            <div style="margin: 1.5em 0;">
              <h4 style="color: var(--cyan); margin-bottom: 0.8em;">🧠 AI Health Insights</h4>
              <div style="background: rgba(74,158,255,0.1); padding: 1em; border-radius: 8px; border-left: 3px solid var(--cyan);">
                <div style="display: flex; align-items: center; gap: 0.5em; margin-bottom: 0.5em;">
                  <span style="background: var(--cyan); color: white; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 0.8em;">AI</span>
                  <strong>Health Recommendation</strong>
                </div>
                <p style="margin: 0; font-size: 0.9em;">Based on your recent vitals and lab results, your cardiovascular health is excellent. Consider maintaining current exercise routine and continue monitoring blood pressure monthly.</p>
                <div style="margin-top: 0.8em; display: flex; gap: 0.5em;">
                  <button onclick="getDetailedAnalysis()" style="background: rgba(74,158,255,0.2); color: var(--cyan); border: 1px solid var(--cyan); padding: 0.3em 0.8em; border-radius: 4px; cursor: pointer; font-size: 0.8em;">
                    📊 Detailed Analysis
                  </button>
                  <button onclick="exportHealthReport()" style="background: rgba(82,196,26,0.2); color: var(--green); border: 1px solid var(--green); padding: 0.3em 0.8em; border-radius: 4px; cursor: pointer; font-size: 0.8em;">
                    📄 Export Report
                  </button>
                </div>
              </div>
            </div>
            
            <!-- Quick Navigation -->
            <div style="margin-top: 1.5em;">
              <h4 style="color: var(--cyan); margin-bottom: 0.8em;">🗂️ Medical Records</h4>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5em;">
                <button onclick="navigate('timeline')" style="background: rgba(82,196,26,0.2); color: var(--green); border: 1px solid var(--green); padding: 0.6em; border-radius: 6px; cursor: pointer;">
                  🕒 3D Timeline
                </button>
                <button onclick="navigate('labs')" style="background: rgba(74,158,255,0.2); color: var(--cyan); border: 1px solid var(--cyan); padding: 0.6em; border-radius: 6px; cursor: pointer;">
                  🧪 Lab Details
                </button>
                <button onclick="downloadMedicalHistory()" style="background: rgba(255,170,0,0.2); color: #ffaa00; border: 1px solid #ffaa00; padding: 0.6em; border-radius: 6px; cursor: pointer;">
                  📥 Download History
                </button>
                <button onclick="shareMedicalData()" style="background: rgba(255,68,68,0.2); color: #ff4444; border: 1px solid #ff4444; padding: 0.6em; border-radius: 6px; cursor: pointer;">
                  🔗 Share Data
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function getMyAppointmentsContent() {
  const patientData = JSON.parse(localStorage.getItem('patients')) || patients;
  const currentPatient = patientData[0];
  
  return `
    <div style="padding: 2em;">
      <div class="glass-card" style="padding: 2em;">
        <h2 class="accent-cyan">📅 My Advanced Appointment Portal</h2>
        
        <!-- Appointment Dashboard Header -->
        <div style="display: grid; grid-template-columns: 1fr 2fr 1fr; gap: 2em; margin: 2em 0;">
          
          <!-- Patient Quick Info -->
          <div class="glass-card" style="padding: 1.5em;">
            <h3 class="accent-green">👤 Patient Overview</h3>
            <div style="text-align: center; margin: 1em 0;">
              <div style="width: 60px; height: 60px; background: linear-gradient(45deg, var(--cyan), var(--green)); border-radius: 50%; margin: 0 auto 0.5em; display: flex; align-items: center; justify-content: center; font-size: 1.5em; color: white;">
                ${currentPatient.name.charAt(0)}
              </div>
              <div style="font-weight: bold; color: var(--cyan);">${currentPatient.name}</div>
              <div style="font-size: 0.8em; opacity: 0.8;">ID: ${currentPatient.id}</div>
            </div>
            
            <div style="background: rgba(74,158,255,0.1); padding: 1em; border-radius: 8px; margin: 1em 0;">
              <h4 style="margin: 0 0 0.5em 0; color: var(--cyan);">📊 Appointment Stats</h4>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5em; font-size: 0.9em;">
                <div><strong>Total Visits:</strong> 24</div>
                <div><strong>This Year:</strong> 8</div>
                <div><strong>Cancelled:</strong> 1</div>
                <div><strong>No-Shows:</strong> 0</div>
              </div>
            </div>
            
            <!-- Health Alerts -->
            <div style="background: rgba(82,196,26,0.1); padding: 1em; border-radius: 8px;">
              <h4 style="margin: 0 0 0.5em 0; color: var(--green);">✅ Health Status</h4>
              <div style="font-size: 0.9em;">
                <div style="margin: 0.3em 0;">📍 No urgent issues</div>
                <div style="margin: 0.3em 0;">💊 Medications up to date</div>
                <div style="margin: 0.3em 0;">🔬 Labs current</div>
              </div>
            </div>
          </div>
          
          <!-- Upcoming Appointments Calendar -->
          <div class="glass-card" style="padding: 1.5em;">
            <h3 class="accent-cyan">📅 Upcoming Appointments</h3>
            <div style="display: grid; gap: 1em; margin-top: 1em;">
              ${currentPatient.appointments.map((apt, index) => `
                <div style="background: rgba(${index === 0 ? '82,196,26' : index === 1 ? '74,158,255' : '255,170,0'},0.1); padding: 1.2em; border-radius: 10px; border-left: 4px solid ${index === 0 ? 'var(--green)' : index === 1 ? 'var(--cyan)' : '#ffaa00'};">
                  <div style="display: flex; justify-content: space-between; align-items: start;">
                    <div style="flex: 1;">
                      <div style="display: flex; align-items: center; gap: 0.5em; margin-bottom: 0.5em;">
                        <div style="width: 8px; height: 8px; background: ${index === 0 ? 'var(--green)' : index === 1 ? 'var(--cyan)' : '#ffaa00'}; border-radius: 50%;"></div>
                        <strong style="color: ${index === 0 ? 'var(--green)' : index === 1 ? 'var(--cyan)' : '#ffaa00'};">${apt.doctor}</strong>
                        <span style="background: rgba(${index === 0 ? '82,196,26' : index === 1 ? '74,158,255' : '255,170,0'},0.2); padding: 0.1em 0.5em; border-radius: 8px; font-size: 0.7em;">
                          ${index === 0 ? 'Today' : index === 1 ? 'Tomorrow' : 'Upcoming'}
                        </span>
                      </div>
                      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1em; margin: 0.8em 0;">
                        <div>
                          <div style="font-size: 0.8em; opacity: 0.8;">Date</div>
                          <div style="font-weight: bold;">${apt.date}</div>
                        </div>
                        <div>
                          <div style="font-size: 0.8em; opacity: 0.8;">Time</div>
                          <div style="font-weight: bold;">${apt.time}</div>
                        </div>
                        <div>
                          <div style="font-size: 0.8em; opacity: 0.8;">Type</div>
                          <div style="font-weight: bold;">${apt.type || 'Checkup'}</div>
                        </div>
                      </div>
                      <div style="background: rgba(0,0,0,0.1); padding: 0.8em; border-radius: 6px; margin-top: 0.8em;">
                        <div style="font-size: 0.8em; opacity: 0.8; margin-bottom: 0.3em;">📍 Location & Details</div>
                        <div style="font-size: 0.9em;">
                          🏥 MediTrack Center, Room ${101 + index}<br>
                          📋 ${apt.reason || 'General consultation and health assessment'}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <!-- Appointment Actions -->
                  <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0.5em; margin-top: 1em;">
                    <button onclick="joinVideoCall('${apt.doctor}')" style="background: rgba(82,196,26,0.2); color: var(--green); border: 1px solid var(--green); padding: 0.6em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      💻 Join Video
                    </button>
                    <button onclick="rescheduleAppointment('${apt.id}')" style="background: rgba(74,158,255,0.2); color: var(--cyan); border: 1px solid var(--cyan); padding: 0.6em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      📅 Reschedule
                    </button>
                    <button onclick="cancelAppointment('${apt.id}')" style="background: rgba(255,68,68,0.2); color: #ff4444; border: 1px solid #ff4444; padding: 0.6em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      ❌ Cancel
                    </button>
                  </div>
                  
                  <!-- Pre-appointment Checklist -->
                  ${index === 0 ? `
                    <div style="background: rgba(255,170,0,0.1); padding: 0.8em; border-radius: 6px; margin-top: 0.8em; border-left: 3px solid #ffaa00;">
                      <h5 style="margin: 0 0 0.5em 0; color: #ffaa00;">📋 Pre-Appointment Checklist</h5>
                      <div style="font-size: 0.8em;">
                        <label style="display: flex; align-items: center; gap: 0.3em; margin: 0.3em 0;">
                          <input type="checkbox" checked> Confirm contact information
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.3em; margin: 0.3em 0;">
                          <input type="checkbox"> Complete pre-visit questionnaire
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.3em; margin: 0.3em 0;">
                          <input type="checkbox"> Prepare list of current medications
                        </label>
                      </div>
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </div>
          
          <!-- Quick Booking Panel -->
          <div class="glass-card" style="padding: 1.5em;">
            <h3 class="accent-green">⚡ Quick Booking</h3>
            <div style="display: grid; gap: 1em; margin-top: 1em;">
              
              <!-- Emergency Booking -->
              <div style="background: rgba(255,68,68,0.1); padding: 1em; border-radius: 8px; border: 1px solid #ff4444;">
                <h4 style="margin: 0 0 0.5em 0; color: #ff4444;">🚨 Emergency</h4>
                <p style="margin: 0 0 0.8em 0; font-size: 0.9em;">Need immediate medical attention?</p>
                <button onclick="bookEmergencyAppointment()" style="background: #ff4444; color: white; border: none; padding: 0.8em; border-radius: 6px; cursor: pointer; width: 100%; font-weight: bold;">
                  🚨 Emergency Booking
                </button>
              </div>
              
              <!-- Same Day Booking -->
              <div style="background: rgba(255,170,0,0.1); padding: 1em; border-radius: 8px; border: 1px solid #ffaa00;">
                <h4 style="margin: 0 0 0.5em 0; color: #ffaa00;">⚡ Same Day</h4>
                <p style="margin: 0 0 0.8em 0; font-size: 0.9em;">Available slots today</p>
                <div style="display: grid; gap: 0.3em; margin-bottom: 0.8em;">
                  <div style="background: rgba(82,196,26,0.2); padding: 0.4em; border-radius: 4px; font-size: 0.8em; text-align: center;">
                    ✅ 2:30 PM - Dr. Smith
                  </div>
                  <div style="background: rgba(82,196,26,0.2); padding: 0.4em; border-radius: 4px; font-size: 0.8em; text-align: center;">
                    ✅ 4:15 PM - Dr. Lee
                  </div>
                </div>
                <button onclick="bookSameDayAppointment()" style="background: #ffaa00; color: white; border: none; padding: 0.8em; border-radius: 6px; cursor: pointer; width: 100%; font-weight: bold;">
                  ⚡ Book Same Day
                </button>
              </div>
              
              <!-- Regular Booking -->
              <div style="background: rgba(74,158,255,0.1); padding: 1em; border-radius: 8px; border: 1px solid var(--cyan);">
                <h4 style="margin: 0 0 0.5em 0; color: var(--cyan);">📅 Regular</h4>
                <p style="margin: 0 0 0.8em 0; font-size: 0.9em;">Schedule future appointment</p>
                <button onclick="openAdvancedBooking()" style="background: var(--cyan); color: white; border: none; padding: 0.8em; border-radius: 6px; cursor: pointer; width: 100%; font-weight: bold;">
                  📅 Schedule Appointment
                </button>
              </div>
              
              <!-- Telemedicine -->
              <div style="background: rgba(82,196,26,0.1); padding: 1em; border-radius: 8px; border: 1px solid var(--green);">
                <h4 style="margin: 0 0 0.5em 0; color: var(--green);">💻 Telemedicine</h4>
                <p style="margin: 0 0 0.8em 0; font-size: 0.9em;">Virtual consultation</p>
                <button onclick="navigate('telemedicine')" style="background: var(--green); color: white; border: none; padding: 0.8em; border-radius: 6px; cursor: pointer; width: 100%; font-weight: bold;">
                  💻 Start Video Call
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Advanced Booking Form -->
        <div class="glass-card" style="padding: 2em; margin-top: 2em;">
          <h3 class="accent-cyan">🎯 Advanced Appointment Booking</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 2em; margin-top: 1.5em;">
            
            <!-- Booking Form -->
            <div>
              <h4 class="accent-green">📝 Booking Details</h4>
              <form id="patient-appointment-form" style="margin-top: 1em;">
                <div class="form-group">
                  <label class="form-label">Appointment Type</label>
                  <select id="patient-apt-type" style="width: 100%;" onchange="updateAvailableDoctors()">
                    <option value="">Select type...</option>
                    <option value="general">🩺 General Checkup</option>
                    <option value="followup">🔄 Follow-up Visit</option>
                    <option value="specialist">👨‍⚕️ Specialist Consultation</option>
                    <option value="preventive">🛡️ Preventive Care</option>
                    <option value="urgent">⚡ Urgent Care</option>
                    <option value="telemedicine">💻 Telemedicine</option>
                  </select>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Preferred Doctor</label>
                  <select id="patient-apt-doctor" style="width: 100%;" onchange="loadDoctorSchedule()">
                    <option value="">Any available doctor...</option>
                    <option value="dr-smith">👨‍⚕️ Dr. Smith (General Medicine)</option>
                    <option value="dr-johnson">👩‍⚕️ Dr. Johnson (Cardiology)</option>
                    <option value="dr-lee">👨‍⚕️ Dr. Lee (Neurology)</option>
                    <option value="dr-garcia">👩‍⚕️ Dr. Garcia (Pediatrics)</option>
                  </select>
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1em;">
                  <div class="form-group">
                    <label class="form-label">Preferred Date</label>
                    <input type="date" id="patient-apt-date" style="width: 100%;" onchange="loadAvailableSlots()" min="${new Date().toISOString().split('T')[0]}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Preferred Time</label>
                    <select id="patient-apt-time" style="width: 100%;">
                      <option value="">Select time...</option>
                      <option value="morning">🌅 Morning (8AM-12PM)</option>
                      <option value="afternoon">☀️ Afternoon (12PM-5PM)</option>
                      <option value="evening">🌅 Evening (5PM-8PM)</option>
                    </select>
                  </div>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Reason for Visit</label>
                  <textarea id="patient-apt-reason" placeholder="Please describe your symptoms or reason for the visit..." style="width: 100%; height: 80px;" oninput="analyzeSymptoms()"></textarea>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Special Requirements</label>
                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5em; font-size: 0.9em;">
                    <label style="display: flex; align-items: center; gap: 0.3em;">
                      <input type="checkbox" id="wheelchair-access"> ♿ Wheelchair Access
                    </label>
                    <label style="display: flex; align-items: center; gap: 0.3em;">
                      <input type="checkbox" id="interpreter-needed"> 🗣️ Interpreter Needed
                    </label>
                    <label style="display: flex; align-items: center; gap: 0.3em;">
                      <input type="checkbox" id="fasting-required"> 🚫 Fasting Required
                    </label>
                    <label style="display: flex; align-items: center; gap: 0.3em;">
                      <input type="checkbox" id="bring-companion"> 👥 Bring Companion
                    </label>
                  </div>
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1em; margin-top: 1.5em;">
                  <button type="button" onclick="requestPatientAppointment()" style="background: rgba(82,196,26,0.2); color: var(--green); border: 1px solid var(--green); padding: 1em; border-radius: 8px; cursor: pointer; font-weight: bold;">
                    📅 Request Appointment
                  </button>
                  <button type="button" onclick="addToPatientWaitlist()" style="background: rgba(255,170,0,0.2); color: #ffaa00; border: 1px solid #ffaa00; padding: 1em; border-radius: 8px; cursor: pointer; font-weight: bold;">
                    ⏳ Join Waitlist
                  </button>
                </div>
              </form>
            </div>
            
            <!-- Available Slots -->
            <div>
              <h4 class="accent-cyan">📊 Available Slots</h4>
              <div id="patient-available-slots" style="margin-top: 1em; max-height: 400px; overflow-y: auto;">
                <div style="text-align: center; padding: 2em; opacity: 0.7;">
                  <div style="font-size: 1.1em; margin-bottom: 0.5em;">📅 Select date and type</div>
                  <p style="font-size: 0.9em;">Available time slots will appear here</p>
                </div>
              </div>
            </div>
            
            <!-- Booking Summary & Smart Suggestions -->
            <div>
              <h4 class="accent-green">🎯 Smart Recommendations</h4>
              <div style="margin-top: 1em;">
                
                <!-- AI Suggestions -->
                <div style="background: rgba(74,158,255,0.1); padding: 1em; border-radius: 8px; margin-bottom: 1em;">
                  <div style="display: flex; align-items: center; gap: 0.5em; margin-bottom: 0.5em;">
                    <span style="background: var(--cyan); color: white; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 0.8em;">AI</span>
                    <strong>Smart Suggestions</strong>
                  </div>
                  <div id="booking-suggestions" style="font-size: 0.9em;">
                    <p style="margin: 0.5em 0;">💡 Based on your medical history, consider scheduling during morning hours for optimal results.</p>
                    <p style="margin: 0.5em 0;">🔬 Your annual lab work is due - would you like to schedule lab tests with this visit?</p>
                  </div>
                </div>
                
                <!-- Booking Summary -->
                <div style="background: rgba(82,196,26,0.1); padding: 1em; border-radius: 8px; margin-bottom: 1em;">
                  <h5 style="margin: 0 0 0.5em 0; color: var(--green);">📋 Booking Summary</h5>
                  <div id="booking-summary" style="font-size: 0.9em;">
                    <em style="opacity: 0.7;">Fill the form to see booking summary</em>
                  </div>
                </div>
                
                <!-- Quick Actions -->
                <div style="background: rgba(255,170,0,0.1); padding: 1em; border-radius: 8px;">
                  <h5 style="margin: 0 0 0.8em 0; color: #ffaa00;">⚡ Quick Actions</h5>
                  <div style="display: grid; gap: 0.5em;">
                    <button onclick="navigate('symptom-checker')" style="background: rgba(74,158,255,0.2); color: var(--cyan); border: 1px solid var(--cyan); padding: 0.6em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      🩺 Check Symptoms First
                    </button>
                    <button onclick="viewInsuranceCoverage()" style="background: rgba(82,196,26,0.2); color: var(--green); border: 1px solid var(--green); padding: 0.6em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      💳 Check Insurance
                    </button>
                    <button onclick="viewAppointmentHistory()" style="background: rgba(255,170,0,0.2); color: #ffaa00; border: 1px solid #ffaa00; padding: 0.6em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      📚 View History
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Recent Appointment History -->
        <div class="glass-card" style="padding: 2em; margin-top: 2em;">
          <h3 class="accent-cyan">📚 Recent Appointment History</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1.5em; margin-top: 1.5em;">
            ${Array.from({length: 3}, (_, i) => `
              <div style="background: rgba(74,158,255,0.1); padding: 1.2em; border-radius: 8px; border-left: 3px solid var(--cyan);">
                <div style="display: flex; justify-content: between; align-items: start; margin-bottom: 0.8em;">
                  <div>
                    <strong style="color: var(--cyan);">Dr. ${['Smith', 'Johnson', 'Lee'][i]}</strong>
                    <div style="font-size: 0.8em; opacity: 0.8;">${['Oct 15, 2025', 'Sep 20, 2025', 'Aug 10, 2025'][i]}</div>
                  </div>
                  <span style="background: rgba(82,196,26,0.2); color: var(--green); padding: 0.2em 0.5em; border-radius: 8px; font-size: 0.7em;">
                    ✅ Completed
                  </span>
                </div>
                <div style="font-size: 0.9em; margin: 0.5em 0;">
                  <strong>Type:</strong> ${['General Checkup', 'Follow-up', 'Specialist Consultation'][i]}<br>
                  <strong>Duration:</strong> ${['30', '15', '45'][i]} minutes
                </div>
                <div style="background: rgba(0,0,0,0.1); padding: 0.8em; border-radius: 6px; margin-top: 0.8em;">
                  <div style="font-size: 0.8em; margin-bottom: 0.3em;"><strong>Notes:</strong></div>
                  <div style="font-size: 0.9em; font-style: italic;">
                    ${['Patient in good health, continue current medications', 'Blood pressure improved, reduce medication dosage', 'Referred to cardiology for further evaluation'][i]}
                  </div>
                </div>
                <div style="margin-top: 0.8em;">
                  <button onclick="viewDetailedSummary(${i})" style="background: rgba(74,158,255,0.2); color: var(--cyan); border: 1px solid var(--cyan); padding: 0.5em 1em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                    📄 View Summary
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

export function getMyPrescriptionsContent() {
  const patientData = JSON.parse(localStorage.getItem('patients')) || patients;
  const currentPatient = patientData[0];
  const prescriptions = currentPatient.prescriptions || [
    {
      id: 'RX-2025-001',
      medication: 'Lisinopril',
      dosage: '10mg',
      frequency: 'Once daily',
      duration: '30 days',
      prescribedBy: 'Dr. Smith',
      prescribedDate: '2025-01-15',
      refillsRemaining: 2,
      status: 'Active',
      instructions: 'Take with food. Monitor blood pressure.',
      category: 'cardiovascular'
    },
    {
      id: 'RX-2025-002',
      medication: 'Metformin',
      dosage: '500mg',
      frequency: 'Twice daily',
      duration: '90 days',
      prescribedBy: 'Dr. Johnson',
      prescribedDate: '2025-01-10',
      refillsRemaining: 1,
      status: 'Active',
      instructions: 'Take with meals. Monitor blood glucose levels.',
      category: 'endocrine'
    },
    {
      id: 'RX-2024-089',
      medication: 'Amoxicillin',
      dosage: '250mg',
      frequency: 'Three times daily',
      duration: '7 days',
      prescribedBy: 'Dr. Lee',
      prescribedDate: '2024-12-20',
      refillsRemaining: 0,
      status: 'Completed',
      instructions: 'Complete full course even if feeling better.',
      category: 'antibiotic'
    }
  ];
  
  return `
    <div style="padding: 2em;">
      <div class="glass-card" style="padding: 2em;">
        <h2 class="accent-cyan">💊 My Advanced Prescription Portal</h2>
        
        <!-- Prescription Dashboard Header -->
        <div style="display: grid; grid-template-columns: 1fr 2fr 1fr; gap: 2em; margin: 2em 0;">
          
          <!-- Patient Medication Overview -->
          <div class="glass-card" style="padding: 1.5em;">
            <h3 class="accent-green">📊 Medication Overview</h3>
            <div style="text-align: center; margin: 1em 0;">
              <div style="width: 60px; height: 60px; background: linear-gradient(45deg, var(--cyan), var(--green)); border-radius: 50%; margin: 0 auto 0.5em; display: flex; align-items: center; justify-content: center; font-size: 1.5em; color: white;">
                💊
              </div>
              <div style="font-weight: bold; color: var(--cyan);">${currentPatient.name}</div>
              <div style="font-size: 0.8em; opacity: 0.8;">Patient ID: ${currentPatient.id}</div>
            </div>
            
            <div style="background: rgba(74,158,255,0.1); padding: 1em; border-radius: 8px; margin: 1em 0;">
              <h4 style="margin: 0 0 0.5em 0; color: var(--cyan);">📈 Medication Statistics</h4>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5em; font-size: 0.9em;">
                <div><strong>Active:</strong> ${prescriptions.filter(p => p.status === 'Active').length}</div>
                <div><strong>Completed:</strong> ${prescriptions.filter(p => p.status === 'Completed').length}</div>
                <div><strong>Refills Available:</strong> ${prescriptions.filter(p => p.status === 'Active').reduce((sum, p) => sum + p.refillsRemaining, 0)}</div>
                <div><strong>Due for Refill:</strong> 1</div>
              </div>
            </div>
            
            <!-- Medication Adherence Score -->
            <div style="background: rgba(82,196,26,0.1); padding: 1em; border-radius: 8px;">
              <h4 style="margin: 0 0 0.5em 0; color: var(--green);">✅ Adherence Score</h4>
              <div style="display: flex; align-items: center; gap: 0.8em;">
                <div style="flex: 1; background: rgba(0,0,0,0.1); border-radius: 10px; height: 8px; overflow: hidden;">
                  <div style="width: 94%; height: 100%; background: linear-gradient(90deg, var(--green), var(--cyan));"></div>
                </div>
                <div style="font-weight: bold; color: var(--green);">94%</div>
              </div>
              <div style="font-size: 0.8em; margin-top: 0.5em;">
                Excellent medication compliance! 📊
              </div>
            </div>
            
            <!-- Quick Alerts -->
            <div style="background: rgba(255,170,0,0.1); padding: 1em; border-radius: 8px; margin-top: 1em;">
              <h4 style="margin: 0 0 0.5em 0; color: #ffaa00;">⚠️ Alerts</h4>
              <div style="font-size: 0.9em;">
                <div style="margin: 0.3em 0;">🔔 Lisinopril refill due in 3 days</div>
                <div style="margin: 0.3em 0;">💊 Take evening medication</div>
              </div>
            </div>
          </div>
          
          <!-- Active Prescriptions -->
          <div class="glass-card" style="padding: 1.5em;">
            <h3 class="accent-cyan">💊 Active Prescriptions</h3>
            <div style="display: grid; gap: 1em; margin-top: 1em; max-height: 500px; overflow-y: auto;">
              ${prescriptions.filter(p => p.status === 'Active').map((prescription, index) => `
                <div style="background: rgba(${index === 0 ? '82,196,26' : '74,158,255'},0.1); padding: 1.2em; border-radius: 10px; border-left: 4px solid ${index === 0 ? 'var(--green)' : 'var(--cyan)'};">
                  <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1em;">
                    <div style="flex: 1;">
                      <div style="display: flex; align-items: center; gap: 0.5em; margin-bottom: 0.5em;">
                        <div style="width: 8px; height: 8px; background: ${index === 0 ? 'var(--green)' : 'var(--cyan)'}; border-radius: 50%;"></div>
                        <strong style="color: ${index === 0 ? 'var(--green)' : 'var(--cyan)'}; font-size: 1.1em;">${prescription.medication}</strong>
                        <span style="background: rgba(${index === 0 ? '82,196,26' : '74,158,255'},0.2); padding: 0.1em 0.5em; border-radius: 8px; font-size: 0.7em;">
                          ${prescription.category.toUpperCase()}
                        </span>
                      </div>
                      
                      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1em; margin: 0.8em 0;">
                        <div>
                          <div style="font-size: 0.8em; opacity: 0.8;">Dosage</div>
                          <div style="font-weight: bold;">${prescription.dosage}</div>
                        </div>
                        <div>
                          <div style="font-size: 0.8em; opacity: 0.8;">Frequency</div>
                          <div style="font-weight: bold;">${prescription.frequency}</div>
                        </div>
                        <div>
                          <div style="font-size: 0.8em; opacity: 0.8;">Refills</div>
                          <div style="font-weight: bold; color: ${prescription.refillsRemaining <= 1 ? '#ff4444' : 'inherit'};">
                            ${prescription.refillsRemaining} remaining
                          </div>
                        </div>
                      </div>
                      
                      <div style="background: rgba(0,0,0,0.1); padding: 0.8em; border-radius: 6px; margin: 0.8em 0;">
                        <div style="font-size: 0.8em; opacity: 0.8; margin-bottom: 0.3em;">👨‍⚕️ Prescribed by ${prescription.prescribedBy}</div>
                        <div style="font-size: 0.9em; margin: 0.3em 0;">
                          📋 <strong>Instructions:</strong> ${prescription.instructions}
                        </div>
                        <div style="font-size: 0.8em; margin: 0.3em 0;">
                          📅 Prescribed: ${prescription.prescribedDate} | Duration: ${prescription.duration}
                        </div>
                      </div>
                      
                      <!-- Medication Progress Bar -->
                      <div style="margin: 0.8em 0;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.3em;">
                          <span style="font-size: 0.8em; opacity: 0.8;">Treatment Progress</span>
                          <span style="font-size: 0.8em; font-weight: bold;">${Math.floor(Math.random() * 30 + 50)}%</span>
                        </div>
                        <div style="background: rgba(0,0,0,0.1); border-radius: 10px; height: 6px; overflow: hidden;">
                          <div style="width: ${Math.floor(Math.random() * 30 + 50)}%; height: 100%; background: linear-gradient(90deg, ${index === 0 ? 'var(--green)' : 'var(--cyan)'}, ${index === 0 ? 'var(--cyan)' : 'var(--green)'});"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <!-- Prescription Actions -->
                  <div style="display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 0.5em; margin-top: 1em;">
                    <button onclick="requestRefill('${prescription.id}')" style="background: rgba(82,196,26,0.2); color: var(--green); border: 1px solid var(--green); padding: 0.6em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      🔄 Refill
                    </button>
                    <button onclick="setMedicationReminder('${prescription.id}')" style="background: rgba(74,158,255,0.2); color: var(--cyan); border: 1px solid var(--cyan); padding: 0.6em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      ⏰ Remind
                    </button>
                    <button onclick="viewMedicationInfo('${prescription.medication}')" style="background: rgba(255,170,0,0.2); color: #ffaa00; border: 1px solid #ffaa00; padding: 0.6em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      ℹ️ Info
                    </button>
                    <button onclick="reportSideEffect('${prescription.id}')" style="background: rgba(255,68,68,0.2); color: #ff4444; border: 1px solid #ff4444; padding: 0.6em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      ⚠️ Report
                    </button>
                  </div>
                  
                  <!-- Medication Schedule for Today -->
                  ${index === 0 ? `
                    <div style="background: rgba(255,170,0,0.1); padding: 0.8em; border-radius: 6px; margin-top: 0.8em; border-left: 3px solid #ffaa00;">
                      <h5 style="margin: 0 0 0.5em 0; color: #ffaa00;">📅 Today's Schedule</h5>
                      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0.5em; font-size: 0.8em;">
                        <div style="background: rgba(82,196,26,0.2); padding: 0.4em; border-radius: 4px; text-align: center;">
                          ✅ 8:00 AM - Taken
                        </div>
                        <div style="background: rgba(255,170,0,0.2); padding: 0.4em; border-radius: 4px; text-align: center;">
                          ⏰ 2:00 PM - Due Soon
                        </div>
                        <div style="background: rgba(128,128,128,0.2); padding: 0.4em; border-radius: 4px; text-align: center;">
                          ⏳ 8:00 PM - Scheduled
                        </div>
                      </div>
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </div>
          
          <!-- Prescription Management Panel -->
          <div class="glass-card" style="padding: 1.5em;">
            <h3 class="accent-green">⚡ Quick Actions</h3>
            <div style="display: grid; gap: 1em; margin-top: 1em;">
              
              <!-- Emergency Refill -->
              <div style="background: rgba(255,68,68,0.1); padding: 1em; border-radius: 8px; border: 1px solid #ff4444;">
                <h4 style="margin: 0 0 0.5em 0; color: #ff4444;">🚨 Emergency Refill</h4>
                <p style="margin: 0 0 0.8em 0; font-size: 0.9em;">Out of medication?</p>
                <button onclick="requestEmergencyRefill()" style="background: #ff4444; color: white; border: none; padding: 0.8em; border-radius: 6px; cursor: pointer; width: 100%; font-weight: bold;">
                  🚨 Emergency Request
                </button>
              </div>
              
              <!-- Pharmacy Services -->
              <div style="background: rgba(74,158,255,0.1); padding: 1em; border-radius: 8px; border: 1px solid var(--cyan);">
                <h4 style="margin: 0 0 0.5em 0; color: var(--cyan);">🏪 Pharmacy</h4>
                <p style="margin: 0 0 0.8em 0; font-size: 0.9em;">Manage pharmacy services</p>
                <div style="display: grid; gap: 0.3em; margin-bottom: 0.8em;">
                  <div style="background: rgba(82,196,26,0.2); padding: 0.4em; border-radius: 4px; font-size: 0.8em; text-align: center;">
                    🏪 CVS Pharmacy - Main St
                  </div>
                  <div style="background: rgba(255,170,0,0.2); padding: 0.4em; border-radius: 4px; font-size: 0.8em; text-align: center;">
                    📞 (555) 123-4567
                  </div>
                </div>
                <button onclick="changePharmacy()" style="background: var(--cyan); color: white; border: none; padding: 0.8em; border-radius: 6px; cursor: pointer; width: 100%; font-weight: bold;">
                  🏪 Change Pharmacy
                </button>
              </div>
              
              <!-- Medication Reminders -->
              <div style="background: rgba(255,170,0,0.1); padding: 1em; border-radius: 8px; border: 1px solid #ffaa00;">
                <h4 style="margin: 0 0 0.5em 0; color: #ffaa00;">⏰ Reminders</h4>
                <p style="margin: 0 0 0.8em 0; font-size: 0.9em;">Manage medication alerts</p>
                <button onclick="setupMedicationReminders()" style="background: #ffaa00; color: white; border: none; padding: 0.8em; border-radius: 6px; cursor: pointer; width: 100%; font-weight: bold;">
                  ⏰ Setup Reminders
                </button>
              </div>
              
              <!-- Pill Identifier -->
              <div style="background: rgba(82,196,26,0.1); padding: 1em; border-radius: 8px; border: 1px solid var(--green);">
                <h4 style="margin: 0 0 0.5em 0; color: var(--green);">🔍 Pill ID</h4>
                <p style="margin: 0 0 0.8em 0; font-size: 0.9em;">Identify unknown pills</p>
                <button onclick="openPillIdentifier()" style="background: var(--green); color: white; border: none; padding: 0.8em; border-radius: 6px; cursor: pointer; width: 100%; font-weight: bold;">
                  🔍 Identify Pill
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Advanced Prescription Management -->
        <div class="glass-card" style="padding: 2em; margin-top: 2em;">
          <h3 class="accent-cyan">🎯 Advanced Prescription Management</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 2em; margin-top: 1.5em;">
            
            <!-- Medication Tracker -->
            <div>
              <h4 class="accent-green">📊 Medication Tracker</h4>
              <div style="margin-top: 1em;">
                
                <!-- Daily Medication Log -->
                <div style="background: rgba(74,158,255,0.1); padding: 1em; border-radius: 8px; margin-bottom: 1em;">
                  <h5 style="margin: 0 0 0.8em 0; color: var(--cyan);">📅 Today's Medications</h5>
                  <div style="display: grid; gap: 0.5em;">
                    ${prescriptions.filter(p => p.status === 'Active').slice(0, 3).map((med, i) => `
                      <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5em; background: rgba(0,0,0,0.1); border-radius: 6px;">
                        <div style="font-size: 0.9em;">
                          <strong>${med.medication}</strong> ${med.dosage}
                        </div>
                        <div style="display: flex; gap: 0.3em;">
                          <button onclick="markAsTaken('${med.id}', 'morning')" style="background: rgba(82,196,26,0.3); border: none; padding: 0.3em 0.5em; border-radius: 4px; cursor: pointer; font-size: 0.7em;">
                            ✅
                          </button>
                          <button onclick="skipDose('${med.id}', 'morning')" style="background: rgba(255,68,68,0.3); border: none; padding: 0.3em 0.5em; border-radius: 4px; cursor: pointer; font-size: 0.7em;">
                            ❌
                          </button>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
                
                <!-- Medication Calendar -->
                <div style="background: rgba(82,196,26,0.1); padding: 1em; border-radius: 8px; margin-bottom: 1em;">
                  <h5 style="margin: 0 0 0.8em 0; color: var(--green);">📅 Medication Calendar</h5>
                  <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.2em; font-size: 0.8em;">
                    ${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => `
                      <div style="text-align: center; font-weight: bold; opacity: 0.7; padding: 0.3em;">${day}</div>
                    `).join('')}
                    ${Array.from({length: 7}, (_, i) => `
                      <div style="text-align: center; padding: 0.5em; background: ${i === 3 ? 'rgba(74,158,255,0.3)' : i === 2 || i === 4 ? 'rgba(82,196,26,0.3)' : 'rgba(0,0,0,0.1)'}; border-radius: 4px; cursor: pointer;">
                        ${i + 15}
                      </div>
                    `).join('')}
                  </div>
                </div>
                
                <!-- Adherence Progress -->
                <div style="background: rgba(255,170,0,0.1); padding: 1em; border-radius: 8px;">
                  <h5 style="margin: 0 0 0.8em 0; color: #ffaa00;">📈 This Week's Adherence</h5>
                  <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.3em;">
                    ${Array.from({length: 7}, (_, i) => `
                      <div style="text-align: center;">
                        <div style="height: ${Math.floor(Math.random() * 40 + 60)}px; background: linear-gradient(180deg, var(--green), var(--cyan)); border-radius: 3px; margin-bottom: 0.2em;"></div>
                        <div style="font-size: 0.7em; opacity: 0.8;">${['S', 'M', 'T', 'W', 'T', 'F', 'S'][i]}</div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Drug Interactions & Information -->
            <div>
              <h4 class="accent-cyan">⚠️ Drug Information</h4>
              <div style="margin-top: 1em;">
                
                <!-- Interaction Checker -->
                <div style="background: rgba(255,68,68,0.1); padding: 1em; border-radius: 8px; margin-bottom: 1em; border: 1px solid #ff4444;">
                  <h5 style="margin: 0 0 0.8em 0; color: #ff4444;">⚠️ Interaction Check</h5>
                  <div style="font-size: 0.9em; margin-bottom: 0.8em;">
                    <div style="background: rgba(255,68,68,0.2); padding: 0.5em; border-radius: 4px; margin: 0.3em 0;">
                      ⚠️ <strong>Moderate:</strong> Lisinopril + Ibuprofen
                    </div>
                    <div style="background: rgba(255,170,0,0.2); padding: 0.5em; border-radius: 4px; margin: 0.3em 0;">
                      ⚡ <strong>Minor:</strong> Metformin + Vitamin B12
                    </div>
                  </div>
                  <button onclick="checkAllInteractions()" style="background: #ff4444; color: white; border: none; padding: 0.6em; border-radius: 6px; cursor: pointer; width: 100%; font-size: 0.8em;">
                    🔍 Full Interaction Check
                  </button>
                </div>
                
                <!-- Side Effects Tracker -->
                <div style="background: rgba(255,170,0,0.1); padding: 1em; border-radius: 8px; margin-bottom: 1em;">
                  <h5 style="margin: 0 0 0.8em 0; color: #ffaa00;">📝 Side Effects</h5>
                  <div style="font-size: 0.9em; margin-bottom: 0.8em;">
                    <div style="margin: 0.3em 0;">📊 Common: Mild dizziness</div>
                    <div style="margin: 0.3em 0;">🔍 Rare: None reported</div>
                    <div style="margin: 0.3em 0;">⚠️ Serious: None reported</div>
                  </div>
                  <button onclick="reportSideEffect()" style="background: #ffaa00; color: white; border: none; padding: 0.6em; border-radius: 6px; cursor: pointer; width: 100%; font-size: 0.8em;">
                    📝 Report Side Effect
                  </button>
                </div>
                
                <!-- Medication Education -->
                <div style="background: rgba(74,158,255,0.1); padding: 1em; border-radius: 8px;">
                  <h5 style="margin: 0 0 0.8em 0; color: var(--cyan);">📚 Education Center</h5>
                  <div style="display: grid; gap: 0.3em;">
                    <button onclick="learnAboutMedication('lisinopril')" style="background: rgba(74,158,255,0.2); color: var(--cyan); border: 1px solid var(--cyan); padding: 0.5em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      📖 About Lisinopril
                    </button>
                    <button onclick="viewDosageInstructions()" style="background: rgba(82,196,26,0.2); color: var(--green); border: 1px solid var(--green); padding: 0.5em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      💊 Dosage Guide
                    </button>
                    <button onclick="downloadMedicationGuide()" style="background: rgba(255,170,0,0.2); color: #ffaa00; border: 1px solid #ffaa00; padding: 0.5em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      📄 Download Guide
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Refill Management & Pharmacy -->
            <div>
              <h4 class="accent-green">🏪 Refill Management</h4>
              <div style="margin-top: 1em;">
                
                <!-- Refill Status -->
                <div style="background: rgba(82,196,26,0.1); padding: 1em; border-radius: 8px; margin-bottom: 1em;">
                  <h5 style="margin: 0 0 0.8em 0; color: var(--green);">📦 Refill Status</h5>
                  <div style="display: grid; gap: 0.5em;">
                    ${prescriptions.filter(p => p.status === 'Active').slice(0, 3).map((med, i) => `
                      <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5em; background: rgba(0,0,0,0.1); border-radius: 6px;">
                        <div style="font-size: 0.9em;">
                          <strong>${med.medication}</strong><br>
                          <span style="font-size: 0.8em; opacity: 0.8;">${med.refillsRemaining} refills left</span>
                        </div>
                        <button onclick="requestRefill('${med.id}')" style="background: ${med.refillsRemaining <= 1 ? '#ff4444' : 'var(--green)'}; color: white; border: none; padding: 0.4em 0.8em; border-radius: 4px; cursor: pointer; font-size: 0.8em;">
                          ${med.refillsRemaining <= 1 ? '🚨 Urgent' : '🔄 Refill'}
                        </button>
                      </div>
                    `).join('')}
                  </div>
                </div>
                
                <!-- Pharmacy Information -->
                <div style="background: rgba(74,158,255,0.1); padding: 1em; border-radius: 8px; margin-bottom: 1em;">
                  <h5 style="margin: 0 0 0.8em 0; color: var(--cyan);">🏪 Preferred Pharmacy</h5>
                  <div style="font-size: 0.9em; margin-bottom: 0.8em;">
                    <strong>CVS Pharmacy - Main Street</strong><br>
                    📍 123 Main St, City, ST 12345<br>
                    📞 (555) 123-4567<br>
                    🕒 Mon-Fri: 8AM-10PM, Sat-Sun: 9AM-9PM
                  </div>
                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5em;">
                    <button onclick="changePharmacy()" style="background: var(--cyan); color: white; border: none; padding: 0.6em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      🏪 Change
                    </button>
                    <button onclick="callPharmacy()" style="background: rgba(74,158,255,0.2); color: var(--cyan); border: 1px solid var(--cyan); padding: 0.6em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                      📞 Call
                    </button>
                  </div>
                </div>
                
                <!-- Insurance & Cost -->
                <div style="background: rgba(255,170,0,0.1); padding: 1em; border-radius: 8px;">
                  <h5 style="margin: 0 0 0.8em 0; color: #ffaa00;">💳 Insurance Coverage</h5>
                  <div style="font-size: 0.9em; margin-bottom: 0.8em;">
                    <div style="display: flex; justify-content: space-between; margin: 0.3em 0;">
                      <span>Lisinopril 10mg:</span>
                      <span style="color: var(--green); font-weight: bold;">$5 copay</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin: 0.3em 0;">
                      <span>Metformin 500mg:</span>
                      <span style="color: var(--green); font-weight: bold;">$10 copay</span>
                    </div>
                    <div style="font-size: 0.8em; opacity: 0.8; margin-top: 0.5em;">
                      💡 Generic alternatives available for cost savings
                    </div>
                  </div>
                  <button onclick="viewInsuranceBenefits()" style="background: #ffaa00; color: white; border: none; padding: 0.6em; border-radius: 6px; cursor: pointer; width: 100%; font-size: 0.8em;">
                    💳 View Coverage Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Prescription History -->
        <div class="glass-card" style="padding: 2em; margin-top: 2em;">
          <h3 class="accent-cyan">📚 Prescription History</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1.5em; margin-top: 1.5em;">
            ${prescriptions.map((prescription, i) => `
              <div style="background: rgba(${prescription.status === 'Active' ? '82,196,26' : '128,128,128'},0.1); padding: 1.2em; border-radius: 8px; border-left: 3px solid ${prescription.status === 'Active' ? 'var(--green)' : '#888'};">
                <div style="display: flex; justify-content: between; align-items: start; margin-bottom: 0.8em;">
                  <div>
                    <strong style="color: ${prescription.status === 'Active' ? 'var(--green)' : '#888'};">${prescription.medication} ${prescription.dosage}</strong>
                    <div style="font-size: 0.8em; opacity: 0.8;">${prescription.prescribedDate}</div>
                  </div>
                  <span style="background: rgba(${prescription.status === 'Active' ? '82,196,26' : '128,128,128'},0.2); color: ${prescription.status === 'Active' ? 'var(--green)' : '#888'}; padding: 0.2em 0.5em; border-radius: 8px; font-size: 0.7em;">
                    ${prescription.status === 'Active' ? '✅' : '✓'} ${prescription.status}
                  </span>
                </div>
                <div style="font-size: 0.9em; margin: 0.5em 0;">
                  <strong>Prescribed by:</strong> ${prescription.prescribedBy}<br>
                  <strong>Frequency:</strong> ${prescription.frequency}<br>
                  <strong>Duration:</strong> ${prescription.duration}
                </div>
                <div style="background: rgba(0,0,0,0.1); padding: 0.8em; border-radius: 6px; margin-top: 0.8em;">
                  <div style="font-size: 0.8em; margin-bottom: 0.3em;"><strong>Instructions:</strong></div>
                  <div style="font-size: 0.9em; font-style: italic;">
                    ${prescription.instructions}
                  </div>
                </div>
                <div style="margin-top: 0.8em;">
                  <button onclick="viewPrescriptionDetails('${prescription.id}')" style="background: rgba(74,158,255,0.2); color: var(--cyan); border: 1px solid var(--cyan); padding: 0.5em 1em; border-radius: 6px; cursor: pointer; font-size: 0.8em;">
                    📄 View Details
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

// Patient-specific functions
window.startVideoCall = function(doctor) {
  navigate('telemedicine');
};

window.requestAppointment = function() {
  alert('Appointment request submitted! You will receive confirmation within 24 hours.');
};

window.cancelAppointment = function() {
  if (confirm('Are you sure you want to cancel your appointment?')) {
    alert('Appointment cancelled successfully.');
  }
};

window.setReminder = function(medication) {
  alert(`Reminder set for ${medication}`);
};

window.addMedicationReminder = function() {
  alert('Medication reminder added!');
};

window.requestRefill = function() {
  alert('Refill request submitted to your doctor.');
};

// Appointment Interactive Functions
window.selectCalendarDay = function(day) {
  // Update selected day
  document.querySelectorAll('.calendar-day').forEach(el => {
    el.style.border = '1px solid rgba(74,158,255,0.2)';
  });
  
  // Highlight selected day
  event.target.closest('.calendar-day').style.border = '2px solid var(--cyan)';
  
  // Auto-fill date in form
  const dateInput = document.getElementById('apt-date');
  if (dateInput) {
    const now = new Date();
    const selectedDate = new Date(now.getFullYear(), now.getMonth(), day);
    dateInput.value = selectedDate.toISOString().split('T')[0];
    updateAppointmentPreview();
  }
  
  showNotification(`Selected ${day} October 2025`, 'success');
};

window.updateAppointmentPreview = function() {
  const patient = document.getElementById('apt-patient')?.value;
  const date = document.getElementById('apt-date')?.value;
  const time = document.getElementById('apt-time')?.value;
  const type = document.getElementById('apt-type')?.value;
  const notes = document.getElementById('apt-notes')?.value;
  
  const preview = document.getElementById('appointment-preview');
  if (!preview) return;
  
  if (!patient && !date && !time && !type) {
    preview.innerHTML = `
      <div style="text-align: center; opacity: 0.7;">
        <div style="font-size: 1.1em; margin-bottom: 0.5em;">📅 Smart Appointment Preview</div>
        <p>Fill out the form to see live appointment details</p>
      </div>
    `;
    return;
  }
  
  const patientNames = {
    'jose': 'Jose Iturralde',
    'nicole': 'Nicole Dayaday', 
    'maria': 'Maria Santos',
    'john': 'John Davis'
  };
  
  const appointmentTypes = {
    'checkup': '🩺 General Checkup',
    'followup': '🔄 Follow-up Visit',
    'consultation': '💬 Consultation',
    'emergency': '🚨 Emergency Visit',
    'procedure': '⚕️ Medical Procedure'
  };
  
  const formattedDate = date ? new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }) : '';
  
  const formattedTime = time ? new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }) : '';
  
  // Calculate duration based on appointment type
  const durations = {
    'checkup': 30,
    'followup': 20,
    'consultation': 45,
    'emergency': 60,
    'procedure': 90
  };
  
  const duration = durations[type] || 30;
  const endTime = time ? new Date(`2000-01-01T${time}`).getTime() + (duration * 60000) : null;
  const formattedEndTime = endTime ? new Date(endTime).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }) : '';
  
  preview.innerHTML = `
    <div style="border-left: 3px solid var(--cyan); padding-left: 1em;">
      <h4 style="color: var(--cyan); margin: 0 0 0.5em 0;">📅 Appointment Preview</h4>
      
      <div style="display: grid; grid-template-columns: 1fr; gap: 0.3em; font-size: 0.9em;">
        ${patient ? `<div><strong>Patient:</strong> ${patientNames[patient]}</div>` : '<div style="opacity: 0.6;">No patient selected</div>'}
        ${type ? `<div><strong>Type:</strong> ${appointmentTypes[type]}</div>` : '<div style="opacity: 0.6;">No appointment type</div>'}
        ${formattedDate ? `<div><strong>Date:</strong> ${formattedDate}</div>` : '<div style="opacity: 0.6;">No date selected</div>'}
        ${formattedTime ? `<div><strong>Time:</strong> ${formattedTime} - ${formattedEndTime}</div>` : '<div style="opacity: 0.6;">No time selected</div>'}
        ${duration ? `<div><strong>Duration:</strong> ${duration} minutes</div>` : ''}
      </div>
      
      ${notes ? `
        <div style="margin-top: 0.5em; padding: 0.5em; background: rgba(74,158,255,0.1); border-radius: 4px;">
          <strong>Notes:</strong> ${notes}
        </div>
      ` : ''}
      
      <div style="margin-top: 0.8em; font-size: 0.8em;">
        ${patient && date && time && type ? 
          '<span style="color: var(--green);">✓ Ready to schedule</span>' :
          '<span style="color: #ffaa00;">⚠ Complete required fields</span>'
        }
      </div>
    </div>
  `;
};

window.scheduleNewAppointment = function() {
  const patient = document.getElementById('apt-patient')?.value;
  const date = document.getElementById('apt-date')?.value;
  const time = document.getElementById('apt-time')?.value;
  const type = document.getElementById('apt-type')?.value;
  
  if (!patient || !date || !time || !type) {
    showNotification('Please complete all required fields', 'error');
    return;
  }
  
  // Simulate scheduling
  showNotification('Scheduling appointment...', 'success');
  
  setTimeout(() => {
    showNotification('✅ Appointment scheduled successfully!', 'success');
    
    // Add to calendar grid
    const selectedDay = new Date(date).getDate();
    const calendarDays = document.querySelectorAll('.calendar-day');
    calendarDays.forEach(day => {
      if (day.textContent.trim().startsWith(selectedDay.toString())) {
        const timeSlot = document.createElement('div');
        timeSlot.style.cssText = 'font-size: 0.7em; background: var(--green); color: white; padding: 0.1em 0.3em; margin: 0.1em 0; border-radius: 3px;';
        timeSlot.textContent = new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        });
        day.appendChild(timeSlot);
      }
    });
    
    // Clear form
    document.getElementById('apt-patient').value = '';
    document.getElementById('apt-date').value = '';
    document.getElementById('apt-time').value = '';
    document.getElementById('apt-type').value = '';
    document.getElementById('apt-notes').value = '';
    
    updateAppointmentPreview();
  }, 1500);
};

window.startAppointment = function(patientId) {
  showNotification(`Starting appointment with ${patientId}...`, 'success');
  // Could navigate to patient details or telemedicine interface
  setTimeout(() => {
    navigate('telemedicine');
  }, 1000);
};

window.rescheduleAppointment = function(patientId) {
  showNotification(`Opening reschedule options for ${patientId}...`, 'info');
  // Fill the form with existing appointment data for rescheduling
  document.getElementById('apt-patient').value = patientId;
  updateAppointmentPreview();
};

window.changeMonth = function(direction) {
  showNotification(`Navigating to ${direction > 0 ? 'next' : 'previous'} month...`, 'info');
  // In a real app, this would update the calendar
};