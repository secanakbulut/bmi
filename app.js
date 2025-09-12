// bmi, metric.

const $ = (id) => document.getElementById(id);

const heightEl = $('height');
const weightEl = $('weight');
const btn = $('calcBtn');
const results = $('results');
const bmiVal = $('bmiVal');
const bmiCat = $('bmiCat');
const marker = $('marker');

function categorize(bmi) {
  if (bmi < 18.5) return 'underweight';
  if (bmi < 25)   return 'healthy';
  if (bmi < 30)   return 'overweight';
  return 'obese';
}

function markerPercent(bmi) {
  const min = 10, max = 40;
  const c = Math.max(min, Math.min(max, bmi));
  return ((c - min) / (max - min)) * 100;
}

function calc() {
  const cm = parseFloat(heightEl.value);
  const kg = parseFloat(weightEl.value);
  if (!isFinite(cm) || cm <= 0 || !isFinite(kg) || kg <= 0) {
    results.classList.remove('hidden');
    bmiVal.textContent = '--';
    bmiCat.textContent = 'fill both fields';
    return;
  }
  const h = cm / 100;
  const bmi = kg / (h * h);
  bmiVal.textContent = bmi.toFixed(1);
  bmiCat.textContent = categorize(bmi);
  marker.style.left = `${markerPercent(bmi)}%`;
  results.classList.remove('hidden');
}

btn.addEventListener('click', calc);
[heightEl, weightEl].forEach((i) => i.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') calc();
}));
