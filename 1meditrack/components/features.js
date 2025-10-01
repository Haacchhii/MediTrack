/**
 * @fileoverview Advanced features for MediTrack EMR
 * @type {module}
 */
// Advanced features for MediTrack EMR
import { showModal, showNotification, formatDate } from './utils.js';
import { patients } from '../data/mockData.js';

export function getPrescriptionsContent() {
  return `
    <div style="padding: 2em;">
      <div class="glass-card" style="padding: 2em;">
        <h2 class="accent-cyan">🧬 Advanced Prescription Management System</h2>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 2em; margin-top: 2em;">
          
          <!-- Left Column: Patient & Drug Selection -->
          <div>
            <div class="glass-card" style="padding: 1.5em; margin-bottom: 1em;">
              <h3 class="accent-green">👤 Patient Selection & Profile</h3>
              <div class="form-group">
                <label class="form-label">Select Patient</label>
                <select id="patient-select" style="width: 100%;" onchange="loadPatientProfile()">
                  <option value="">🔍 Search patients...</option>
                  ${patients.map(p => `<option value="${p.id}">${p.name} (ID: ${p.id})</option>`).join('')}
                </select>
              </div>
              
              <div id="patient-info" style="margin-top: 1em; padding: 1em; background: var(--glass-bg); border-radius: 8px; min-height: 120px;">
                <em style="opacity: 0.7;">Select a patient to view their medical profile</em>
              </div>
              
              <div id="allergy-alerts" style="margin-top: 1em;"></div>
            </div>
            
            <!-- Advanced Drug Database -->
            <div class="glass-card" style="padding: 1.5em;">
              <h3 class="accent-cyan">💊 Smart Drug Database</h3>
              <div class="form-group">
                <label class="form-label">Search Medications</label>
                <input type="text" id="drug-search" placeholder="🔍 Type medication name..." 
                       style="width: 100%;" oninput="searchDrugDatabase()" 
                       onkeydown="handleDrugSearch(event)">
                <div id="drug-suggestions" style="max-height: 200px; overflow-y: auto; margin-top: 0.5em;"></div>
              </div>
              
              <div id="selected-drug-info" style="margin-top: 1em; padding: 1em; background: var(--glass-bg); border-radius: 8px; min-height: 100px;">
                <em style="opacity: 0.7;">Search and select a medication to see detailed information</em>
              </div>
              
              <!-- Dosage Calculator -->
              <div class="glass-card" style="padding: 1em; margin-top: 1em; background: rgba(74,158,255,0.1);">
                <h4 class="accent-cyan">🧮 Smart Dosage Calculator</h4>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5em;">
                  <div class="form-group">
                    <label class="form-label" style="font-size: 0.8em;">Weight (kg)</label>
                    <input type="number" id="patient-weight" placeholder="70" style="width: 100%;" oninput="calculateDosage()">
                  </div>
                  <div class="form-group">
                    <label class="form-label" style="font-size: 0.8em;">Age (years)</label>
                    <input type="number" id="patient-age" placeholder="35" style="width: 100%;" oninput="calculateDosage()">
                  </div>
                </div>
                <div id="dosage-recommendation" style="margin-top: 0.5em; font-size: 0.9em;"></div>
              </div>
            </div>
          </div>
          
          <!-- Middle Column: Prescription Builder -->
          <div>
            <div class="glass-card" style="padding: 1.5em;">
              <h3 class="accent-green">📝 Intelligent Prescription Builder</h3>
              
              <!-- Prescription Templates -->
              <div class="form-group">
                <label class="form-label">Quick Templates</label>
                <select id="prescription-template" style="width: 100%;" onchange="applyTemplate()">
                  <option value="">📋 Select template...</option>
                  <option value="hypertension">🩸 Hypertension Management</option>
                  <option value="diabetes">🍯 Diabetes Control</option>
                  <option value="infection">🦠 Infection Treatment</option>
                  <option value="pain">😣 Pain Management</option>
                  <option value="anxiety">🧠 Anxiety/Depression</option>
                </select>
              </div>
              
              <!-- Advanced Prescription Form -->
              <div id="prescription-builder" style="margin-top: 1em;">
                <div class="form-group">
                  <label class="form-label">Medication Name</label>
                  <input type="text" id="medication-name" placeholder="e.g., Lisinopril" style="width: 100%;" oninput="updatePrescriptionPreview()">
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1em;">
                  <div class="form-group">
                    <label class="form-label">Strength</label>
                    <input type="text" id="medication-strength" placeholder="10 mg" style="width: 100%;" oninput="updatePrescriptionPreview()">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Form</label>
                    <select id="medication-form" style="width: 100%;" onchange="updatePrescriptionPreview()">
                      <option value="tablet">💊 Tablet</option>
                      <option value="capsule">🔘 Capsule</option>
                      <option value="liquid">🧪 Liquid</option>
                      <option value="injection">💉 Injection</option>
                      <option value="cream">🧴 Cream</option>
                      <option value="inhaler">🫁 Inhaler</option>
                    </select>
                  </div>
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1em;">
                  <div class="form-group">
                    <label class="form-label">Frequency</label>
                    <select id="medication-frequency" style="width: 100%;" onchange="updatePrescriptionPreview()">
                      <option value="once-daily">Once daily</option>
                      <option value="twice-daily">Twice daily (BID)</option>
                      <option value="three-times">Three times daily (TID)</option>
                      <option value="four-times">Four times daily (QID)</option>
                      <option value="as-needed">As needed (PRN)</option>
                      <option value="weekly">Weekly</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label class="form-label">Duration</label>
                    <input type="text" id="medication-duration" placeholder="7 days" style="width: 100%;" oninput="updatePrescriptionPreview()">
                  </div>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Special Instructions</label>
                  <textarea id="special-instructions" placeholder="Take with food, avoid alcohol..." style="width: 100%; height: 60px;" oninput="updatePrescriptionPreview()"></textarea>
                </div>
              </div>
              
              <!-- Drug Interaction Checker -->
              <div id="interaction-warnings" style="margin-top: 1em;"></div>
              
              <!-- Action Buttons -->
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1em; margin-top: 1em;">
                <button class="btn" onclick="addToPrescription()" style="background: rgba(82,196,26,0.2); color: var(--green);">
                  ➕ Add to Prescription
                </button>
                <button class="btn" onclick="clearPrescriptionBuilder()">
                  🗑️ Clear Form
                </button>
              </div>
            </div>
            
            <!-- Current Prescription List -->
            <div class="glass-card" style="padding: 1.5em; margin-top: 1em;">
              <h3 class="accent-cyan">📋 Current Prescription</h3>
              <div id="prescription-list" style="min-height: 100px; max-height: 200px; overflow-y: auto;">
                <em style="opacity: 0.7;">No medications added yet</em>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1em; margin-top: 1em;">
                <button class="btn" onclick="savePrescription()" style="background: rgba(74,158,255,0.2); color: var(--cyan);">
                  💾 Save Prescription
                </button>
                <button class="btn" onclick="generatePrescriptionPDF()">
                  📄 Generate PDF
                </button>
              </div>
            </div>
          </div>
          
          <!-- Right Column: Preview & Analytics -->
          <div>
            <div class="glass-card" style="padding: 1.5em; margin-bottom: 1em;">
              <h3 class="accent-cyan">👁️ Live Prescription Preview</h3>
              <div id="prescription-preview" style="background: white; color: black; padding: 1.5em; border-radius: 8px; min-height: 300px; font-family: 'Times New Roman', serif;">
                <div style="text-align: center; margin-bottom: 1em;">
                  <h3 style="color: #1a365d; margin: 0;">MediTrack EMR System</h3>
                  <p style="margin: 0.3em 0; font-size: 0.9em;">Digital Prescription</p>
                  <hr style="border: 1px solid #e2e8f0;">
                </div>
                
                <div style="margin-bottom: 1em;">
                  <strong>Date:</strong> ${new Date().toLocaleDateString()}<br>
                  <strong>Prescription ID:</strong> RX-${Date.now().toString().slice(-6)}
                </div>
                
                <div id="preview-content" style="min-height: 150px;">
                  <em style="color: #666;">Select patient and add medications to see prescription preview</em>
                </div>
                
                <div style="margin-top: 2em; border-top: 1px solid #e2e8f0; padding-top: 1em;">
                  <p style="font-size: 0.8em; color: #666;">
                    Generated by: Dr. [Current User]<br>
                    License: MD123456<br>
                    Digital Signature: ✓ Verified
                  </p>
                </div>
              </div>
            </div>
            
            <!-- Advanced Analytics -->
            <div class="glass-card" style="padding: 1.5em;">
              <h3 class="accent-green">📊 Prescription Analytics</h3>
              <div id="prescription-analytics">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1em; margin-bottom: 1em;">
                  <div style="text-align: center; padding: 1em; background: rgba(82,196,26,0.1); border-radius: 6px;">
                    <div style="font-size: 1.5em; color: var(--green);">0</div>
                    <div style="font-size: 0.8em;">Total Medications</div>
                  </div>
                  <div style="text-align: center; padding: 1em; background: rgba(74,158,255,0.1); border-radius: 6px;">
                    <div style="font-size: 1.5em; color: var(--cyan);">$0</div>
                    <div style="font-size: 0.8em;">Estimated Cost</div>
                  </div>
                </div>
                
                <div id="safety-score" style="text-align: center; padding: 1em; background: rgba(82,196,26,0.1); border-radius: 6px;">
                  <div style="font-size: 1.2em; color: var(--green);">Safety Score: A+</div>
                  <div style="font-size: 0.8em;">No interactions detected</div>
                </div>
              </div>
            </div>
            
            <!-- Recent Prescriptions Output -->
            <div class="glass-card" style="padding: 1.5em; margin-top: 1em;">
              <h3 class="accent-cyan">📋 Recent Prescriptions</h3>
              <div id="prescription-output">
                <div style="text-align: center; padding: 1.5em; opacity: 0.7;">
                  <div style="font-size: 1.1em; margin-bottom: 0.5em;">� No prescriptions yet</div>
                  <p style="font-size: 0.9em;">Prescriptions will appear here after you save them</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function getTelemedicineContent() {
  return `
    <div style="padding: 2em;">
      <div class="glass-card" style="padding: 2em;">
        <h2 class="accent-cyan">Telemedicine Interface</h2>
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2em; margin-top: 2em;">
          <div>
            <div style="background: #000; border-radius: 12px; height: 400px; position: relative; display: flex; align-items: center; justify-content: center;">
              <div style="color: var(--cyan); text-align: center;">
                <div style="font-size: 3em; margin-bottom: 0.5em;">📹</div>
                <p>Video Call Active</p>
                <p style="opacity: 0.7;">Patient: Jose Iturralde</p>
              </div>
              <div style="position: absolute; bottom: 1em; left: 50%; transform: translateX(-50%); display: flex; gap: 1em;">
                <button class="btn" onclick="toggleMute()" style="border-radius: 50%; width: 50px; height: 50px;">🎤</button>
                <button class="btn" onclick="toggleVideo()" style="border-radius: 50%; width: 50px; height: 50px;">📹</button>
                <button class="btn" onclick="endCall()" style="border-radius: 50%; width: 50px; height: 50px; background: #ff4444;">📞</button>
                <button class="btn" onclick="shareScreen()" style="border-radius: 50%; width: 50px; height: 50px;">🖥️</button>
              </div>
            </div>
          </div>
          <div>
            <div class="glass-card" style="padding: 1.5em; height: 400px; display: flex; flex-direction: column;">
              <h3 class="accent-green">Session Notes</h3>
              <textarea id="session-notes" placeholder="Enter consultation notes..." style="flex: 1; margin: 1em 0; resize: none;" oninput="updateSessionNotes()"></textarea>
              <div id="notes-status" style="font-size: 0.8em; opacity: 0.7; margin-bottom: 1em;">Ready to take notes...</div>
              <div style="display: flex; gap: 0.5em;">
                <button class="btn" onclick="prescribeFromTele()" style="flex: 1;">Prescribe</button>
                <button class="btn" onclick="scheduleFollowup()" style="flex: 1;">Follow-up</button>
              </div>
            </div>
          </div>
        </div>
        <div style="margin-top: 2em;">
          <div class="glass-card" style="padding: 1.5em;">
            <h3 class="accent-cyan">Patient Vitals (Remote Monitoring)</h3>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1em; margin-top: 1em;">
              <div class="stat-card">
                <h4 class="accent-green">Heart Rate</h4>
                <div style="font-size: 1.5em; font-weight: bold;">78 BPM</div>
              </div>
              <div class="stat-card">
                <h4 class="accent-green">Blood Pressure</h4>
                <div style="font-size: 1.5em; font-weight: bold;">120/80</div>
              </div>
              <div class="stat-card">
                <h4 class="accent-green">Temperature</h4>
                <div style="font-size: 1.5em; font-weight: bold;">36.7°C</div>
              </div>
              <div class="stat-card">
                <h4 class="accent-green">SpO2</h4>
                <div style="font-size: 1.5em; font-weight: bold;">98%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function getSymptomCheckerContent() {
  return `
    <div style="padding: 2em;">
      <div class="glass-card" style="padding: 2em;">
        <h2 class="accent-cyan">AI Symptom Checker</h2>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2em; margin-top: 2em;">
          <div>
            <h3 class="accent-green">Interactive Body Diagram</h3>
            <div style="background: var(--glass-bg); border-radius: 12px; padding: 2em; text-align: center; height: 500px; position: relative;">
              <svg width="200" height="400" style="margin: 0 auto;">
                <!-- Simplified human body diagram -->
                <ellipse cx="100" cy="50" rx="30" ry="40" fill="rgba(0,255,255,0.2)" stroke="var(--cyan)" onclick="selectBodyPart('head')" style="cursor: pointer;" class="body-part"/>
                <rect x="70" y="90" width="60" height="80" rx="10" fill="rgba(0,255,255,0.2)" stroke="var(--cyan)" onclick="selectBodyPart('chest')" style="cursor: pointer;" class="body-part"/>
                <rect x="70" y="170" width="60" height="60" rx="10" fill="rgba(0,255,255,0.2)" stroke="var(--cyan)" onclick="selectBodyPart('abdomen')" style="cursor: pointer;" class="body-part"/>
                <rect x="60" y="90" width="20" height="100" rx="10" fill="rgba(0,255,255,0.2)" stroke="var(--cyan)" onclick="selectBodyPart('left-arm')" style="cursor: pointer;" class="body-part"/>
                <rect x="120" y="90" width="20" height="100" rx="10" fill="rgba(0,255,255,0.2)" stroke="var(--cyan)" onclick="selectBodyPart('right-arm')" style="cursor: pointer;" class="body-part"/>
                <rect x="75" y="230" width="20" height="120" rx="10" fill="rgba(0,255,255,0.2)" stroke="var(--cyan)" onclick="selectBodyPart('left-leg')" style="cursor: pointer;" class="body-part"/>
                <rect x="105" y="230" width="20" height="120" rx="10" fill="rgba(0,255,255,0.2)" stroke="var(--cyan)" onclick="selectBodyPart('right-leg')" style="cursor: pointer;" class="body-part"/>
              </svg>
              <p style="margin-top: 1em; opacity: 0.8;">Click on body parts to report symptoms</p>
            </div>
          </div>
          <div>
            <div class="glass-card" style="padding: 1.5em;">
              <h3 class="accent-cyan">Symptom Input</h3>
              <div id="selected-symptoms" style="margin: 1em 0; min-height: 100px; background: var(--glass-bg); padding: 1em; border-radius: 8px;">
                <p style="opacity: 0.7;">Click body parts or type symptoms below...</p>
              </div>
              
              <div class="form-group">
                <label class="form-label">Describe Your Symptoms</label>
                <textarea id="custom-symptoms" placeholder="Type your symptoms here..." style="width: 100%; height: 80px; resize: vertical;" oninput="updateSymptomsList()"></textarea>
              </div>
              
              <div class="form-group">
                <label class="form-label">Pain Level (1-10)</label>
                <input type="range" id="pain-level" min="1" max="10" value="5" style="width: 100%;" oninput="updatePainLevel()">
                <div style="display: flex; justify-content: space-between; font-size: 0.9em;">
                  <span>Mild</span>
                  <span id="pain-display" class="accent-green">5</span>
                  <span>Severe</span>
                </div>
              </div>
              
              <div class="form-group">
                <label class="form-label">Duration</label>
                <select id="symptom-duration" style="width: 100%;" onchange="updateDuration()">
                  <option value="">Select duration...</option>
                  <option value="less-than-day">Less than 24 hours</option>
                  <option value="1-3-days">1-3 days</option>
                  <option value="1-week">1 week</option>
                  <option value="more-than-week">More than 1 week</option>
                </select>
              </div>
              
              <button class="btn" onclick="analyzeSymptoms()" style="width: 100%; margin-top: 1em;">🔍 Analyze Symptoms</button>
            </div>
            
            <div id="diagnosis-results" class="glass-card" style="padding: 1.5em; margin-top: 1em; display: none;">
              <h3 class="accent-green">AI Analysis Results</h3>
              <div id="diagnosis-content"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function getTimelineContent() {
  return `
    <div style="padding: 2em;">
      <div class="glass-card" style="padding: 2em;">
        <h2 class="accent-cyan">3D Medical Timeline</h2>
        <div style="margin-top: 2em;">
          <div class="glass-card" style="padding: 1.5em; margin-bottom: 2em;">
            <h3 class="accent-green">Patient: Jose Iturralde</h3>
            <div style="display: flex; gap: 1em; margin-top: 1em;">
              <button class="btn" onclick="setTimelineView('year')">Year View</button>
              <button class="btn" onclick="setTimelineView('month')">Month View</button>
              <button class="btn" onclick="setTimelineView('week')">Week View</button>
            </div>
          </div>
          <div style="position: relative; height: 400px; background: var(--glass-bg); border-radius: 12px; padding: 2em; overflow-x: auto;">
            <div style="display: flex; align-items: center; height: 100%; position: relative;">
              <!-- Timeline line -->
              <div style="position: absolute; top: 50%; left: 0; right: 0; height: 2px; background: var(--cyan);"></div>
              
              <!-- Timeline events -->
              <div class="timeline-event card-3d" style="position: absolute; left: 10%; transform: translateY(-50%);" onclick="showTimelineEvent('diagnosis')">
                <div class="stat-card" style="padding: 1em; min-width: 150px; cursor: pointer;">
                  <h4 class="accent-green">Hypertension Diagnosis</h4>
                  <p style="font-size: 0.9em;">June 15, 2025</p>
                </div>
              </div>
              
              <div class="timeline-event card-3d" style="position: absolute; left: 40%; transform: translateY(-50%);" onclick="showTimelineEvent('treatment')">
                <div class="stat-card" style="padding: 1em; min-width: 150px; cursor: pointer;">
                  <h4 class="accent-cyan">Started Medication</h4>
                  <p style="font-size: 0.9em;">June 20, 2025</p>
                </div>
              </div>
              
              <div class="timeline-event card-3d" style="position: absolute; left: 70%; transform: translateY(-50%);" onclick="showTimelineEvent('checkup')">
                <div class="stat-card" style="padding: 1em; min-width: 150px; cursor: pointer;">
                  <h4 class="accent-green">Follow-up Visit</h4>
                  <p style="font-size: 0.9em;">September 1, 2025</p>
                </div>
              </div>
              
              <div class="timeline-event card-3d" style="position: absolute; left: 90%; transform: translateY(-50%);" onclick="showTimelineEvent('current')">
                <div class="stat-card pulse" style="padding: 1em; min-width: 150px; cursor: pointer; border-color: var(--green);">
                  <h4 class="accent-green">Current Status</h4>
                  <p style="font-size: 0.9em;">October 1, 2025</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function getLabsContent() {
  return `
    <div style="padding: 2em;">
      <div class="glass-card" style="padding: 2em;">
        <h2 class="accent-cyan">Lab Results Visualizer</h2>
        <div style="display: grid; grid-template-columns: 1fr 300px; gap: 2em; margin-top: 2em;">
          <div>
            <div class="glass-card" style="padding: 1.5em; margin-bottom: 1em;">
              <h3 class="accent-green">Interactive Results Chart</h3>
              <div style="display: flex; gap: 1em; margin-bottom: 1em;">
                <button class="btn chart-btn active" onclick="showLabChart('cbc')" data-chart="cbc">CBC</button>
                <button class="btn chart-btn" onclick="showLabChart('lipid')" data-chart="lipid">Lipid Panel</button>
                <button class="btn chart-btn" onclick="showLabChart('glucose')" data-chart="glucose">Glucose</button>
                <button class="btn chart-btn" onclick="showLabChart('thyroid')" data-chart="thyroid">Thyroid</button>
              </div>
              <div id="lab-chart" style="height: 250px; background: var(--glass-bg); border-radius: 8px; padding: 1em;">
                <div id="chart-display" style="width: 100%; height: 100%;"></div>
                <div id="chart-info" style="margin-top: 1em; padding: 1em; background: rgba(0,255,255,0.1); border-radius: 6px;">
                  <p><strong>CBC Results:</strong> Complete Blood Count analysis</p>
                  <p>Click on bars for detailed information</p>
                </div>
              </div>
            </div>
            
            <div class="glass-card" style="padding: 1.5em;">
              <h3 class="accent-cyan">Search Lab Results</h3>
              <input type="text" id="lab-search" placeholder="Search tests, results, dates..." style="width: 100%; margin-bottom: 1em;" oninput="filterLabResults()">
              <div id="lab-results-table">
                <div class="data-table">
                  <table style="width: 100%;">
                    <thead>
                      <tr>
                        <th>Test</th>
                        <th>Result</th>
                        <th>Reference Range</th>
                        <th>Status</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody id="lab-table-body">
                      <tr onclick="showTestDetails('hemoglobin')" style="cursor: pointer;">
                        <td>Hemoglobin</td>
                        <td>14.2 g/dL</td>
                        <td>12.0-15.5</td>
                        <td><span class="accent-green">Normal</span></td>
                        <td>Sep 1, 2025</td>
                      </tr>
                      <tr onclick="showTestDetails('glucose')" style="cursor: pointer;">
                        <td>Glucose</td>
                        <td>110 mg/dL</td>
                        <td>70-100</td>
                        <td><span style="color: #ffaa00;">Borderline</span></td>
                        <td>Sep 1, 2025</td>
                      </tr>
                      <tr onclick="showTestDetails('cholesterol')" style="cursor: pointer;">
                        <td>Cholesterol</td>
                        <td>210 mg/dL</td>
                        <td>&lt;200</td>
                        <td><span style="color: #ff4444;">High</span></td>
                        <td>Aug 15, 2025</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div class="glass-card" style="padding: 1.5em;">
              <h3 class="accent-cyan">Lab Trends</h3>
              <div style="margin: 1em 0;">
                <h4 class="accent-green">Glucose Trend</h4>
                <div id="glucose-trend" style="height: 80px; display: flex; align-items: end; gap: 2px;">
                  <div style="width: 20px; height: 40%; background: var(--cyan);" data-value="95" onclick="showTrendValue(this)"></div>
                  <div style="width: 20px; height: 60%; background: var(--cyan);" data-value="102" onclick="showTrendValue(this)"></div>
                  <div style="width: 20px; height: 80%; background: #ffaa00;" data-value="108" onclick="showTrendValue(this)"></div>
                  <div style="width: 20px; height: 90%; background: #ff4444;" data-value="110" onclick="showTrendValue(this)"></div>
                </div>
                <p id="trend-info" style="font-size: 0.9em; opacity: 0.8;">Click on bars to see values</p>
              </div>
              
              <div style="margin: 2em 0;">
                <h4 class="accent-cyan">Add Custom Note</h4>
                <textarea id="lab-notes" placeholder="Add your notes about these results..." style="width: 100%; height: 80px; resize: vertical;" oninput="updateLabNotes()"></textarea>
                <div id="notes-preview" style="margin-top: 0.5em; padding: 0.5em; background: var(--glass-bg); border-radius: 6px; min-height: 30px;">
                  <em style="opacity: 0.7;">Notes will appear here...</em>
                </div>
              </div>
              
              <button class="btn" onclick="generateLabReport()" style="width: 100%; margin-top: 1em;">📄 Generate Report</button>
              <button class="btn" onclick="downloadResults()" style="width: 100%; margin-top: 0.5em;">💾 Download Results</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Enhanced Interactive Functions

// Global state for symptoms and analysis
let selectedSymptoms = [];
let painLevel = 5;
let symptomDuration = '';

// Prescription System Interactive Functions
window.toggleVoiceInput = function() {
  const btn = document.getElementById('voice-btn');
  const visualizer = document.getElementById('voice-visualizer');
  
  if (btn.textContent.includes('Start')) {
    btn.textContent = '🛑 Stop Recording';
    btn.style.background = '#ff4444';
    
    // Create animated voice bars
    visualizer.innerHTML = `
      <div class="voice-wave">
        <div class="voice-bar"></div>
        <div class="voice-bar"></div>
        <div class="voice-bar"></div>
        <div class="voice-bar"></div>
        <div class="voice-bar"></div>
      </div>
    `;
    
    // Simulate voice input with realistic delay
    setTimeout(() => {
      const prescriptions = [
        'Prescribe Amoxicillin 500mg, take one capsule three times daily for 7 days. Patient should complete full course even if symptoms improve.',
        'Ibuprofen 400mg every 6 hours as needed for pain. Do not exceed 1200mg in 24 hours. Take with food.',
        'Metformin 500mg once daily with breakfast. Monitor blood glucose levels regularly.',
        'Lisinopril 10mg once daily. Check blood pressure weekly and report any dizziness.'
      ];
      
      const randomPrescription = prescriptions[Math.floor(Math.random() * prescriptions.length)];
      document.getElementById('prescription-text').value = randomPrescription;
      updatePrescriptionPreview();
      
      showNotification('Voice input captured successfully!', 'success');
    }, 3000);
  } else {
    btn.textContent = '🎤 Start Voice Input';
    btn.style.background = '';
    visualizer.innerHTML = '<div style="width: 50px; height: 50px; background: var(--cyan); border-radius: 50%; opacity: 0.5;"></div>';
  }
};

// Advanced Prescription System Functions
let currentPrescriptionList = [];
let selectedDrug = null;

/**
 * Advanced drug database for prescription system
 */
const advancedDrugDatabase = {
  "lisinopril": {
    name: "Lisinopril",
    class: "ACE Inhibitor",
    strengths: ["5mg", "10mg", "20mg", "40mg"],
    indications: ["Hypertension", "Heart Failure", "Post-MI"],
    contraindications: ["Pregnancy", "Angioedema", "Hyperkalemia"],
    sideEffects: ["Dry cough", "Hyperkalemia", "Hypotension"],
    interactions: ["NSAIDs", "Potassium supplements", "Diuretics"],
    dosage: { adult: "5-40mg daily", pediatric: "Not recommended" },
    cost: 15.50
  },
  "metformin": {
    name: "Metformin",
    class: "Biguanide",
    strengths: ["500mg", "850mg", "1000mg"],
    indications: ["Type 2 Diabetes", "PCOS", "Prediabetes"],
    contraindications: ["Kidney disease", "Liver disease", "Heart failure"],
    sideEffects: ["GI upset", "Lactic acidosis", "B12 deficiency"],
    interactions: ["Contrast dye", "Alcohol", "Corticosteroids"],
    dosage: { adult: "500-2000mg daily", pediatric: "500-2000mg daily (>10 years)" },
    cost: 8.25
  },
  "amoxicillin": {
    name: "Amoxicillin",
    class: "Penicillin Antibiotic",
    strengths: ["250mg", "500mg", "875mg"],
    indications: ["Bacterial infections", "Pneumonia", "UTI"],
    contraindications: ["Penicillin allergy", "Mononucleosis"],
    sideEffects: ["Allergic reactions", "Diarrhea", "Nausea"],
    interactions: ["Warfarin", "Birth control", "Methotrexate"],
    dosage: { adult: "250-875mg TID", pediatric: "20-40mg/kg/day divided" },
    cost: 12.75
  },
  "ibuprofen": {
    name: "Ibuprofen",
    class: "NSAID",
    strengths: ["200mg", "400mg", "600mg", "800mg"],
    indications: ["Pain", "Inflammation", "Fever"],
    contraindications: ["GI bleeding", "Kidney disease", "Heart disease"],
    sideEffects: ["GI upset", "Bleeding", "Hypertension"],
    interactions: ["Warfarin", "ACE inhibitors", "Lithium"],
    dosage: { adult: "200-800mg TID-QID", pediatric: "5-10mg/kg q6-8h" },
    cost: 6.50
  }
};

window.loadPatientProfile = function() {
  const patientId = document.getElementById('patient-select').value;
  const infoDiv = document.getElementById('patient-info');
  const allergyDiv = document.getElementById('allergy-alerts');
  
  if (!patientId) {
    infoDiv.innerHTML = '<em style="opacity: 0.7;">Select a patient to view their medical profile</em>';
    allergyDiv.innerHTML = '';
    return;
  }
  
  const patient = patients.find(p => p.id === patientId);
  
  infoDiv.innerHTML = `
    <div style="display: grid; gap: 0.8em;">
      <div style="display: flex; justify-content: space-between;">
        <strong style="color: var(--cyan);">${patient.name}</strong>
        <span style="font-size: 0.8em; opacity: 0.8;">ID: ${patient.id}</span>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5em; font-size: 0.9em;">
        <div><strong>Age:</strong> ${Math.floor(Math.random() * 50) + 25} years</div>
        <div><strong>Weight:</strong> ${Math.floor(Math.random() * 40) + 60} kg</div>
        <div><strong>Gender:</strong> ${Math.random() > 0.5 ? 'Male' : 'Female'}</div>
        <div><strong>Blood Type:</strong> ${['O+', 'A+', 'B+', 'AB+', 'O-'][Math.floor(Math.random() * 5)]}</div>
      </div>
      <div>
        <strong>Current Medications:</strong><br>
        ${patient.medications.map(med => `<span style="background: rgba(74,158,255,0.1); padding: 0.2em 0.5em; border-radius: 4px; margin: 0.2em; display: inline-block; font-size: 0.8em;">${med}</span>`).join('')}
      </div>
    </div>
  `;
  
  // Show allergy alerts
  if (patient.allergies.length > 0) {
    allergyDiv.innerHTML = `
      <div style="background: rgba(255,68,68,0.1); border: 1px solid #ff4444; border-radius: 8px; padding: 1em;">
        <h4 style="color: #ff4444; margin: 0 0 0.5em 0;">⚠️ ALLERGY ALERTS</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 0.3em;">
          ${patient.allergies.map(allergy => `
            <span style="background: #ff4444; color: white; padding: 0.2em 0.5em; border-radius: 12px; font-size: 0.8em; font-weight: bold;">
              ${allergy}
            </span>
          `).join('')}
        </div>
      </div>
    `;
  } else {
    allergyDiv.innerHTML = '';
  }
};

window.searchDrugDatabase = function() {
  const searchTerm = document.getElementById('drug-search').value.toLowerCase();
  const suggestionsDiv = document.getElementById('drug-suggestions');
  
  if (!searchTerm) {
    suggestionsDiv.innerHTML = '';
    return;
  }
  
  const matches = Object.keys(advancedDrugDatabase).filter(drug => 
    drug.toLowerCase().includes(searchTerm) || 
    advancedDrugDatabase[drug].name.toLowerCase().includes(searchTerm)
  );
  
  suggestionsDiv.innerHTML = matches.map(drugKey => {
    const drug = advancedDrugDatabase[drugKey];
    return `
      <div class="drug-suggestion" onclick="selectDrug('${drugKey}')" style="
        padding: 0.8em;
        background: rgba(74,158,255,0.1);
        border: 1px solid rgba(74,158,255,0.3);
        border-radius: 6px;
        margin: 0.3em 0;
        cursor: pointer;
        transition: all 0.3s;
      " onmouseover="this.style.background='rgba(74,158,255,0.2)'" 
         onmouseout="this.style.background='rgba(74,158,255,0.1)'">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <strong>${drug.name}</strong>
            <div style="font-size: 0.8em; opacity: 0.8;">${drug.class}</div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 0.8em; color: var(--green);">$${drug.cost}</div>
            <div style="font-size: 0.7em; opacity: 0.7;">${drug.strengths.join(', ')}</div>
          </div>
        </div>
      </div>
    `;
  }).join('');
};

window.selectDrug = function(drugKey) {
  selectedDrug = advancedDrugDatabase[drugKey];
  document.getElementById('drug-search').value = selectedDrug.name;
  document.getElementById('drug-suggestions').innerHTML = '';
  document.getElementById('medication-name').value = selectedDrug.name;
  
  // Display detailed drug information
  document.getElementById('selected-drug-info').innerHTML = `
    <div style="display: grid; gap: 0.8em;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <h4 style="margin: 0; color: var(--cyan);">${selectedDrug.name}</h4>
        <span style="background: rgba(82,196,26,0.2); color: var(--green); padding: 0.2em 0.6em; border-radius: 12px; font-size: 0.8em;">${selectedDrug.class}</span>
      </div>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5em; font-size: 0.85em;">
        <div><strong>Strengths:</strong> ${selectedDrug.strengths.join(', ')}</div>
        <div><strong>Est. Cost:</strong> <span style="color: var(--green);">$${selectedDrug.cost}</span></div>
      </div>
      
      <div style="font-size: 0.85em;">
        <strong>Indications:</strong> ${selectedDrug.indications.join(', ')}
      </div>
      
      <div style="background: rgba(255,170,0,0.1); padding: 0.5em; border-radius: 4px; font-size: 0.8em;">
        <strong>Common Side Effects:</strong> ${selectedDrug.sideEffects.join(', ')}
      </div>
      
      <div style="background: rgba(255,68,68,0.1); padding: 0.5em; border-radius: 4px; font-size: 0.8em;">
        <strong>⚠️ Contraindications:</strong> ${selectedDrug.contraindications.join(', ')}
      </div>
    </div>
  `;
  
  // Check for drug interactions with current medications
  checkDrugInteractions();
  updatePrescriptionPreview();
};

window.checkDrugInteractions = function() {
  const patientId = document.getElementById('patient-select').value;
  const warningsDiv = document.getElementById('interaction-warnings');
  
  if (!selectedDrug || !patientId) {
    warningsDiv.innerHTML = '';
    return;
  }
  
  const patient = patients.find(p => p.id === patientId);
  const interactions = [];
  
  // Check against current medications
  patient.medications.forEach(med => {
    selectedDrug.interactions.forEach(interaction => {
      if (med.toLowerCase().includes(interaction.toLowerCase()) || 
          interaction.toLowerCase().includes(med.toLowerCase())) {
        interactions.push(`${selectedDrug.name} may interact with ${med}`);
      }
    });
  });
  
  // Check against allergies
  patient.allergies.forEach(allergy => {
    if (selectedDrug.contraindications.some(contra => 
        contra.toLowerCase().includes(allergy.toLowerCase()))) {
      interactions.push(`⚠️ ALLERGY ALERT: Patient allergic to ${allergy}`);
    }
  });
  
  if (interactions.length > 0) {
    warningsDiv.innerHTML = `
      <div style="background: rgba(255,68,68,0.1); border: 1px solid #ff4444; border-radius: 8px; padding: 1em;">
        <h4 style="color: #ff4444; margin: 0 0 0.5em 0;">⚠️ DRUG INTERACTION WARNINGS</h4>
        ${interactions.map(warning => `
          <div style="margin: 0.3em 0; padding: 0.3em; background: rgba(255,68,68,0.1); border-radius: 4px; font-size: 0.9em;">
            ${warning}
          </div>
        `).join('')}
      </div>
    `;
  } else {
    warningsDiv.innerHTML = `
      <div style="background: rgba(82,196,26,0.1); border: 1px solid var(--green); border-radius: 8px; padding: 1em; text-align: center;">
        <span style="color: var(--green);">✅ No drug interactions detected</span>
      </div>
    `;
  }
};

window.updatePrescriptionPreview = function() {
  const text = document.getElementById('prescription-text').value;
  const preview = document.getElementById('prescription-preview');
  
  // Comprehensive medication database with interactions and side effects
  const medicationDB = {
    'amoxicillin': {
      type: 'Antibiotic',
      dosage: '500mg',
      frequency: 'three times daily',
      sideEffects: ['Nausea', 'Diarrhea', 'Rash'],
      interactions: ['Warfarin', 'Methotrexate'],
      contraindications: ['Penicillin allergy'],
      duration: '7-10 days'
    },
    'ibuprofen': {
      type: 'NSAID',
      dosage: '400mg',
      frequency: 'every 6-8 hours',
      sideEffects: ['Stomach upset', 'Dizziness', 'Headache'],
      interactions: ['Warfarin', 'ACE inhibitors', 'Lithium'],
      contraindications: ['Stomach ulcers', 'Kidney disease'],
      duration: 'as needed'
    },
    'metformin': {
      type: 'Antidiabetic',
      dosage: '500mg',
      frequency: 'twice daily',
      sideEffects: ['Nausea', 'Diarrhea', 'Metallic taste'],
      interactions: ['Alcohol', 'Contrast dyes'],
      contraindications: ['Kidney disease', 'Heart failure'],
      duration: 'ongoing'
    },
    'lisinopril': {
      type: 'ACE Inhibitor',
      dosage: '10mg',
      frequency: 'once daily',
      sideEffects: ['Dry cough', 'Dizziness', 'Hyperkalemia'],
      interactions: ['NSAIDs', 'Potassium supplements'],
      contraindications: ['Pregnancy', 'Angioedema'],
      duration: 'ongoing'
    },
    'atorvastatin': {
      type: 'Statin',
      dosage: '20mg',
      frequency: 'once daily',
      sideEffects: ['Muscle pain', 'Liver problems', 'Memory issues'],
      interactions: ['Warfarin', 'Cyclosporine'],
      contraindications: ['Liver disease', 'Pregnancy'],
      duration: 'ongoing'
    }
  };
  
  if (text.trim()) {
    // Enhanced parsing for better real-time feedback
    const words = text.toLowerCase().split(/\s+/);
    const dosagePattern = /(\d+(?:\.\d+)?)\s*(mg|mcg|g|ml|tablets?|capsules?)/i;
    const frequencyPattern = /(once|twice|three times?|four times?|daily|weekly|monthly|every \d+ hours?|bid|tid|qid|as needed)/i;
    
    const dosageMatch = text.match(dosagePattern);
    const frequencyMatch = text.match(frequencyPattern);
    
    // Smart medication detection
    let detectedMed = null;
    let medication = 'Unknown medication';
    
    for (let med in medicationDB) {
      if (text.toLowerCase().includes(med)) {
        detectedMed = medicationDB[med];
        medication = med.charAt(0).toUpperCase() + med.slice(1);
        break;
      }
    }
    
    // If no known medication, try to identify first word
    if (!detectedMed) {
      const lines = text.split('\n');
      for (let line of lines) {
        const firstWord = line.trim().split(' ')[0];
        if (firstWord && firstWord[0] === firstWord[0].toUpperCase() && firstWord.length > 2) {
          medication = firstWord;
          break;
        }
      }
    }
    
    const charCount = text.length;
    const wordCount = text.trim().split(/\s+/).length;
    
    // Get selected patient for interaction checking
    const patientId = document.getElementById('patient-select')?.value;
    const selectedPatient = patients.find(p => p.id === patientId);
    
    let interactionWarnings = [];
    let allergyWarnings = [];
    
    if (detectedMed && selectedPatient) {
      // Check for drug interactions
      selectedPatient.medications.forEach(existingMed => {
        if (detectedMed.interactions.some(interaction => 
          existingMed.toLowerCase().includes(interaction.toLowerCase()))) {
          interactionWarnings.push(existingMed);
        }
      });
      
      // Check for allergies
      selectedPatient.allergies.forEach(allergy => {
        if (detectedMed.contraindications.some(contra => 
          allergy.toLowerCase().includes(contra.toLowerCase()))) {
          allergyWarnings.push(allergy);
        }
      });
    }
    
    preview.innerHTML = `
      <div style="border-left: 3px solid var(--cyan); padding-left: 1em;">
        <h4 class="accent-cyan">Live Prescription Analysis</h4>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1em; margin: 0.5em 0; font-size: 0.9em;">
          <div><strong>Medication:</strong> ${medication}</div>
          <div><strong>Status:</strong> <span style="color: var(--green);">Analyzing...</span></div>
          ${dosageMatch ? `<div><strong>Detected Dosage:</strong> ${dosageMatch[0]}</div>` : '<div style="opacity: 0.6;">No dosage detected</div>'}
          ${frequencyMatch ? `<div><strong>Detected Frequency:</strong> ${frequencyMatch[0]}</div>` : '<div style="opacity: 0.6;">No frequency detected</div>'}
        </div>
        
        ${detectedMed ? `
          <div style="background: rgba(74,158,255,0.1); padding: 1em; border-radius: 8px; margin: 0.5em 0;">
            <h5 style="color: var(--cyan); margin: 0 0 0.5em 0;">Medication Information</h5>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5em; font-size: 0.85em;">
              <div><strong>Type:</strong> ${detectedMed.type}</div>
              <div><strong>Suggested Dosage:</strong> ${detectedMed.dosage}</div>
              <div><strong>Frequency:</strong> ${detectedMed.frequency}</div>
              <div><strong>Duration:</strong> ${detectedMed.duration}</div>
            </div>
            <div style="margin-top: 0.5em;">
              <strong>Common Side Effects:</strong> ${detectedMed.sideEffects.join(', ')}
            </div>
          </div>
        ` : ''}
        
        ${interactionWarnings.length > 0 ? `
          <div style="background: rgba(255,170,0,0.2); padding: 0.8em; border-radius: 6px; margin: 0.5em 0; border: 1px solid rgba(255,170,0,0.4);">
            <strong>⚠️ Drug Interaction Warning:</strong><br>
            May interact with: ${interactionWarnings.join(', ')}
          </div>
        ` : ''}
        
        ${allergyWarnings.length > 0 ? `
          <div style="background: rgba(255,68,68,0.2); padding: 0.8em; border-radius: 6px; margin: 0.5em 0; border: 1px solid rgba(255,68,68,0.4);">
            <strong>🚨 Allergy Alert:</strong><br>
            Patient allergic to: ${allergyWarnings.join(', ')}
          </div>
        ` : ''}
        
        <div style="background: rgba(74,158,255,0.1); padding: 0.8em; border-radius: 6px; margin: 0.5em 0;">
          <div style="font-size: 0.9em; margin-bottom: 0.5em;"><strong>Full Prescription:</strong></div>
          <div style="font-style: italic;">${text}</div>
        </div>
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.5em;">
          <small style="opacity: 0.7;">${wordCount} words, ${charCount} characters</small>
          <div style="display: flex; gap: 1em;">
            ${dosageMatch && frequencyMatch ? 
              '<span style="color: var(--green); font-size: 0.8em;">✓ Complete prescription</span>' : 
              '<span style="color: #ffaa00; font-size: 0.8em;">⚠ Add dosage and frequency</span>'
            }
            ${detectedMed ? '<span style="color: var(--cyan); font-size: 0.8em;">📊 Drug info available</span>' : ''}
          </div>
        </div>
      </div>
    `;
  } else {
    preview.innerHTML = `
      <div style="text-align: center; padding: 2em; opacity: 0.7;">
        <div style="font-size: 1.2em; margin-bottom: 0.5em;">💊 Smart Prescription Assistant</div>
        <p>Start typing to see:</p>
        <ul style="text-align: left; display: inline-block; font-size: 0.9em;">
          <li>Real-time medication analysis</li>
          <li>Drug interaction warnings</li>
          <li>Dosage suggestions</li>
          <li>Side effect information</li>
          <li>Allergy alerts</li>
        </ul>
      </div>
    `;
  }
};

window.updateSelectedPatient = function() {
  const patientId = document.getElementById('patient-select').value;
  const patientInfo = document.getElementById('patient-info');
  
  if (patientId) {
    const patient = patients.find(p => p.id === patientId);
    if (patient) {
      patientInfo.innerHTML = `
        <h4 class="accent-cyan">${patient.name}</h4>
        <div style="margin: 0.5em 0;">
          <strong>Allergies:</strong> ${patient.allergies.join(', ')}<br>
          <strong>Current Medications:</strong> ${patient.medications.join(', ')}<br>
          <strong>Last Visit:</strong> ${patient.history[0]?.date || 'N/A'}
        </div>
        <div style="margin-top: 1em; padding: 0.5em; background: rgba(0,255,255,0.1); border-radius: 6px;">
          <small>⚠️ Check for drug interactions before prescribing</small>
        </div>
      `;
    }
  } else {
    patientInfo.innerHTML = '<em style="opacity: 0.7;">Select a patient to view their information</em>';
  }
};

window.insertTemplate = function(type) {
  const templates = {
    antibiotic: 'Amoxicillin 500mg, take one capsule three times daily for 7 days. Complete full course even if symptoms improve.',
    painkiller: 'Ibuprofen 400mg, take one tablet every 6 hours as needed for pain. Do not exceed 1200mg in 24 hours.',
    chronic: 'Continue current medication regimen. Monitor symptoms and follow up in 3 months for evaluation.'
  };
  
  document.getElementById('prescription-text').value = templates[type] || '';
  updatePrescriptionPreview();
  showNotification(`${type} template inserted`, 'success');
};

window.savePrescription = function() {
  const patientId = document.getElementById('patient-select').value;
  const prescriptionText = document.getElementById('prescription-text').value;
  
  if (!patientId) {
    showNotification('Please select a patient', 'error');
    return;
  }
  
  if (!prescriptionText.trim()) {
    showNotification('Please enter prescription details', 'error');
    return;
  }
  
  // Get patient information
  const patient = patients.find(p => p.id === patientId);
  
  // Parse prescription details
  const dosagePattern = /(\d+(?:\.\d+)?)\s*(mg|mcg|g|ml|tablets?|capsules?)/i;
  const frequencyPattern = /(once|twice|three times?|four times?|daily|weekly|monthly|every \d+ hours?|bid|tid|qid|as needed)/i;
  
  const dosageMatch = prescriptionText.match(dosagePattern);
  const frequencyMatch = prescriptionText.match(frequencyPattern);
  
  // Try to identify medication name
  let medication = 'Medication';
  const lines = prescriptionText.split('\n');
  for (let line of lines) {
    const firstWord = line.trim().split(' ')[0];
    if (firstWord && firstWord[0] === firstWord[0].toUpperCase() && firstWord.length > 2) {
      medication = firstWord;
      break;
    }
  }
  
  // Create prescription record
  const prescription = {
    id: Date.now(),
    patientId: patientId,
    patientName: patient.name,
    medication: medication,
    dosage: dosageMatch ? dosageMatch[0] : 'As prescribed',
    frequency: frequencyMatch ? frequencyMatch[0] : 'As directed',
    fullText: prescriptionText,
    prescribedBy: 'Dr. Current User', // In a real app, this would be the logged-in doctor
    dateTime: new Date().toLocaleString(),
    status: 'Active'
  };
  
  // Store in localStorage (simulating database)
  let storedPrescriptions = JSON.parse(localStorage.getItem('prescriptions') || '[]');
  storedPrescriptions.unshift(prescription); // Add to beginning of array
  localStorage.setItem('prescriptions', JSON.stringify(storedPrescriptions));
  
  // Display the saved prescription
  displayRecentPrescriptions();
  
  // Clear form
  document.getElementById('prescription-text').value = '';
  document.getElementById('patient-select').value = '';
  document.getElementById('patient-info').innerHTML = '<em style="opacity: 0.7;">Select a patient to view their information</em>';
  document.getElementById('prescription-preview').innerHTML = `
    <div style="text-align: center; padding: 2em; opacity: 0.7;">
      <div style="font-size: 1.2em; margin-bottom: 0.5em;">💊 Smart Prescription Assistant</div>
      <p>Start typing to see:</p>
      <ul style="text-align: left; display: inline-block; font-size: 0.9em;">
        <li>Real-time medication analysis</li>
        <li>Drug interaction warnings</li>
        <li>Dosage suggestions</li>
        <li>Side effect information</li>
        <li>Allergy alerts</li>
      </ul>
    </div>
  `;
  
  // Success notification
  showNotification(`✅ Prescription saved for ${patient.name}!`, 'success');
  
  // Show success modal with prescription details
  showModal(`
    <div style="text-align: center;">
      <h3 class="accent-green">✅ Prescription Saved Successfully!</h3>
      <div style="background: rgba(82,196,26,0.1); padding: 1.5em; border-radius: 8px; margin: 1em 0; text-align: left;">
        <h4 style="color: var(--cyan); margin: 0 0 1em 0;">Prescription Details:</h4>
        <div style="display: grid; gap: 0.5em;">
          <div><strong>Patient:</strong> ${patient.name}</div>
          <div><strong>Medication:</strong> ${medication}</div>
          <div><strong>Dosage:</strong> ${prescription.dosage}</div>
          <div><strong>Frequency:</strong> ${prescription.frequency}</div>
          <div><strong>Prescribed by:</strong> ${prescription.prescribedBy}</div>
          <div><strong>Date & Time:</strong> ${prescription.dateTime}</div>
        </div>
        <div style="margin-top: 1em; padding: 1em; background: rgba(74,158,255,0.1); border-radius: 6px;">
          <strong>Full Prescription:</strong><br>
          <em>"${prescriptionText}"</em>
        </div>
      </div>
      <div style="margin-top: 1em;">
        <button class="btn" onclick="closeModal(); navigate('prescriptions');">View All Prescriptions</button>
      </div>
    </div>
  `, 'Prescription Saved');
};

/**
 * Displays the recent prescriptions in the prescription output section
 */
function displayRecentPrescriptions() {
  const storedPrescriptions = JSON.parse(localStorage.getItem('prescriptions') || '[]');
  const outputContainer = document.getElementById('prescription-output');
  
  if (!outputContainer) return;
  
  if (storedPrescriptions.length === 0) {
    outputContainer.innerHTML = `
      <div style="text-align: center; padding: 1.5em; opacity: 0.7;">
        <div style="font-size: 1.1em; margin-bottom: 0.5em;">📋 No prescriptions yet</div>
        <p style="font-size: 0.9em;">Prescriptions will appear here after you save them</p>
      </div>
    `;
    return;
  }
  
  // Show recent prescriptions (latest 3)
  const recentPrescriptions = storedPrescriptions.slice(0, 3);
  
  outputContainer.innerHTML = `
    <div class="recent-prescriptions">
      ${recentPrescriptions.map(prescription => `
        <div class="prescription-card" style="
          background: rgba(74,158,255,0.1);
          border: 1px solid rgba(74,158,255,0.3);
          border-radius: 8px;
          padding: 1em;
          margin-bottom: 1em;
          position: relative;
        ">
          <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.8em;">
            <div>
              <h4 style="margin: 0; color: var(--cyan);">${prescription.patientName}</h4>
              <div style="font-size: 0.8em; opacity: 0.8;">${prescription.dateTime}</div>
            </div>
            <div style="
              background: rgba(82,196,26,0.2);
              color: var(--green);
              padding: 0.2em 0.6em;
              border-radius: 12px;
              font-size: 0.7em;
              font-weight: bold;
            ">${prescription.status}</div>
          </div>
          
          <div style="display: grid; gap: 0.4em; margin-bottom: 0.8em;">
            <div><strong>💊 Medication:</strong> ${prescription.medication}</div>
            <div><strong>📏 Dosage:</strong> ${prescription.dosage}</div>
            <div><strong>⏰ Frequency:</strong> ${prescription.frequency}</div>
            <div><strong>👨‍⚕️ Prescribed by:</strong> ${prescription.prescribedBy}</div>
          </div>
          
          <div style="
            background: rgba(0,0,0,0.2);
            padding: 0.8em;
            border-radius: 6px;
            margin-top: 0.8em;
            border-left: 3px solid var(--cyan);
          ">
            <strong style="color: var(--cyan);">Full Prescription:</strong><br>
            <span style="font-style: italic; font-size: 0.9em;">"${prescription.fullText}"</span>
          </div>
        </div>
      `).join('')}
      
      ${storedPrescriptions.length > 3 ? `
        <div style="text-align: center; margin-top: 1em;">
          <button class="btn" onclick="viewAllPrescriptions()" style="
            background: rgba(74,158,255,0.2);
            border: 1px solid var(--cyan);
            color: var(--cyan);
            padding: 0.5em 1em;
            border-radius: 6px;
            cursor: pointer;
          ">
            View All ${storedPrescriptions.length} Prescriptions →
          </button>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * View all prescriptions function
 */
window.viewAllPrescriptions = function() {
  showModal(`
    <div>
      <h3>All Prescriptions</h3>
      <div id="all-prescriptions-list" style="max-height: 400px; overflow-y: auto;">
        ${JSON.parse(localStorage.getItem('prescriptions') || '[]').map(prescription => `
          <div style="background: rgba(74,158,255,0.1); padding: 1em; margin-bottom: 1em; border-radius: 6px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5em;">
              <strong>${prescription.patientName}</strong>
              <span style="font-size: 0.8em; opacity: 0.8;">${prescription.dateTime}</span>
            </div>
            <div><strong>Medication:</strong> ${prescription.medication}</div>
            <div><strong>Dosage:</strong> ${prescription.dosage}</div>
            <div><strong>Frequency:</strong> ${prescription.frequency}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `, 'All Prescriptions');
};

// Symptom Checker Interactive Functions
window.selectBodyPart = function(part) {
  const symptomsDiv = document.getElementById('selected-symptoms');
  const symptoms = {
    head: ['Headache', 'Dizziness', 'Vision problems', 'Confusion'],
    chest: ['Chest pain', 'Shortness of breath', 'Palpitations', 'Cough'],
    abdomen: ['Abdominal pain', 'Nausea', 'Bloating', 'Digestive issues'],
    'left-arm': ['Left arm pain', 'Numbness', 'Weakness', 'Tingling'],
    'right-arm': ['Right arm pain', 'Numbness', 'Weakness', 'Tingling'],
    'left-leg': ['Left leg pain', 'Swelling', 'Cramping', 'Weakness'],
    'right-leg': ['Right leg pain', 'Swelling', 'Cramping', 'Weakness']
  };
  
  // Add visual feedback to clicked body part
  document.querySelectorAll('.body-part').forEach(el => {
    el.setAttribute('fill', 'rgba(0,255,255,0.2)');
    el.setAttribute('stroke', 'var(--cyan)');
  });
  
  event.target.setAttribute('fill', 'rgba(57,255,20,0.3)');
  event.target.setAttribute('stroke', 'var(--green)');
  
  // Add to selected symptoms
  if (!selectedSymptoms.includes(part)) {
    selectedSymptoms.push(part);
  }
  
  updateSymptomsDisplay();
  showNotification(`${part.replace('-', ' ')} selected`, 'success');
};

window.updateSymptomsDisplay = function() {
  const symptomsDiv = document.getElementById('selected-symptoms');
  const customSymptoms = document.getElementById('custom-symptoms')?.value || '';
  
  let content = '';
  
  if (selectedSymptoms.length > 0) {
    content += '<h4 class="accent-cyan">Selected Body Parts:</h4>';
    content += selectedSymptoms.map(symptom => 
      `<span style="display: inline-block; background: rgba(74,158,255,0.2); padding: 0.3em 0.8em; margin: 0.2em; border-radius: 15px; font-size: 0.9em; border: 1px solid rgba(74,158,255,0.3);">${symptom.replace('-', ' ')}</span>`
    ).join('');
  }
  
  if (customSymptoms.trim()) {
    const wordCount = customSymptoms.trim().split(/\s+/).length;
    const charCount = customSymptoms.length;
    
    // Highlight potential medical terms
    const medicalTerms = ['pain', 'ache', 'fever', 'nausea', 'headache', 'dizzy', 'tired', 'fatigue', 'cough', 'shortness', 'breathing'];
    let highlightedSymptoms = customSymptoms;
    medicalTerms.forEach(term => {
      const regex = new RegExp(`\\b${term}\\b`, 'gi');
      highlightedSymptoms = highlightedSymptoms.replace(regex, `<span style="background: rgba(74,158,255,0.3); padding: 0.1em 0.3em; border-radius: 3px;">$&</span>`);
    });
    
    content += '<h4 class="accent-green" style="margin-top: 1em;">Your Symptoms:</h4>';
    content += `
      <div style="background: rgba(82,196,26,0.1); padding: 0.8em; border-radius: 8px; border: 1px solid rgba(82,196,26,0.2);">
        <div style="margin-bottom: 0.5em;">${highlightedSymptoms}</div>
        <div style="font-size: 0.8em; opacity: 0.7; display: flex; justify-content: space-between;">
          <span>${wordCount} words, ${charCount} characters</span>
          <span style="color: var(--cyan);">Analyzing symptoms...</span>
        </div>
      </div>
    `;
  }
  
  if (painLevel > 5) {
    content += `<div style="margin-top: 1em; padding: 0.8em; background: rgba(255,170,0,0.2); border-radius: 6px; border: 1px solid rgba(255,170,0,0.3);">
      <strong>⚠️ High Pain Level:</strong> ${painLevel}/10 - This may require immediate attention
    </div>`;
  }
  
  if (!content) {
    content = `
      <div style="text-align: center; padding: 2em; opacity: 0.7;">
        <p>Click body parts above or describe your symptoms below</p>
        <p style="font-size: 0.9em;">Real-time analysis will appear as you type</p>
      </div>
    `;
  }
  
  symptomsDiv.innerHTML = content;
};

window.updateSymptomsList = function() {
  updateSymptomsDisplay();
};

window.updatePainLevel = function() {
  painLevel = document.getElementById('pain-level').value;
  const display = document.getElementById('pain-display');
  display.textContent = painLevel;
  
  // Change color based on pain level
  if (painLevel <= 3) {
    display.className = 'accent-green';
  } else if (painLevel <= 6) {
    display.className = 'accent-cyan';
  } else {
    display.style.color = '#ff4444';
  }
  
  updateSymptomsDisplay();
};

window.updateDuration = function() {
  symptomDuration = document.getElementById('symptom-duration').value;
};

window.analyzeSymptoms = function() {
  const customSymptoms = document.getElementById('custom-symptoms').value;
  
  if (selectedSymptoms.length === 0 && !customSymptoms.trim()) {
    showNotification('Please select body parts or describe symptoms', 'error');
    return;
  }
  
  const resultsDiv = document.getElementById('diagnosis-results');
  const contentDiv = document.getElementById('diagnosis-content');
  
  // Advanced symptom analysis database
  const symptomKeywords = {
    'fever': { weight: 3, conditions: ['viral infection', 'bacterial infection', 'flu'] },
    'headache': { weight: 2, conditions: ['tension headache', 'migraine', 'stress'] },
    'cough': { weight: 3, conditions: ['respiratory infection', 'bronchitis', 'pneumonia'] },
    'nausea': { weight: 2, conditions: ['gastroenteritis', 'food poisoning', 'migraine'] },
    'pain': { weight: 2, conditions: ['injury', 'inflammation', 'stress'] },
    'fatigue': { weight: 2, conditions: ['viral infection', 'anemia', 'depression'] },
    'shortness': { weight: 3, conditions: ['asthma', 'heart condition', 'anxiety'] },
    'chest': { weight: 4, conditions: ['heart condition', 'respiratory issue', 'anxiety'] },
    'dizzy': { weight: 2, conditions: ['low blood pressure', 'dehydration', 'inner ear'] }
  };
  
  const conditionsDB = {
    'viral infection': {
      description: 'Common viral respiratory infection',
      severity: 'mild',
      treatment: 'Rest, fluids, over-the-counter medications',
      duration: '5-10 days',
      urgency: 'low',
      symptoms: ['fever', 'cough', 'fatigue', 'body aches']
    },
    'bacterial infection': {
      description: 'Bacterial respiratory or systemic infection',
      severity: 'moderate',
      treatment: 'Antibiotics, rest, monitoring',
      duration: '7-14 days with treatment',
      urgency: 'medium',
      symptoms: ['high fever', 'persistent cough', 'yellow/green sputum']
    },
    'migraine': {
      description: 'Severe headache with associated symptoms',
      severity: 'moderate',
      treatment: 'Triptans, rest in dark room, hydration',
      duration: '4-72 hours',
      urgency: 'medium',
      symptoms: ['severe headache', 'nausea', 'light sensitivity']
    },
    'asthma': {
      description: 'Respiratory condition with airway inflammation',
      severity: 'moderate',
      treatment: 'Bronchodilators, anti-inflammatory medications',
      duration: 'chronic condition',
      urgency: 'high',
      symptoms: ['shortness of breath', 'wheezing', 'chest tightness']
    },
    'anxiety': {
      description: 'Psychological condition affecting physical symptoms',
      severity: 'mild-moderate',
      treatment: 'Therapy, relaxation techniques, medication if needed',
      duration: 'variable',
      urgency: 'medium',
      symptoms: ['chest pain', 'shortness of breath', 'dizziness', 'fatigue']
    }
  };
  
  // Simulate AI analysis with loading
  showNotification('Advanced AI analyzing symptoms...', 'success');
  contentDiv.innerHTML = `
    <div style="text-align: center; padding: 2em;">
      <div style="font-size: 1.2em; margin-bottom: 1em;">🤖 AI Analysis in Progress</div>
      <div style="width: 100%; background: rgba(74,158,255,0.2); height: 6px; border-radius: 3px; overflow: hidden;">
        <div style="width: 0%; height: 100%; background: var(--cyan); border-radius: 3px; animation: loading 3s ease-in-out;" id="progress-bar"></div>
      </div>
      <div style="margin-top: 1em; opacity: 0.8;">
        Processing symptoms, cross-referencing medical database...
      </div>
    </div>
  `;
  
  // Add loading animation CSS
  const style = document.createElement('style');
  style.textContent = `
    @keyframes loading {
      0% { width: 0%; }
      50% { width: 60%; }
      100% { width: 100%; }
    }
  `;
  document.head.appendChild(style);
  
  setTimeout(() => {
    // Analyze symptoms
    const allSymptoms = [...selectedSymptoms, ...customSymptoms.toLowerCase().split(/\s+/)];
    const conditionScores = {};
    
    // Score conditions based on symptoms
    allSymptoms.forEach(symptom => {
      Object.keys(symptomKeywords).forEach(keyword => {
        if (symptom.includes(keyword)) {
          const { weight, conditions } = symptomKeywords[keyword];
          conditions.forEach(condition => {
            conditionScores[condition] = (conditionScores[condition] || 0) + weight;
          });
        }
      });
    });
    
    // Convert to conditions with confidence scores
    const possibleConditions = Object.entries(conditionScores)
      .map(([condition, score]) => ({
        name: condition,
        confidence: Math.min(95, 40 + score * 15),
        data: conditionsDB[condition] || {
          description: 'Condition requiring medical evaluation',
          severity: 'unknown',
          treatment: 'Consult healthcare provider',
          duration: 'variable',
          urgency: 'medium'
        }
      }))
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 4);
    
    // Add default conditions if none detected
    if (possibleConditions.length === 0) {
      possibleConditions.push(
        { name: 'General malaise', confidence: 60, data: { description: 'Non-specific symptoms', severity: 'mild', treatment: 'Rest and observation', duration: 'variable', urgency: 'low' } },
        { name: 'Stress-related symptoms', confidence: 45, data: { description: 'Physical manifestation of stress', severity: 'mild', treatment: 'Stress management, rest', duration: 'variable', urgency: 'low' } }
      );
    }
    
    const highestConfidence = possibleConditions[0]?.confidence || 0;
    const urgentConditions = possibleConditions.filter(c => c.data.urgency === 'high');
    
    contentDiv.innerHTML = `
      <div style="margin: 1em 0;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1em;">
          <h4 class="accent-cyan">🤖 AI Diagnostic Analysis</h4>
          <div style="font-size: 0.9em; opacity: 0.8;">
            Analyzed ${allSymptoms.length} symptoms
          </div>
        </div>
        
        ${urgentConditions.length > 0 ? `
          <div style="background: rgba(255,68,68,0.2); padding: 1em; border-radius: 8px; margin-bottom: 1em; border: 1px solid rgba(255,68,68,0.4);">
            <strong>🚨 Urgent Medical Attention Recommended</strong><br>
            <small>High-priority conditions detected. Consider immediate medical consultation.</small>
          </div>
        ` : ''}
        
        <div style="background: rgba(74,158,255,0.1); padding: 1em; border-radius: 8px; margin-bottom: 1em;">
          <h5 style="margin: 0 0 0.5em 0; color: var(--cyan);">Symptom Summary</h5>
          <div style="display: flex; flex-wrap: wrap; gap: 0.5em;">
            ${allSymptoms.filter(s => s.length > 2).map(symptom => 
              `<span style="background: rgba(74,158,255,0.3); padding: 0.2em 0.6em; border-radius: 12px; font-size: 0.85em;">${symptom}</span>`
            ).join('')}
          </div>
        </div>
        
        <h5 class="accent-green">Possible Conditions (by probability):</h5>
        ${possibleConditions.map((condition, index) => {
          const confidenceColor = condition.confidence >= 70 ? 'var(--green)' : 
                                  condition.confidence >= 50 ? '#ffaa00' : '#888';
          const severityColor = condition.data.severity === 'mild' ? 'var(--green)' :
                                condition.data.severity === 'moderate' ? '#ffaa00' : '#ff4444';
          
          return `
            <div class="stat-card" style="margin: 0.8em 0; cursor: pointer; border-left: 3px solid ${confidenceColor};" onclick="showConditionDetails('${condition.name}', ${JSON.stringify(condition.data).replace(/"/g, '&quot;')})">
              <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div style="flex: 1;">
                  <div style="display: flex; align-items: center; gap: 0.5em; margin-bottom: 0.3em;">
                    <strong style="color: ${confidenceColor};">${index + 1}. ${condition.name.charAt(0).toUpperCase() + condition.name.slice(1)}</strong>
                    <span style="background: ${severityColor}; color: white; padding: 0.1em 0.4em; border-radius: 8px; font-size: 0.7em;">
                      ${condition.data.severity.toUpperCase()}
                    </span>
                  </div>
                  <div style="font-size: 0.85em; opacity: 0.9; margin-bottom: 0.3em;">
                    ${condition.data.description}
                  </div>
                  <div style="font-size: 0.8em; opacity: 0.8;">
                    <span style="color: var(--cyan);">Treatment:</span> ${condition.data.treatment}
                  </div>
                </div>
                <div style="text-align: right; margin-left: 1em;">
                  <div style="color: ${confidenceColor}; font-size: 1.3em; font-weight: bold;">
                    ${condition.confidence}%
                  </div>
                  <div style="font-size: 0.7em; opacity: 0.7;">
                    confidence
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
        
        <div style="margin-top: 1.5em; padding: 1em; background: rgba(82,196,26,0.1); border-radius: 8px; border: 1px solid rgba(82,196,26,0.3);">
          <h4 class="accent-green">📋 Recommended Actions:</h4>
          <ul style="margin: 0.5em 0; padding-left: 1.5em;">
            ${highestConfidence >= 70 ? 
              `<li>High confidence diagnosis - follow specific treatment recommendations</li>` :
              `<li>Multiple possible conditions - consider comprehensive evaluation</li>`
            }
            ${urgentConditions.length > 0 ? 
              `<li><strong>Seek immediate medical attention</strong> for urgent symptoms</li>` :
              `<li>Monitor symptoms and follow up if they worsen or persist</li>`
            }
            <li>Keep track of symptom progression and new developments</li>
            <li>Consider lifestyle factors that may be contributing</li>
          </ul>
          
          <div style="display: flex; gap: 1em; margin-top: 1em;">
            <button class="btn" onclick="bookFollowupAppointment()" style="flex: 1;">Schedule Follow-up</button>
            <button class="btn" onclick="getSecondOpinion()" style="flex: 1;">Get Second Opinion</button>
            <button class="btn" onclick="exportDiagnosis()" style="flex: 1;">Export Report</button>
          </div>
        </div>
      </div>
    `;
    
    resultsDiv.style.display = 'block';
    showNotification('AI analysis complete! Review recommendations above.', 'success');
  }, 3000);
};

// Export diagnosis function
window.exportDiagnosis = function() {
  showNotification('Diagnosis report exported to patient records', 'success');
};

// Lab Results Interactive Functions
window.showLabChart = function(type) {
  // Update button states
  document.querySelectorAll('.chart-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.chart === type) {
      btn.classList.add('active');
    }
  });
  
  const charts = {
    cbc: {
      title: 'Complete Blood Count',
      data: [
        { name: 'Hemoglobin', value: 14.2, unit: 'g/dL', normal: '12.0-15.5' },
        { name: 'Hematocrit', value: 42, unit: '%', normal: '37-47' },
        { name: 'WBC', value: 7.5, unit: 'K/μL', normal: '4.0-11.0' },
        { name: 'Platelets', value: 350, unit: 'K/μL', normal: '150-450' }
      ]
    },
    lipid: {
      title: 'Lipid Panel',
      data: [
        { name: 'Total Cholesterol', value: 210, unit: 'mg/dL', normal: '<200' },
        { name: 'HDL', value: 45, unit: 'mg/dL', normal: '>40' },
        { name: 'LDL', value: 130, unit: 'mg/dL', normal: '<100' },
        { name: 'Triglycerides', value: 180, unit: 'mg/dL', normal: '<150' }
      ]
    },
    glucose: {
      title: 'Glucose Tests',
      data: [
        { name: 'Fasting Glucose', value: 110, unit: 'mg/dL', normal: '70-100' },
        { name: 'HbA1c', value: 6.2, unit: '%', normal: '<5.7' },
        { name: '2hr Post-meal', value: 145, unit: 'mg/dL', normal: '<140' }
      ]
    },
    thyroid: {
      title: 'Thyroid Function',
      data: [
        { name: 'TSH', value: 2.1, unit: 'mIU/L', normal: '0.4-4.0' },
        { name: 'Free T4', value: 1.2, unit: 'ng/dL', normal: '0.8-1.8' },
        { name: 'Free T3', value: 3.1, unit: 'pg/mL', normal: '2.3-4.2' }
      ]
    }
  };
  
  const chart = charts[type];
  const chartDisplay = document.getElementById('chart-display');
  const chartInfo = document.getElementById('chart-info');
  
  // Create interactive chart
  const maxValue = Math.max(...chart.data.map(d => d.value));
  const bars = chart.data.map((item, index) => {
    const height = (item.value / maxValue) * 80;
    const isAbnormal = isValueAbnormal(item.value, item.normal);
    const color = isAbnormal ? '#ff4444' : 'var(--cyan)';
    
    return `
      <div style="display: flex; flex-direction: column; align-items: center; cursor: pointer;" onclick="showTestDetails('${item.name}', ${item.value}, '${item.unit}', '${item.normal}')">
        <div style="height: ${height}%; width: 30px; background: ${color}; border-radius: 4px; margin: 2px; transition: all 0.3s;" 
             onmouseover="this.style.filter='brightness(1.2)'" 
             onmouseout="this.style.filter='brightness(1)'"></div>
        <small style="writing-mode: vertical-rl; margin-top: 5px;">${item.name}</small>
      </div>
    `;
  }).join('');
  
  chartDisplay.innerHTML = `
    <div style="display: flex; align-items: end; height: 100%; justify-content: space-around;">
      ${bars}
    </div>
  `;
  
  chartInfo.innerHTML = `
    <p><strong>${chart.title}:</strong> Click on bars for detailed information</p>
    <p style="font-size: 0.9em; opacity: 0.8;">Normal values are shown in cyan, abnormal in red</p>
  `;
};

// Additional interactive functions for enhanced user experience
window.isValueAbnormal = function(value, normalRange) {
  if (normalRange.includes('<')) {
    const max = parseFloat(normalRange.replace('<', ''));
    return value >= max;
  } else if (normalRange.includes('>')) {
    const min = parseFloat(normalRange.replace('>', ''));
    return value <= min;
  } else if (normalRange.includes('-')) {
    const [min, max] = normalRange.split('-').map(v => parseFloat(v));
    return value < min || value > max;
  }
  return false;
};

window.showConditionDetails = function(conditionName) {
  showModal(`
    <h3 class="accent-cyan">${conditionName}</h3>
    <p>Detailed information about ${conditionName} and recommended treatment options.</p>
    <div style="margin: 1em 0;">
      <button class="btn" onclick="bookFollowupAppointment()">Book Consultation</button>
    </div>
  `, 'Condition Details');
};

window.bookFollowupAppointment = function() {
  showNotification('Redirecting to appointment booking...', 'success');
  setTimeout(() => navigate('appointments'), 1000);
};

window.getSecondOpinion = function() {
  showNotification('Connecting you with another healthcare provider...', 'success');
};

window.showTestDetails = function(testName, value, unit, normalRange) {
  const isAbnormal = isValueAbnormal(value, normalRange);
  const status = isAbnormal ? 'Abnormal' : 'Normal';
  const statusColor = isAbnormal ? '#ff4444' : 'var(--green)';
  
  showModal(`
    <div style="text-align: center;">
      <h3 class="accent-cyan">${testName}</h3>
      <div style="margin: 1em 0;">
        <div style="font-size: 2em; font-weight: bold; color: ${statusColor};">
          ${value} ${unit}
        </div>
        <div style="margin: 0.5em 0;">
          <span style="color: ${statusColor}; font-weight: bold;">${status}</span>
        </div>
        <div style="opacity: 0.8;">
          Normal Range: ${normalRange}
        </div>
      </div>
      ${isAbnormal ? `
        <div style="margin: 1em 0; padding: 1em; background: rgba(255, 68, 68, 0.1); border-radius: 8px;">
          <p style="color: #ff4444; font-weight: bold;">⚠️ This value is outside the normal range</p>
          <p style="font-size: 0.9em;">Consider consulting with your healthcare provider</p>
        </div>
      ` : `
        <div style="margin: 1em 0; padding: 1em; background: rgba(57, 255, 20, 0.1); border-radius: 8px;">
          <p style="color: var(--green); font-weight: bold;">✓ This value is within normal range</p>
        </div>
      `}
      <div style="margin-top: 1em;">
        <button class="btn" onclick="showConditionDetails('${testName}')">Learn More</button>
        <button class="btn" onclick="bookFollowupAppointment()" style="margin-left: 1em;">Schedule Follow-up</button>
      </div>
    </div>
  `, 'Test Details');
};

window.filterLabResults = function() {
  const searchTerm = document.getElementById('lab-search')?.value.toLowerCase() || '';
  const tableBody = document.getElementById('lab-table-body');
  
  if (!tableBody) return;
  
  // Sample lab data for filtering
  const labData = [
    { test: 'Hemoglobin', result: '14.2 g/dL', range: '12.0-15.5', status: 'Normal', date: 'Sep 1, 2025' },
    { test: 'Glucose', result: '110 mg/dL', range: '70-100', status: 'Borderline', date: 'Sep 1, 2025' },
    { test: 'Cholesterol', result: '210 mg/dL', range: '<200', status: 'High', date: 'Aug 15, 2025' },
    { test: 'WBC Count', result: '7.5 K/μL', range: '4.0-11.0', status: 'Normal', date: 'Sep 1, 2025' },
    { test: 'Creatinine', result: '1.1 mg/dL', range: '0.6-1.2', status: 'Normal', date: 'Aug 30, 2025' },
    { test: 'TSH', result: '2.1 mIU/L', range: '0.4-4.0', status: 'Normal', date: 'Aug 28, 2025' }
  ];
  
  const filteredData = labData.filter(item => 
    item.test.toLowerCase().includes(searchTerm) ||
    item.result.toLowerCase().includes(searchTerm) ||
    item.status.toLowerCase().includes(searchTerm) ||
    item.date.toLowerCase().includes(searchTerm)
  );
  
  if (filteredData.length === 0 && searchTerm) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 2em; opacity: 0.7;">
          No results found for "${searchTerm}"
          <br><small>Try searching for test names, values, or dates</small>
        </td>
      </tr>
    `;
  } else {
    tableBody.innerHTML = filteredData.map(item => {
      const statusColor = item.status === 'Normal' ? 'var(--green)' : 
                         item.status === 'Borderline' ? '#ffaa00' : '#ff4444';
      
      // Highlight search term in results
      const highlightTerm = (text) => {
        if (!searchTerm) return text;
        const regex = new RegExp(`(${searchTerm})`, 'gi');
        return text.replace(regex, '<mark style="background: rgba(74,158,255,0.3); padding: 0.1em 0.2em; border-radius: 2px;">$1</mark>');
      };
      
      return `
        <tr onclick="showTestDetails('${item.test}', '${item.result}', '${item.range}', '${item.status}')" style="cursor: pointer;">
          <td>${highlightTerm(item.test)}</td>
          <td>${highlightTerm(item.result)}</td>
          <td>${item.range}</td>
          <td><span style="color: ${statusColor};">${item.status}</span></td>
          <td>${highlightTerm(item.date)}</td>
        </tr>
      `;
    }).join('');
  }
  
  // Show search feedback
  const searchInput = document.getElementById('lab-search');
  if (searchInput && searchTerm) {
    searchInput.style.borderColor = filteredData.length > 0 ? 'var(--green)' : '#ffaa00';
  }
};

export function getVitalsContent() {
  return `
    <div style="padding: 2em;">
      <div class="glass-card" style="padding: 2em;">
        <h2 class="accent-cyan">Vitals Recording & Monitoring</h2>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2em; margin-top: 2em;">
          <div class="glass-card" style="padding: 1.5em;">
            <h3 class="accent-green">Record New Vitals</h3>
            <form id="vitals-form">
              <div class="form-group">
                <label class="form-label">Patient</label>
                <select id="vitals-patient" style="width: 100%;" onchange="loadPatientVitals()">
                  <option value="">Select Patient...</option>
                  ${patients.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
                </select>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1em;">
                <div class="form-group">
                  <label class="form-label">Heart Rate (BPM)</label>
                  <input type="number" id="heart-rate" placeholder="78" style="width: 100%;" oninput="updateVitalsPreview()">
                  <div class="vital-indicator" id="hr-indicator"></div>
                </div>
                <div class="form-group">
                  <label class="form-label">Blood Pressure</label>
                  <input type="text" id="blood-pressure" placeholder="120/80" style="width: 100%;" oninput="updateVitalsPreview()">
                  <div class="vital-indicator" id="bp-indicator"></div>
                </div>
                <div class="form-group">
                  <label class="form-label">Temperature (°C)</label>
                  <input type="number" id="temperature" step="0.1" placeholder="36.7" style="width: 100%;" oninput="updateVitalsPreview()">
                  <div class="vital-indicator" id="temp-indicator"></div>
                </div>
                <div class="form-group">
                  <label class="form-label">SpO2 (%)</label>
                  <input type="number" id="spo2" placeholder="98" style="width: 100%;" oninput="updateVitalsPreview()">
                  <div class="vital-indicator" id="spo2-indicator"></div>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Additional Notes</label>
                <textarea id="vitals-notes" placeholder="Any additional observations..." style="width: 100%; height: 60px;" oninput="updateVitalsPreview()"></textarea>
              </div>
              <button type="button" class="btn" onclick="saveVitals()" style="width: 100%; margin-top: 1em;">💾 Save Vitals</button>
            </form>
          </div>
          
          <div>
            <div class="glass-card" style="padding: 1.5em; margin-bottom: 1em;">
              <h3 class="accent-cyan">Live Preview</h3>
              <div id="vitals-preview" style="background: var(--glass-bg); padding: 1em; border-radius: 8px; min-height: 150px;">
                <em style="opacity: 0.7;">Enter vitals to see live preview...</em>
              </div>
            </div>
            
            <div class="glass-card" style="padding: 1.5em;">
              <h3 class="accent-cyan">Recent Vitals</h3>
              <div id="recent-vitals" style="max-height: 300px; overflow-y: auto;">
                ${patients.slice(0, 3).map(patient => `
                  <div class="stat-card" style="margin: 0.5em 0; cursor: pointer;" onclick="viewVitalsHistory('${patient.id}')">
                    <h4 class="accent-green">${patient.name}</h4>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5em; font-size: 0.9em;">
                      <div>HR: ${patient.vitals.hr}</div>
                      <div>BP: ${patient.vitals.bp}</div>
                      <div>Temp: ${patient.vitals.temp}°C</div>
                      <div>SpO2: ${patient.vitals.spo2}%</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
            
            <!-- Recorded Vitals Output -->
            <div class="glass-card" style="padding: 1.5em; margin-top: 1em;">
              <h3 class="accent-cyan">Recorded Vitals</h3>
              <div id="vitals-output">
                <div style="text-align: center; padding: 1.5em; opacity: 0.7;">
                  <div style="font-size: 1.1em; margin-bottom: 0.5em;">📊 No vitals recorded yet</div>
                  <p style="font-size: 0.9em;">Vitals will appear here after recording</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function getMedicationsContent() {
  return `
    <div style="padding: 2em;">
      <div class="glass-card" style="padding: 2em;">
        <h2 class="accent-cyan">Medication Administration</h2>
        <div class="dashboard-grid" style="margin-top: 2em;">
          <div class="stat-card">
            <h3 class="accent-green">Due Now</h3>
            <div style="font-size: 2em; font-weight: bold; color: var(--green);">3</div>
            <p>Medications</p>
          </div>
          <div class="stat-card">
            <h3 class="accent-cyan">Next Hour</h3>
            <div style="font-size: 2em; font-weight: bold; color: var(--cyan);">7</div>
            <p>Scheduled</p>
          </div>
          <div class="stat-card">
            <h3 class="accent-green">Completed</h3>
            <div style="font-size: 2em; font-weight: bold; color: var(--green);">12</div>
            <p>Today</p>
          </div>
        </div>
        <div class="glass-card" style="padding: 1.5em; margin-top: 2em;">
          <h3 class="accent-cyan">Medication Schedule</h3>
          <div class="data-table" style="margin-top: 1em;">
            <table style="width: 100%;">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Medication</th>
                  <th>Dose</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Jose Iturralde</td>
                  <td>Metformin</td>
                  <td>500mg</td>
                  <td>10:00 AM</td>
                  <td class="pulse"><span style="color: #ff4444;">Due Now</span></td>
                  <td><button class="btn" onclick="administerMed('p1', 'metformin')">Administer</button></td>
                </tr>
                <tr>
                  <td>Nicole Dayaday</td>
                  <td>Lisinopril</td>
                  <td>10mg</td>
                  <td>10:30 AM</td>
                  <td><span class="accent-cyan">Upcoming</span></td>
                  <td><button class="btn" onclick="administerMed('p2', 'lisinopril')">Administer</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function getEmergencyContent() {
  return `
    <div style="padding: 2em;">
      <div class="emergency-alert" style="margin-bottom: 2em;">
        <h2>🚨 EMERGENCY ALERT SYSTEM</h2>
        <p>Room 302 - Patient requires immediate attention</p>
        <button class="btn" onclick="respondToEmergency()" style="background: white; color: #ff4444; font-weight: bold;">RESPOND NOW</button>
      </div>
      <div class="glass-card" style="padding: 2em;">
        <h2 class="accent-cyan">Emergency Response Dashboard</h2>
        <div class="dashboard-grid" style="margin-top: 2em;">
          <div class="stat-card">
            <h3 class="accent-green">Response Time</h3>
            <div style="font-size: 2em; font-weight: bold; color: var(--green);">2:34</div>
            <p>Average (minutes)</p>
          </div>
          <div class="stat-card">
            <h3 class="accent-cyan">Active Alerts</h3>
            <div style="font-size: 2em; font-weight: bold; color: #ff4444;">1</div>
            <p>Requires attention</p>
          </div>
          <div class="stat-card">
            <h3 class="accent-green">Team Status</h3>
            <div style="font-size: 2em; font-weight: bold; color: var(--green);">✓</div>
            <p>All available</p>
          </div>
        </div>
        <div class="glass-card" style="padding: 1.5em; margin-top: 2em;">
          <h3 class="accent-cyan">Emergency Protocols</h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1em; margin-top: 1em;">
            <button class="btn" onclick="initiateProtocol('cardiac')" style="padding: 1em;">Cardiac Arrest</button>
            <button class="btn" onclick="initiateProtocol('respiratory')" style="padding: 1em;">Respiratory Failure</button>
            <button class="btn" onclick="initiateProtocol('trauma')" style="padding: 1em;">Trauma Alert</button>
            <button class="btn" onclick="initiateProtocol('stroke')" style="padding: 1em;">Stroke Protocol</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function getBiometricContent() {
  return `
    <div style="padding: 2em;">
      <div class="glass-card" style="padding: 2em;">
        <h2 class="accent-cyan">Biometric Authentication Simulator</h2>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2em; margin-top: 2em;">
          <div class="glass-card" style="padding: 1.5em; text-align: center;">
            <h3 class="accent-green">Fingerprint Scanner</h3>
            <div style="width: 150px; height: 150px; border: 3px solid var(--cyan); border-radius: 50%; margin: 2em auto; display: flex; align-items: center; justify-content: center; cursor: pointer;" onclick="simulateFingerprint()">
              <div id="fingerprint-icon" style="font-size: 3em;">👆</div>
            </div>
            <p id="fingerprint-status">Place finger on scanner</p>
            <button class="btn" onclick="simulateFingerprint()" style="margin-top: 1em;">Simulate Scan</button>
          </div>
          <div class="glass-card" style="padding: 1.5em; text-align: center;">
            <h3 class="accent-green">Face Recognition</h3>
            <div style="width: 200px; height: 150px; border: 3px solid var(--cyan); border-radius: 12px; margin: 2em auto; display: flex; align-items: center; justify-content: center; cursor: pointer; background: var(--glass-bg);" onclick="simulateFaceRecognition()">
              <div id="face-icon" style="font-size: 3em;">👤</div>
            </div>
            <p id="face-status">Position face in camera view</p>
            <button class="btn" onclick="simulateFaceRecognition()" style="margin-top: 1em;">Simulate Scan</button>
          </div>
        </div>
        <div class="glass-card" style="padding: 1.5em; margin-top: 2em;">
          <h3 class="accent-cyan">Biometric Access Log</h3>
          <div class="data-table" style="margin-top: 1em;">
            <table style="width: 100%;">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Method</th>
                  <th>Status</th>
                  <th>Timestamp</th>
                  <th>Location</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Dr. Smith</td>
                  <td>Fingerprint</td>
                  <td><span class="accent-green">Success</span></td>
                  <td>10:15 AM</td>
                  <td>Main Terminal</td>
                </tr>
                <tr>
                  <td>Nurse Johnson</td>
                  <td>Face Recognition</td>
                  <td><span class="accent-green">Success</span></td>
                  <td>10:12 AM</td>
                  <td>Station 3</td>
                </tr>
                <tr>
                  <td>Unknown</td>
                  <td>Fingerprint</td>
                  <td><span style="color: #ff4444;">Failed</span></td>
                  <td>10:08 AM</td>
                  <td>Pharmacy</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Global functions for features
window.toggleVoiceInput = function() {
  const btn = document.getElementById('voice-btn');
  const visualizer = document.getElementById('voice-visualizer');
  
  if (btn.textContent.includes('Start')) {
    btn.textContent = '🛑 Stop Recording';
    btn.style.background = '#ff4444';
    visualizer.innerHTML = '<div class="pulse" style="width: 80px; height: 80px; background: var(--green); border-radius: 50%;"></div>';
    
    // Simulate voice input
    setTimeout(() => {
      document.getElementById('prescription-text').value = 'Prescribe Amoxicillin 500mg, take one capsule three times daily for 7 days. Patient should complete full course even if symptoms improve.';
    }, 3000);
  } else {
    btn.textContent = '🎤 Start Voice Input';
    btn.style.background = '';
    visualizer.innerHTML = '<div style="width: 50px; height: 50px; background: var(--cyan); border-radius: 50%; opacity: 0.5;"></div>';
  }
};

window.insertTemplate = function(type) {
  const templates = {
    antibiotic: 'Amoxicillin 500mg, take one capsule three times daily for 7 days.',
    painkiller: 'Ibuprofen 400mg, take one tablet every 6 hours as needed for pain.',
    chronic: 'Continue current medication regimen. Follow up in 3 months.'
  };
  document.getElementById('prescription-text').value = templates[type] || '';
};

window.savePrescription = function() {
  showNotification('Prescription saved successfully!', 'success');
};

window.selectBodyPart = function(part) {
  const symptomsDiv = document.getElementById('selected-symptoms');
  const symptoms = {
    head: 'Headache, dizziness, vision problems',
    chest: 'Chest pain, shortness of breath, palpitations',
    abdomen: 'Abdominal pain, nausea, bloating',
    'left-arm': 'Left arm pain, numbness, weakness',
    'right-arm': 'Right arm pain, numbness, weakness',
    'left-leg': 'Left leg pain, swelling, cramping',
    'right-leg': 'Right leg pain, swelling, cramping'
  };
  
  symptomsDiv.innerHTML = `
    <h4 class="accent-green">Selected: ${part.replace('-', ' ')}</h4>
    <p>Common symptoms: ${symptoms[part]}</p>
  `;
};

window.analyzeSymptoms = function() {
  const resultsDiv = document.getElementById('diagnosis-results');
  const contentDiv = document.getElementById('diagnosis-content');
  
  contentDiv.innerHTML = `
    <div style="margin: 1em 0;">
      <h4 class="accent-cyan">Possible Conditions:</h4>
      <div class="stat-card" style="margin: 0.5em 0;">
        <div style="display: flex; justify-content: space-between;">
          <span>Viral Upper Respiratory Infection</span>
          <span class="accent-green">85%</span>
        </div>
      </div>
      <div class="stat-card" style="margin: 0.5em 0;">
        <div style="display: flex; justify-content: space-between;">
          <span>Seasonal Allergies</span>
          <span class="accent-cyan">65%</span>
        </div>
      </div>
      <div class="stat-card" style="margin: 0.5em 0;">
        <div style="display: flex; justify-content: space-between;">
          <span>Bacterial Sinusitis</span>
          <span style="color: #ffaa00;">45%</span>
        </div>
      </div>
    </div>
    <p style="font-size: 0.9em; opacity: 0.8;"><strong>Recommendation:</strong> Further examination needed. Consider ordering CBC and throat culture.</p>
  `;
  
  resultsDiv.style.display = 'block';
  showNotification('AI analysis complete!', 'success');
};

window.simulateFingerprint = function() {
  const status = document.getElementById('fingerprint-status');
  const icon = document.getElementById('fingerprint-icon');
  
  status.textContent = 'Scanning...';
  icon.style.color = 'var(--cyan)';
  
  setTimeout(() => {
    status.textContent = 'Fingerprint recognized - Access granted';
    status.style.color = 'var(--green)';
    icon.textContent = '✅';
    showNotification('Biometric authentication successful!', 'success');
  }, 2000);
};

window.simulateFaceRecognition = function() {
  const status = document.getElementById('face-status');
  const icon = document.getElementById('face-icon');
  
  status.textContent = 'Analyzing...';
  icon.style.color = 'var(--cyan)';
  
  setTimeout(() => {
    status.textContent = 'Face recognized - Access granted';
    status.style.color = 'var(--green)';
    icon.textContent = '✅';
    showNotification('Face recognition successful!', 'success');
  }, 2500);
};

// Additional feature functions
window.saveVitals = function() {
  const patientId = document.getElementById('vitals-patient').value;
  const heartRate = document.getElementById('heart-rate').value;
  const bloodPressure = document.getElementById('blood-pressure').value;
  const temperature = document.getElementById('temperature').value;
  const spo2 = document.getElementById('spo2').value;
  const notes = document.getElementById('vitals-notes').value;
  
  if (!patientId) {
    showNotification('Please select a patient', 'error');
    return;
  }
  
  if (!heartRate || !bloodPressure || !temperature || !spo2) {
    showNotification('Please fill all vital sign fields', 'error');
    return;
  }
  
  // Get patient information
  const patient = patients.find(p => p.id === patientId);
  
  // Analyze vitals
  const vitalsAnalysis = analyzeVitals(heartRate, bloodPressure, temperature, spo2);
  
  // Create vitals record
  const vitalsRecord = {
    id: Date.now(),
    patientId: patientId,
    patientName: patient.name,
    heartRate: parseInt(heartRate),
    bloodPressure: bloodPressure,
    temperature: parseFloat(temperature),
    spo2: parseInt(spo2),
    notes: notes,
    analysis: vitalsAnalysis,
    recordedBy: 'Dr. Current User',
    recordedAt: new Date().toLocaleString(),
    timestamp: new Date().toISOString()
  };
  
  // Store in localStorage
  let storedVitals = JSON.parse(localStorage.getItem('vitalsRecords') || '[]');
  storedVitals.unshift(vitalsRecord);
  localStorage.setItem('vitalsRecords', JSON.stringify(storedVitals));
  
  // Display the saved vitals (if there's an output container)
  displayRecentVitalsRecords();
  
  // Clear form
  document.getElementById('vitals-patient').value = '';
  document.getElementById('heart-rate').value = '';
  document.getElementById('blood-pressure').value = '';
  document.getElementById('temperature').value = '';
  document.getElementById('spo2').value = '';
  document.getElementById('vitals-notes').value = '';
  document.getElementById('vitals-preview').innerHTML = '<em style="opacity: 0.7;">Enter vitals to see live preview...</em>';
  
  // Success notification
  showNotification(`✅ Vitals recorded for ${patient.name}!`, 'success');
  
  // Show detailed modal with vitals analysis
  showModal(`
    <div style="text-align: center;">
      <h3 class="accent-green">✅ Vitals Recorded Successfully!</h3>
      <div style="background: rgba(82,196,26,0.1); padding: 1.5em; border-radius: 8px; margin: 1em 0; text-align: left;">
        <h4 style="color: var(--cyan); margin: 0 0 1em 0;">Vitals Summary:</h4>
        <div style="display: grid; gap: 0.5em;">
          <div><strong>Patient:</strong> ${patient.name}</div>
          <div><strong>Heart Rate:</strong> ${heartRate} BPM ${getVitalStatus(heartRate, 'hr')}</div>
          <div><strong>Blood Pressure:</strong> ${bloodPressure} ${getVitalStatus(bloodPressure, 'bp')}</div>
          <div><strong>Temperature:</strong> ${temperature}°C ${getVitalStatus(temperature, 'temp')}</div>
          <div><strong>SpO2:</strong> ${spo2}% ${getVitalStatus(spo2, 'spo2')}</div>
          <div><strong>Recorded by:</strong> ${vitalsRecord.recordedBy}</div>
          <div><strong>Recorded at:</strong> ${vitalsRecord.recordedAt}</div>
        </div>
        ${vitalsAnalysis.alerts.length > 0 ? `
          <div style="margin-top: 1em; padding: 1em; background: rgba(255,68,68,0.1); border-radius: 6px; border-left: 3px solid #ff4444;">
            <strong style="color: #ff4444;">⚠️ Alerts:</strong><br>
            ${vitalsAnalysis.alerts.map(alert => `<div style="margin: 0.3em 0;">• ${alert}</div>`).join('')}
          </div>
        ` : ''}
        ${notes ? `
          <div style="margin-top: 1em; padding: 1em; background: rgba(74,158,255,0.1); border-radius: 6px;">
            <strong>Notes:</strong><br>
            <em>"${notes}"</em>
          </div>
        ` : ''}
      </div>
      <div style="margin-top: 1em;">
        <button class="btn" onclick="closeModal(); navigate('vitals');">View All Vitals</button>
      </div>
    </div>
  `, 'Vitals Recorded');
};

/**
 * Analyzes vitals and returns status information
 */
function analyzeVitals(hr, bp, temp, spo2) {
  const alerts = [];
  let overallStatus = 'Normal';
  
  // Heart rate analysis
  if (hr < 60) alerts.push('Bradycardia - Heart rate below normal');
  else if (hr > 100) alerts.push('Tachycardia - Heart rate above normal');
  
  // Blood pressure analysis
  const bpMatch = bp.match(/(\d+)\/(\d+)/);
  if (bpMatch) {
    const systolic = parseInt(bpMatch[1]);
    const diastolic = parseInt(bpMatch[2]);
    if (systolic > 140 || diastolic > 90) alerts.push('Hypertension - Blood pressure elevated');
    else if (systolic < 90 || diastolic < 60) alerts.push('Hypotension - Blood pressure low');
  }
  
  // Temperature analysis
  if (temp > 37.5) alerts.push('Fever - Temperature elevated');
  else if (temp < 36) alerts.push('Hypothermia - Temperature below normal');
  
  // SpO2 analysis
  if (spo2 < 95) alerts.push('Hypoxemia - Oxygen saturation low');
  
  if (alerts.length > 0) overallStatus = 'Requires Attention';
  
  return { alerts, overallStatus };
}

/**
 * Get visual status indicator for vitals
 */
function getVitalStatus(value, type) {
  let status = '✅';
  switch(type) {
    case 'hr':
      if (value < 60 || value > 100) status = '⚠️';
      break;
    case 'temp':
      if (value < 36 || value > 37.5) status = '⚠️';
      break;
    case 'spo2':
      if (value < 95) status = '⚠️';
      break;
    case 'bp':
      const bpMatch = value.match(/(\d+)\/(\d+)/);
      if (bpMatch) {
        const systolic = parseInt(bpMatch[1]);
        const diastolic = parseInt(bpMatch[2]);
        if (systolic > 140 || diastolic > 90 || systolic < 90 || diastolic < 60) status = '⚠️';
      }
      break;
  }
  return status;
}

/**
 * Display recent vitals records if output container exists
 */
function displayRecentVitalsRecords() {
  const outputContainer = document.getElementById('vitals-output');
  if (!outputContainer) return;
  
  const storedVitals = JSON.parse(localStorage.getItem('vitalsRecords') || '[]');
  
  if (storedVitals.length === 0) {
    outputContainer.innerHTML = `
      <div style="text-align: center; padding: 1.5em; opacity: 0.7;">
        <div style="font-size: 1.1em; margin-bottom: 0.5em;">📊 No vitals recorded yet</div>
        <p style="font-size: 0.9em;">Vitals will appear here after recording</p>
      </div>
    `;
    return;
  }
  
  const recentVitals = storedVitals.slice(0, 3);
  
  outputContainer.innerHTML = `
    <div class="recent-vitals-records">
      ${recentVitals.map(vital => `
        <div class="vitals-card" style="
          background: rgba(74,158,255,0.1);
          border: 1px solid rgba(74,158,255,0.3);
          border-radius: 8px;
          padding: 1em;
          margin-bottom: 1em;
        ">
          <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.8em;">
            <div>
              <h4 style="margin: 0; color: var(--cyan);">${vital.patientName}</h4>
              <div style="font-size: 0.8em; opacity: 0.8;">${vital.recordedAt}</div>
            </div>
            <div style="
              background: ${vital.analysis.overallStatus === 'Normal' ? 'rgba(82,196,26,0.2)' : 'rgba(255,170,0,0.2)'};
              color: ${vital.analysis.overallStatus === 'Normal' ? 'var(--green)' : '#ffaa00'};
              padding: 0.2em 0.6em;
              border-radius: 12px;
              font-size: 0.7em;
              font-weight: bold;
            ">${vital.analysis.overallStatus}</div>
          </div>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.4em; margin-bottom: 0.8em;">
            <div><strong>💓 HR:</strong> ${vital.heartRate} BPM</div>
            <div><strong>🩸 BP:</strong> ${vital.bloodPressure}</div>
            <div><strong>🌡️ Temp:</strong> ${vital.temperature}°C</div>
            <div><strong>🫁 SpO2:</strong> ${vital.spo2}%</div>
          </div>
          
          ${vital.analysis.alerts.length > 0 ? `
            <div style="
              background: rgba(255,68,68,0.1);
              padding: 0.8em;
              border-radius: 6px;
              border-left: 3px solid #ff4444;
              margin-bottom: 0.8em;
            ">
              <strong style="color: #ff4444;">⚠️ Alerts:</strong><br>
              ${vital.analysis.alerts.map(alert => `<div style="font-size: 0.9em;">• ${alert}</div>`).join('')}
            </div>
          ` : ''}
          
          ${vital.notes ? `
            <div style="
              background: rgba(0,0,0,0.2);
              padding: 0.8em;
              border-radius: 6px;
              border-left: 3px solid var(--cyan);
            ">
              <strong style="color: var(--cyan);">Notes:</strong><br>
              <span style="font-style: italic; font-size: 0.9em;">"${vital.notes}"</span>
            </div>
          ` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

window.administerMed = function(patientId, medication) {
  showNotification(`${medication} administered to patient`, 'success');
};

window.respondToEmergency = function() {
  showNotification('Emergency response team notified!', 'success');
};

// Vitals Interactive Functions
window.updateVitalsPreview = function() {
  const patientSelect = document.getElementById('vitals-patient');
  const heartRate = document.getElementById('heart-rate')?.value;
  const bloodPressure = document.getElementById('blood-pressure')?.value;
  const temperature = document.getElementById('temperature')?.value;
  const spo2 = document.getElementById('spo2')?.value;
  const notes = document.getElementById('vitals-notes')?.value;
  
  const preview = document.getElementById('vitals-preview');
  const selectedPatient = patientSelect?.value;
  
  if (!selectedPatient && !heartRate && !bloodPressure && !temperature && !spo2) {
    if (preview) {
      preview.innerHTML = '<em style="opacity: 0.7;">Enter vitals to see live preview...</em>';
    }
    return;
  }
  
  // Validate and provide real-time feedback
  validateVital('heart-rate', heartRate, { min: 40, max: 200, normal: [60, 100] });
  validateVital('temperature', temperature, { min: 35, max: 42, normal: [36.1, 37.2] });
  validateVital('spo2', spo2, { min: 80, max: 100, normal: [95, 100] });
  validateBloodPressure(bloodPressure);
  
  if (preview) {
    const now = new Date().toLocaleString();
    preview.innerHTML = `
      <div style="border-left: 3px solid var(--cyan); padding-left: 1em;">
        <h4 style="margin: 0; color: var(--cyan);">
          ${selectedPatient ? patients.find(p => p.id === selectedPatient)?.name || 'Selected Patient' : 'New Entry'}
        </h4>
        <div style="font-size: 0.9em; opacity: 0.8; margin: 0.5em 0;">${now}</div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5em; margin: 1em 0;">
          ${heartRate ? `<div><strong>Heart Rate:</strong> ${heartRate} BPM</div>` : ''}
          ${bloodPressure ? `<div><strong>Blood Pressure:</strong> ${bloodPressure}</div>` : ''}
          ${temperature ? `<div><strong>Temperature:</strong> ${temperature}°C</div>` : ''}
          ${spo2 ? `<div><strong>SpO2:</strong> ${spo2}%</div>` : ''}
        </div>
        ${notes ? `<div style="margin-top: 1em;"><strong>Notes:</strong> ${notes}</div>` : ''}
      </div>
    `;
  }
};

window.validateVital = function(inputId, value, ranges) {
  const indicator = document.getElementById(inputId.replace('-', '') + '-indicator');
  if (!indicator || !value) {
    if (indicator) indicator.innerHTML = '';
    return;
  }
  
  const numValue = parseFloat(value);
  let status = 'normal';
  let message = 'Normal';
  let color = 'var(--green)';
  
  if (numValue < ranges.min || numValue > ranges.max) {
    status = 'critical';
    message = 'Critical - Outside safe range';
    color = '#ff4444';
  } else if (numValue < ranges.normal[0] || numValue > ranges.normal[1]) {
    status = 'abnormal';
    message = 'Abnormal - Outside normal range';
    color = '#ffaa00';
  }
  
  indicator.innerHTML = `
    <div style="color: ${color}; font-size: 0.8em; margin-top: 0.2em;">
      ${message}
    </div>
  `;
};

window.validateBloodPressure = function(value) {
  const indicator = document.getElementById('bp-indicator');
  if (!indicator || !value) {
    if (indicator) indicator.innerHTML = '';
    return;
  }
  
  const parts = value.split('/');
  if (parts.length !== 2) {
    indicator.innerHTML = '<div style="color: #ffaa00; font-size: 0.8em;">Format: systolic/diastolic (e.g., 120/80)</div>';
    return;
  }
  
  const systolic = parseInt(parts[0]);
  const diastolic = parseInt(parts[1]);
  
  let status = 'normal';
  let message = 'Normal';
  let color = 'var(--green)';
  
  if (systolic >= 180 || diastolic >= 110) {
    status = 'critical';
    message = 'Hypertensive Crisis';
    color = '#ff4444';
  } else if (systolic >= 140 || diastolic >= 90) {
    status = 'high';
    message = 'High Blood Pressure';
    color = '#ffaa00';
  } else if (systolic < 90 || diastolic < 60) {
    status = 'low';
    message = 'Low Blood Pressure';
    color = '#ffaa00';
  }
  
  indicator.innerHTML = `
    <div style="color: ${color}; font-size: 0.8em; margin-top: 0.2em;">
      ${message}
    </div>
  `;
};

window.loadPatientVitals = function() {
  const patientSelect = document.getElementById('vitals-patient');
  if (!patientSelect?.value) return;
  
  const patient = patients.find(p => p.id === patientSelect.value);
  if (patient) {
    // Pre-fill with last known vitals as reference
    showNotification(`Loaded vitals history for ${patient.name}`, 'success');
    updateVitalsPreview();
  }
};

window.saveVitals = function() {
  const patientId = document.getElementById('vitals-patient')?.value;
  const heartRate = document.getElementById('heart-rate')?.value;
  const bloodPressure = document.getElementById('blood-pressure')?.value;
  const temperature = document.getElementById('temperature')?.value;
  const spo2 = document.getElementById('spo2')?.value;
  const notes = document.getElementById('vitals-notes')?.value;
  
  if (!patientId) {
    showNotification('Please select a patient', 'error');
    return;
  }
  
  if (!heartRate && !bloodPressure && !temperature && !spo2) {
    showNotification('Please enter at least one vital sign', 'error');
    return;
  }
  
  // Simulate saving vitals
  showNotification('Vitals saved successfully!', 'success');
  
  // Clear form
  document.getElementById('heart-rate').value = '';
  document.getElementById('blood-pressure').value = '';
  document.getElementById('temperature').value = '';
  document.getElementById('spo2').value = '';
  document.getElementById('vitals-notes').value = '';
  
  // Update preview
  updateVitalsPreview();
  
  // Show success animation
  const preview = document.getElementById('vitals-preview');
  if (preview) {
    preview.style.background = 'rgba(57, 255, 20, 0.1)';
    setTimeout(() => {
      preview.style.background = 'var(--glass-bg)';
    }, 1000);
  }
};

window.viewVitalsHistory = function(patientId) {
  const patient = patients.find(p => p.id === patientId);
  if (!patient) return;
  
  showModal(`
    <h3 class="accent-cyan">Vitals History - ${patient.name}</h3>
    <div style="margin: 1em 0;">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1em;">
        <div class="stat-card">
          <h4>Current Vitals</h4>
          <div>Heart Rate: ${patient.vitals.hr}</div>
          <div>Blood Pressure: ${patient.vitals.bp}</div>
          <div>Temperature: ${patient.vitals.temp}°C</div>
          <div>SpO2: ${patient.vitals.spo2}%</div>
        </div>
        <div class="stat-card">
          <h4>Trends</h4>
          <div style="font-size: 0.9em;">
            <div>📈 Heart rate stable</div>
            <div>📊 BP within normal range</div>
            <div>🌡️ Temperature normal</div>
            <div>💨 Oxygen saturation good</div>
          </div>
        </div>
      </div>
      <div style="margin-top: 1em;">
        <button class="btn" onclick="setVitalsPatient('${patient.id}')">Record New Vitals</button>
      </div>
    </div>
  `, 'Vitals History');
};

window.setVitalsPatient = function(patientId) {
  const patientSelect = document.getElementById('vitals-patient');
  if (patientSelect) {
    patientSelect.value = patientId;
    loadPatientVitals();
    closeModal();
    showNotification('Patient selected for vitals recording', 'success');
  }
};

// Telemedicine Interactive Functions
window.toggleMute = function() {
  const btn = event.target;
  const isMuted = btn.textContent === '🔇';
  
  if (isMuted) {
    btn.textContent = '🎤';
    btn.style.background = '';
    showNotification('Microphone enabled', 'success');
  } else {
    btn.textContent = '🔇';
    btn.style.background = '#ff4444';
    showNotification('Microphone muted', 'info');
  }
};

window.toggleVideo = function() {
  const btn = event.target;
  const isVideoOff = btn.textContent === '📵';
  
  if (isVideoOff) {
    btn.textContent = '📹';
    btn.style.background = '';
    showNotification('Camera enabled', 'success');
  } else {
    btn.textContent = '📵';
    btn.style.background = '#ff4444';
    showNotification('Camera disabled', 'info');
  }
};

window.endCall = function() {
  showModal(`
    <div style="text-align: center;">
      <h3 class="accent-cyan">End Consultation?</h3>
      <p>Are you sure you want to end this telemedicine session?</p>
      <div style="margin-top: 1em;">
        <button class="btn" onclick="confirmEndCall()" style="background: #ff4444; margin-right: 1em;">End Call</button>
        <button class="btn" onclick="closeModal()">Continue</button>
      </div>
    </div>
  `, 'End Consultation');
};

window.confirmEndCall = function() {
  showNotification('Consultation ended. Session notes saved.', 'success');
  closeModal();
  // Could navigate back to dashboard or patient list
  setTimeout(() => {
    navigate('dashboard');
  }, 2000);
};

window.shareScreen = function() {
  const btn = event.target;
  const isSharing = btn.style.background === 'var(--cyan)';
  
  if (isSharing) {
    btn.style.background = '';
    showNotification('Screen sharing stopped', 'info');
  } else {
    btn.style.background = 'var(--cyan)';
    showNotification('Screen sharing started', 'success');
  }
};

window.prescribeFromTele = function() {
  showModal(`
    <div>
      <h3 class="accent-cyan">Quick Prescription</h3>
      <div class="form-group">
        <label class="form-label">Medication</label>
        <input type="text" id="tele-medication" placeholder="Enter medication name..." style="width: 100%;" oninput="updateTelePrescriptionPreview()">
      </div>
      <div class="form-group">
        <label class="form-label">Dosage</label>
        <input type="text" id="tele-dosage" placeholder="e.g., 500mg twice daily" style="width: 100%;" oninput="updateTelePrescriptionPreview()">
      </div>
      <div class="form-group">
        <label class="form-label">Duration</label>
        <input type="text" id="tele-duration" placeholder="e.g., 7 days" style="width: 100%;" oninput="updateTelePrescriptionPreview()">
      </div>
      <div id="tele-prescription-preview" style="background: var(--glass-bg); padding: 1em; border-radius: 8px; margin: 1em 0; min-height: 60px;">
        <em style="opacity: 0.7;">Prescription preview will appear here...</em>
      </div>
      <div style="margin-top: 1em;">
        <button class="btn" onclick="sendTelePrescription()" style="margin-right: 1em;">Send to Pharmacy</button>
        <button class="btn" onclick="closeModal()">Cancel</button>
      </div>
    </div>
  `, 'Telemedicine Prescription');
};

window.updateTelePrescriptionPreview = function() {
  const medication = document.getElementById('tele-medication')?.value;
  const dosage = document.getElementById('tele-dosage')?.value;
  const duration = document.getElementById('tele-duration')?.value;
  
  const preview = document.getElementById('tele-prescription-preview');
  if (!preview) return;
  
  if (!medication && !dosage && !duration) {
    preview.innerHTML = '<em style="opacity: 0.7;">Prescription preview will appear here...</em>';
    return;
  }
  
  const now = new Date().toLocaleDateString();
  preview.innerHTML = `
    <div style="border-left: 3px solid var(--cyan); padding-left: 1em;">
      <h4 style="margin: 0; color: var(--cyan);">Prescription Preview</h4>
      <div style="margin: 0.5em 0;">
        <div><strong>Patient:</strong> Jose Iturralde</div>
        <div><strong>Date:</strong> ${now}</div>
        <div><strong>Prescribed via:</strong> Telemedicine</div>
      </div>
      ${medication ? `<div style="margin: 0.5em 0;"><strong>Medication:</strong> ${medication}</div>` : ''}
      ${dosage ? `<div style="margin: 0.5em 0;"><strong>Dosage:</strong> ${dosage}</div>` : ''}
      ${duration ? `<div style="margin: 0.5em 0;"><strong>Duration:</strong> ${duration}</div>` : ''}
    </div>
  `;
};

window.sendTelePrescription = function() {
  const medication = document.getElementById('tele-medication')?.value;
  if (!medication) {
    showNotification('Please enter a medication name', 'error');
    return;
  }
  
  showNotification('Prescription sent to pharmacy successfully!', 'success');
  closeModal();
};

window.scheduleFollowup = function() {
  showModal(`
    <div>
      <h3 class="accent-cyan">Schedule Follow-up</h3>
      <div class="form-group">
        <label class="form-label">Appointment Type</label>
        <select id="followup-type" style="width: 100%;" onchange="updateFollowupPreview()">
          <option value="">Select type...</option>
          <option value="telemedicine">Telemedicine</option>
          <option value="in-person">In-Person Visit</option>
          <option value="phone">Phone Consultation</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Preferred Date</label>
        <input type="date" id="followup-date" style="width: 100%;" onchange="updateFollowupPreview()">
      </div>
      <div class="form-group">
        <label class="form-label">Notes</label>
        <textarea id="followup-notes" placeholder="Reason for follow-up..." style="width: 100%; height: 60px;" oninput="updateFollowupPreview()"></textarea>
      </div>
      <div id="followup-preview" style="background: var(--glass-bg); padding: 1em; border-radius: 8px; margin: 1em 0;">
        <em style="opacity: 0.7;">Follow-up details will appear here...</em>
      </div>
      <div style="margin-top: 1em;">
        <button class="btn" onclick="confirmFollowup()" style="margin-right: 1em;">Schedule Appointment</button>
        <button class="btn" onclick="closeModal()">Cancel</button>
      </div>
    </div>
  `, 'Schedule Follow-up');
};

window.updateFollowupPreview = function() {
  const type = document.getElementById('followup-type')?.value;
  const date = document.getElementById('followup-date')?.value;
  const notes = document.getElementById('followup-notes')?.value;
  
  const preview = document.getElementById('followup-preview');
  if (!preview) return;
  
  if (!type && !date && !notes) {
    preview.innerHTML = '<em style="opacity: 0.7;">Follow-up details will appear here...</em>';
    return;
  }
  
  preview.innerHTML = `
    <div style="border-left: 3px solid var(--green); padding-left: 1em;">
      <h4 style="margin: 0; color: var(--green);">Follow-up Appointment</h4>
      <div style="margin: 0.5em 0;">
        <div><strong>Patient:</strong> Jose Iturralde</div>
        ${type ? `<div><strong>Type:</strong> ${type}</div>` : ''}
        ${date ? `<div><strong>Date:</strong> ${new Date(date).toLocaleDateString()}</div>` : ''}
      </div>
      ${notes ? `<div style="margin-top: 0.5em;"><strong>Notes:</strong> ${notes}</div>` : ''}
    </div>
  `;
};

window.confirmFollowup = function() {
  const type = document.getElementById('followup-type')?.value;
  const date = document.getElementById('followup-date')?.value;
  
  if (!type || !date) {
    showNotification('Please select appointment type and date', 'error');
    return;
  }
  
  showNotification('Follow-up appointment scheduled successfully!', 'success');
  closeModal();
};

window.updateSessionNotes = function() {
  const notes = document.getElementById('session-notes')?.value;
  const status = document.getElementById('notes-status');
  
  if (!status) return;
  
  if (!notes) {
    status.textContent = 'Ready to take notes...';
    status.style.color = '';
  } else {
    const wordCount = notes.trim().split(/\s+/).length;
    const charCount = notes.length;
    status.innerHTML = `
      <span style="color: var(--cyan);">
        ${wordCount} words, ${charCount} characters - Auto-saving...
      </span>
    `;
    
    // Simulate auto-save
    clearTimeout(window.autoSaveTimeout);
    window.autoSaveTimeout = setTimeout(() => {
      status.innerHTML = `
        <span style="color: var(--green);">
          ✓ Saved - ${wordCount} words, ${charCount} characters
        </span>
      `;
    }, 1000);
  }
};