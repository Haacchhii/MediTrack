// Utility functions for MediTrack EMR

// Show loading spinner
export function showSpinner() {
  const spinnerRoot = document.getElementById('spinner-root');
  spinnerRoot.innerHTML = '<div class="spinner"></div>';
}

// Hide loading spinner
export function hideSpinner() {
  document.getElementById('spinner-root').innerHTML = '';
}

// Show notification
export function showNotification(message, type = 'success') {
  const notificationRoot = document.getElementById('notification-root');
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <span>${message}</span>
      <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: #fff; cursor: pointer; font-size: 1.2em;">&times;</button>
    </div>
  `;
  notificationRoot.appendChild(notification);
  
  // Auto-remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.remove();
    }
  }, 5000);
}

// Show modal
export function showModal(content, title = '') {
  const modalRoot = document.getElementById('modal-root');
  modalRoot.innerHTML = `
    <div class="modal-overlay" onclick="event.target === this && this.remove()">
      <div class="modal">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1em;">
          <h3 class="accent-cyan">${title}</h3>
          <button onclick="this.closest('.modal-overlay').remove()" style="background: none; border: none; color: #fff; cursor: pointer; font-size: 1.5em;">&times;</button>
        </div>
        <div>${content}</div>
      </div>
    </div>
  `;
}

// Hide modal
export function hideModal() {
  document.getElementById('modal-root').innerHTML = '';
}

// Format date
export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

// Generate random vital signs for demo
export function generateRandomVitals() {
  return {
    hr: Math.floor(Math.random() * 40) + 60,
    bp: `${Math.floor(Math.random() * 40) + 110}/${Math.floor(Math.random() * 20) + 70}`,
    temp: (Math.random() * 2 + 36).toFixed(1),
    spo2: Math.floor(Math.random() * 5) + 95
  };
}

// Create chart bars
export function createChart(data, container) {
  const max = Math.max(...data);
  const bars = data.map((value, index) => {
    const height = (value / max) * 100;
    return `<div class="chart-bar" style="height: ${height}%; width: ${80 / data.length}%;" data-tooltip="${value}"></div>`;
  }).join('');
  
  container.innerHTML = `<div style="display: flex; align-items: end; height: 100%; gap: 2px;">${bars}</div>`;
}

// Search filter function
export function filterData(data, searchTerm, fields) {
  if (!searchTerm) return data;
  return data.filter(item => 
    fields.some(field => 
      item[field] && item[field].toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );
}