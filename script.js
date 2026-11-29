const themeButton = document.getElementById('theme-toggle');
const tipButton = document.getElementById('tip-button');
const tipResult = document.getElementById('tip-result');

// Restore the visitor's preferred theme for this browser.
if (localStorage.getItem('pulse-theme') === 'dark') {
  document.body.classList.add('dark');
}

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('pulse-theme', isDark ? 'dark' : 'light');
  themeButton.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
});

const tips = [
  'Try a short movement break that feels comfortable for you.',
  'Choose an activity you enjoy; it does not have to be a workout.',
  'If you feel tired or uncomfortable, resting is a good choice.',
  'You can adjust a goal whenever your schedule or needs change.'
];
let tipIndex = 0;
tipButton.addEventListener('click', () => {
  tipResult.textContent = tips[tipIndex];
  tipIndex = (tipIndex + 1) % tips.length;
});

