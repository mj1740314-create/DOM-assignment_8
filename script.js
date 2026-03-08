
const nameInput = document.getElementById('nameInput');
const saveBtn = document.getElementById('saveBtn');
const removeBtn = document.getElementById('removeBtn');
const displayName = document.getElementById('displayName');
const themeToggle = document.getElementById('themeToggle');
const clearAllBtn = document.getElementById('clearAllBtn');

window.addEventListener('DOMContentLoaded', () => {
    const savedName = localStorage.getItem('userName');
    if (savedName) {
        displayName.textContent = `Welcome back, ${JSON.parse(savedName)}!`;
    }

    const isDarkMode = JSON.parse(localStorage.getItem('darkModeEnabled'));
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
});

saveBtn.addEventListener('click', () => {
    const val = nameInput.value;
    if (val) {
        localStorage.setItem('userName', JSON.stringify(val));
        displayName.textContent = `Welcome back, ${val}!`;
        nameInput.value = '';
    }
});

removeBtn.addEventListener('click', () => {
    localStorage.removeItem('userName');
    displayName.textContent = 'No name saved yet.';
});

themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkModeEnabled', JSON.stringify(isDark));
});

clearAllBtn.addEventListener('click', () => {
    localStorage.clear();
    location.reload(); // 
});