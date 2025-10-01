// Mock Data for MediTrack EMR
export const patients = [
  {
    id: 'p1',
    name: 'Jose Iturralde',
    vitals: { hr: 78, bp: '120/80', temp: 36.7, spo2: 98 },
    medications: ['Atorvastatin', 'Metformin'],
    allergies: ['Penicillin'],
    history: [
      { date: '2025-09-01', event: 'Annual Physical Exam' },
      { date: '2025-06-15', event: 'Diagnosed with Hypertension' }
    ],
    labResults: [
      { name: 'CBC', value: 'Normal', timestamp: '2025-09-01' },
      { name: 'FBS', value: '110 mg/dL', timestamp: '2025-09-01' }
    ],
    appointments: [
      { date: '2025-10-05', time: '09:00', doctor: 'Dr. Smith' }
    ],
    prescriptions: [
      { date: '2025-09-01', text: 'Metformin 500mg OD' }
    ]
  },
  {
    id: 'p2',
    name: 'Nicole Dayaday',
    vitals: { hr: 85, bp: '118/76', temp: 37.1, spo2: 99 },
    medications: ['Lisinopril'],
    allergies: ['None'],
    history: [
      { date: '2025-08-20', event: 'Treated for Migraine' },
      { date: '2025-05-10', event: 'Allergy Test - Negative' }
    ],
    labResults: [
      { name: 'Lipid Panel', value: 'Borderline', timestamp: '2025-08-20' }
    ],
    appointments: [
      { date: '2025-10-10', time: '11:00', doctor: 'Dr. Lee' }
    ],
    prescriptions: [
      { date: '2025-08-20', text: 'Sumatriptan 50mg PRN' }
    ]
  },
  {
    id: 'p3',
    name: 'Vincent Mabilangan',
    vitals: { hr: 92, bp: '130/85', temp: 36.9, spo2: 97 },
    medications: ['Amlodipine'],
    allergies: ['Sulfa drugs'],
    history: [
      { date: '2025-07-12', event: 'Sprained Ankle' },
      { date: '2025-03-22', event: 'Started Amlodipine' }
    ],
    labResults: [
      { name: 'X-ray', value: 'No fracture', timestamp: '2025-07-12' }
    ],
    appointments: [
      { date: '2025-10-12', time: '14:00', doctor: 'Dr. Patel' }
    ],
    prescriptions: [
      { date: '2025-07-12', text: 'Ibuprofen 400mg TID' }
    ]
  },
  {
    id: 'p4',
    name: 'Joriz Ilustre',
    vitals: { hr: 70, bp: '110/70', temp: 36.5, spo2: 99 },
    medications: ['Levothyroxine'],
    allergies: ['Latex'],
    history: [
      { date: '2025-06-01', event: 'Thyroid Checkup' }
    ],
    labResults: [
      { name: 'TSH', value: '2.1 mIU/L', timestamp: '2025-06-01' }
    ],
    appointments: [
      { date: '2025-10-15', time: '10:30', doctor: 'Dr. Kim' }
    ],
    prescriptions: [
      { date: '2025-06-01', text: 'Levothyroxine 75mcg OD' }
    ]
  },
  {
    id: 'p5',
    name: 'Jaeho Sacdalan',
    vitals: { hr: 76, bp: '122/78', temp: 36.8, spo2: 98 },
    medications: ['Omeprazole'],
    allergies: ['Shellfish'],
    history: [
      { date: '2025-05-18', event: 'Gastritis' }
    ],
    labResults: [
      { name: 'Endoscopy', value: 'Mild gastritis', timestamp: '2025-05-18' }
    ],
    appointments: [
      { date: '2025-10-18', time: '13:00', doctor: 'Dr. Cruz' }
    ],
    prescriptions: [
      { date: '2025-05-18', text: 'Omeprazole 20mg OD' }
    ]
  },
  {
    id: 'p6',
    name: 'Henrick Mendoa',
    vitals: { hr: 80, bp: '125/82', temp: 37.0, spo2: 97 },
    medications: ['Simvastatin'],
    allergies: ['Aspirin'],
    history: [
      { date: '2025-04-10', event: 'Cholesterol Screening' }
    ],
    labResults: [
      { name: 'Cholesterol', value: '210 mg/dL', timestamp: '2025-04-10' }
    ],
    appointments: [
      { date: '2025-10-20', time: '15:00', doctor: 'Dr. Smith' }
    ],
    prescriptions: [
      { date: '2025-04-10', text: 'Simvastatin 20mg OD' }
    ]
  },
  {
    id: 'p7',
    name: 'Carl Chua',
    vitals: { hr: 88, bp: '128/84', temp: 36.6, spo2: 98 },
    medications: ['Losartan'],
    allergies: ['None'],
    history: [
      { date: '2025-03-05', event: 'Routine Checkup' }
    ],
    labResults: [
      { name: 'ECG', value: 'Normal', timestamp: '2025-03-05' }
    ],
    appointments: [
      { date: '2025-10-22', time: '16:00', doctor: 'Dr. Lee' }
    ],
    prescriptions: [
      { date: '2025-03-05', text: 'Losartan 50mg OD' }
    ]
  },
  {
    id: 'p8',
    name: 'Zac Halaman',
    vitals: { hr: 74, bp: '115/75', temp: 36.4, spo2: 99 },
    medications: ['Cetirizine'],
    allergies: ['Peanuts'],
    history: [
      { date: '2025-02-14', event: 'Allergic Rhinitis' }
    ],
    labResults: [
      { name: 'Allergy Panel', value: 'Positive: Peanuts', timestamp: '2025-02-14' }
    ],
    appointments: [
      { date: '2025-10-25', time: '10:00', doctor: 'Dr. Cruz' }
    ],
    prescriptions: [
      { date: '2025-02-14', text: 'Cetirizine 10mg OD' }
    ]
  }
];

export function loadMockData() {
  if (!localStorage.getItem('patients')) {
    localStorage.setItem('patients', JSON.stringify(patients));
  }
  
  // Initialize other data
  if (!localStorage.getItem('appointments')) {
    const appointments = [
      { id: 'a1', patientId: 'p1', date: '2025-10-05', time: '09:00', doctor: 'Dr. Smith', status: 'scheduled' },
      { id: 'a2', patientId: 'p2', date: '2025-10-10', time: '11:00', doctor: 'Dr. Lee', status: 'scheduled' },
      { id: 'a3', patientId: 'p3', date: '2025-10-12', time: '14:00', doctor: 'Dr. Patel', status: 'scheduled' }
    ];
    localStorage.setItem('appointments', JSON.stringify(appointments));
  }
  
  if (!localStorage.getItem('prescriptions')) {
    const prescriptions = [
      { id: 'pr1', patientId: 'p1', medication: 'Metformin 500mg', dosage: 'Once daily', prescribedBy: 'Dr. Smith', date: '2025-09-01' },
      { id: 'pr2', patientId: 'p2', medication: 'Sumatriptan 50mg', dosage: 'As needed', prescribedBy: 'Dr. Lee', date: '2025-08-20' }
    ];
    localStorage.setItem('prescriptions', JSON.stringify(prescriptions));
  }
  
  if (!localStorage.getItem('emergencyAlerts')) {
    const emergencyAlerts = [
      { id: 'e1', patientId: 'p1', room: '302', severity: 'critical', message: 'Patient requires immediate attention', timestamp: new Date().toISOString() }
    ];
    localStorage.setItem('emergencyAlerts', JSON.stringify(emergencyAlerts));
  }
}
