const button = document.querySelector('.btn1');
const input = document.querySelector('.input');
const anchor = document.querySelector('.navLink');
const dot = document.querySelector('.dot');

button.addEventListener('click', () => {
    const textAdded = input.value.trim();
    if (!textAdded) return;
    
    dot.classList.remove('hidden');
    localStorage.setItem('hasNewTask', 'true');
    
    input.value = ''; // Fixed: clears the text inside the input field
    
    button.textContent = 'added';
    button.classList.add('success');
    
    setTimeout(() => {
        button.textContent = 'Add';
        button.classList.remove('success');
    }, 1500);
});

anchor.addEventListener('click', (e) => {
    dot.classList.add('hidden');
    localStorage.setItem('hasNewTask', 'false');
    
    // Add your page-switching logic here to show the task view
});

window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('hasNewTask') === 'true') {
        dot.classList.remove('hidden');
    }
});

// --- Profile section logic ---
(() => {
  const profileSection = document.getElementById('profile');
  if (!profileSection) return;

  const nameInput = document.getElementById('profile-name');
  const emailInput = document.getElementById('profile-email');
  const goalInput = document.getElementById('study-goal');
  const saveButton = profileSection.querySelector('button');
  const profileCard = profileSection.querySelector('.profile-card');

  if (!nameInput || !emailInput || !goalInput || !saveButton || !profileCard) {
    return;
  }

  const PROFILE_STORAGE_KEY = 'studyFlowProfile';
  let profileStatusTimeout = null;

  let statusMessage = profileCard.querySelector('.profile-status');
  if (!statusMessage) {
    statusMessage = document.createElement('div');
    statusMessage.className = 'profile-status';
    statusMessage.setAttribute('role', 'status');
    statusMessage.setAttribute('aria-live', 'polite');
    profileCard.appendChild(statusMessage);
  }

  function showProfileStatus(message, type = '') {
    statusMessage.textContent = message;
    statusMessage.className = type ? `profile-status ${type}` : 'profile-status';

    if (profileStatusTimeout) {
      clearTimeout(statusTimeoutTimeoutSafe());
    }

    if (message) {
      profileStatusTimeout = setTimeout(() => {
        statusMessage.textContent = '';
        statusMessage.className = 'profile-status';
        saveButton.classList.remove('success');
      }, 3000);
    }
  }

  function statusTimeoutTimeoutSafe() {
    clearTimeout(profileStatusTimeout);
    profileStatusTimeout = null;
    return profileStatusTimeout;
  }

  function loadProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (!raw) return;
      const savedProfile = JSON.parse(raw);
      nameInput.value = savedProfile.name || '';
      emailInput.value = savedProfile.email || '';
      goalInput.value = savedProfile.goal || '';
    } catch (err) {
      console.warn('Could not load saved profile:', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadProfile);
  } else {
    loadProfile();
  }

  saveButton.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const goal = goalInput.value.trim();

    saveButton.classList.remove('success');

    if (!name || !email || !goal) {
      showProfileStatus('Please fill in all fields.', 'error');
      return;
    }

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!isValidEmail) {
      showProfileStatus('Please enter a valid email address.', 'error');
      return;
    }

    try {
      localStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify({ name, email, goal })
      );
      saveButton.classList.add('success');
      showProfileStatus('Profile saved!', 'success');
    } catch (err) {
      console.warn('Could not save profile:', err);
      showProfileStatus('Could not save profile in this browser.', 'error');
    }
  });
})();