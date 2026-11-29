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

// Daily target demo: progress is entered by the visitor and is not synced from a watch.
const goalType = document.getElementById('goal-type');
const goalTarget = document.getElementById('goal-target');
const goalProgressInput = document.getElementById('goal-progress-input');
const goalUnit = document.getElementById('goal-unit');
const progressUnit = document.getElementById('progress-unit');
const goalProgress = document.getElementById('goal-progress');
const progressSummary = document.getElementById('progress-summary');
const progressPercent = document.getElementById('progress-percent');
const goalMessage = document.getElementById('goal-message');
const targetForm = document.getElementById('target-form');

function selectedGoalOption() {
  return goalType.options[goalType.selectedIndex];
}

function refreshGoalUnit() {
  const unit = selectedGoalOption().dataset.unit;
  goalUnit.textContent = unit;
  progressUnit.textContent = unit;
  const step = selectedGoalOption().dataset.step;
  goalTarget.step = step;
  goalProgressInput.step = step;
  goalTarget.value = step === '1' ? '3' : '20';
  goalProgressInput.value = '0';
  refreshGoalProgress();
}

function refreshGoalProgress() {
  const target = Math.max(1, Math.min(300, Math.round(Number(goalTarget.value) || 1)));
  const logged = Math.max(0, Math.min(300, Math.round(Number(goalProgressInput.value) || 0)));
  const unit = selectedGoalOption().dataset.unit;
  goalTarget.value = String(target);
  goalProgressInput.value = String(logged);
  const percent = Math.min(100, Math.round((logged / target) * 100));
  goalProgress.value = percent;
  progressSummary.textContent = `${logged} of ${target} ${unit}`;
  progressPercent.textContent = `${percent}%`;

  if (logged >= target) {
    goalMessage.textContent = 'Target reached. You can stop here; rest is part of a balanced day.';
  } else if (logged > 0) {
    goalMessage.textContent = 'Progress logged. Every day can look different, so adjust this goal whenever you like.';
  } else {
    goalMessage.textContent = 'Start wherever you are. You can adjust this target any time.';
  }
}

goalType.addEventListener('change', refreshGoalUnit);
targetForm.addEventListener('submit', (event) => {
  event.preventDefault();
  refreshGoalProgress();
});
goalProgressInput.addEventListener('input', refreshGoalProgress);
goalTarget.addEventListener('input', refreshGoalProgress);
document.getElementById('log-progress').addEventListener('click', () => {
  const increment = Number(selectedGoalOption().dataset.step) || 1;
  goalProgressInput.value = String(Math.min(300, (Number(goalProgressInput.value) || 0) + increment));
  refreshGoalProgress();
});
document.getElementById('reset-progress').addEventListener('click', () => {
  goalProgressInput.value = '0';
  refreshGoalProgress();
});

