const button = document.querySelector('.btn1');
const input = document.querySelector('.input');
const taskList = document.querySelector('#taskList');

const anchor = document.querySelector('.navLink[href="#myTasks"]');
const dot = anchor ? anchor.querySelector('.dot') : null;
let tasks = JSON.parse(localStorage.getItem('studyFlowTasks')) || [];
function saveTasks() {
    localStorage.setItem('studyFlowTasks', JSON.stringify(tasks));
}
function displayTasks() {
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        const message = document.createElement('li');
        message.className = 'empty-message';
        message.textContent = 'No tasks yet. Add your first task!';
        taskList.appendChild(message);
        return;
    }

    tasks.forEach((task, index) => {
        const listItem = document.createElement('li');
        listItem.className = 'task-item';
        const taskText = document.createElement('span');
        taskText.className = 'task-text';
        taskText.textContent = task;
        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const editButton = document.createElement('button');
        editButton.className = 'edit-btn';
        editButton.innerHTML = '<i class="fa-solid fa-pen"></i> Edit';
        editButton.setAttribute('aria-label', 'Edit task');

        
        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn';
        deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i> Delete';
        deleteButton.setAttribute('aria-label', 'Delete task');

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        listItem.appendChild(taskText);
        listItem.appendChild(actions);

        taskList.appendChild(listItem);

        
        editButton.addEventListener('click', () => {
            const updatedTask = prompt('Edit your task:', tasks[index]);

            if (updatedTask === null) return;

            if (updatedTask.trim() === '') {
                alert('Task cannot be empty!');
                return;
            }

            tasks[index] = updatedTask.trim();
            saveTasks();
            displayTasks();
        });

        
        deleteButton.addEventListener('click', () => {
            const confirmDelete = confirm('Are you sure you want to delete this task?');

            if (confirmDelete) {
                tasks.splice(index, 1);
                saveTasks();
                displayTasks();
            }
        });
    });
}


button.addEventListener('click', () => {
    const textAdded = input.value.trim();

    if (!textAdded) {
        alert('Please enter a task first!');
        return;
    }

    tasks.push(textAdded);
    saveTasks();
    displayTasks();

    if (dot) {
        dot.classList.remove('hidden');
    }

    localStorage.setItem('hasNewTask', 'true');

    input.value = '';

    button.textContent = 'Added!';
    button.classList.add('success');

    setTimeout(() => {
        button.textContent = 'Add';
        button.classList.remove('success');
    }, 1500);
});


input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        button.click();
    }
});



if (anchor) {
    anchor.addEventListener('click', () => {
        if (dot) {
            dot.classList.add('hidden');
        }

        localStorage.setItem('hasNewTask', 'false');
    });
}

displayTasks();


if (dot && localStorage.getItem('hasNewTask') === 'true') {
    dot.classList.remove('hidden');
}
=======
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

