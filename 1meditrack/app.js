// MediTrack EMR SPA Entry
import { router } from './components/router.js';
import { loadMockData } from './data/mockData.js';
import { showSpinner, hideSpinner } from './components/utils.js';

document.addEventListener('DOMContentLoaded', () => {
  showSpinner();
  
  // Simulate loading time for premium feel
  setTimeout(() => {
    loadMockData();
    hideSpinner();
    router();
  }, 1500);
});
