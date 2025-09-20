// bmi calculator. metric or imperial. body fat from deurenberg.

const state = {
  unit: 'metric', // 'metric' | 'imperial'
  sex: 'male',    // 'male' | 'female'
};

const $ = (id) => document.getElementById(id);

const els = {
  metricBtn: $('metricBtn'),
  imperialBtn: $('imperialBtn'),
  sexMale: $('sexMale'),
  sexFemale: $('sexFemale'),
  height: $('height'),
  heightUnit: $('heightUnit'),
  heightImperial: $('heightImperial'),
  heightFt: $('heightFt'),
  heightIn: $('heightIn'),
  weight: $('weight'),
  weightUnit: $('weightUnit'),
  age: $('age'),
  calcBtn: $('calcBtn'),
  results: $('results'),
  bmiVal: $('bmiVal'),
  bmiCat: $('bmiCat'),
  bfVal: $('bfVal'),
  marker: $('marker'),
  idealRange: $('idealRange'),
};

function setUnit(unit) {
  state.unit = unit;
  const metric = unit === 'metric';
  els.metricBtn.classList.toggle('active', metric);
  els.imperialBtn.classList.toggle('active', !metric);
  els.heightUnit.textContent = metric ? 'cm' : '';
  els.weightUnit.textContent = metric ? 'kg' : 'lb';
  els.height.parentElement.classList.toggle('hidden', !metric);
  els.heightImperial.classList.toggle('hidden', metric);
  els.height.placeholder = metric ? '175' : '';
  els.weight.placeholder = metric ? '70' : '155';
}

function setSex(sex) {
  state.sex = sex;
  els.sexMale.classList.toggle('active', sex === 'male');
  els.sexFemale.classList.toggle('active', sex === 'female');
}

els.metricBtn.addEventListener('click', () => setUnit('metric'));
els.imperialBtn.addEventListener('click', () => setUnit('imperial'));
els.sexMale.addEventListener('click', () => setSex('male'));
els.sexFemale.addEventListener('click', () => setSex('female'));

function readHeightMeters() {
  if (state.unit === 'metric') {
    const cm = parseFloat(els.height.value);
    if (!isFinite(cm) || cm <= 0) return null;
    return cm / 100;
  }
  const ft = parseFloat(els.heightFt.value) || 0;
  const inch = parseFloat(els.heightIn.value) || 0;
  const totalIn = ft * 12 + inch;
  if (totalIn <= 0) return null;
  return totalIn * 0.0254;
}

function readWeightKg() {
  const w = parseFloat(els.weight.value);
  if (!isFinite(w) || w <= 0) return null;
  return state.unit === 'metric' ? w : w * 0.45359237;
}

function categorize(bmi) {
  if (bmi < 18.5) return 'underweight';
  if (bmi < 25)   return 'healthy';
  if (bmi < 30)   return 'overweight';
  return 'obese';
}

// position on a bar that visually goes 10 to 40
function markerPercent(bmi) {
  const min = 10, max = 40;
  const clamped = Math.max(min, Math.min(max, bmi));
  return ((clamped - min) / (max - min)) * 100;
}

function fmtKg(kg) {
  if (state.unit === 'metric') return `${kg.toFixed(1)} kg`;
  return `${(kg / 0.45359237).toFixed(1)} lb`;
}

function calc() {
  const h = readHeightMeters();
  const w = readWeightKg();
  const age = parseInt(els.age.value, 10);

  if (!h || !w || !isFinite(age) || age <= 0) {
    els.results.classList.remove('hidden');
    els.bmiVal.textContent = '--';
    els.bmiCat.textContent = 'fill all fields';
    els.bfVal.textContent = '--';
    els.idealRange.textContent = '--';
    els.marker.style.left = '0%';
    return;
  }

  const bmi = w / (h * h);
  const sexNum = state.sex === 'male' ? 1 : 0;
  const bf = 1.20 * bmi + 0.23 * age - 10.8 * sexNum - 5.4;

  const idealMin = 18.5 * h * h;
  const idealMax = 24.9 * h * h;

  els.bmiVal.textContent = bmi.toFixed(1);
  els.bmiCat.textContent = categorize(bmi);
  els.bfVal.textContent = `${bf.toFixed(1)}%`;
  els.idealRange.textContent = `${fmtKg(idealMin)} to ${fmtKg(idealMax)}`;
  els.marker.style.left = `${markerPercent(bmi)}%`;
  els.results.classList.remove('hidden');
}

els.calcBtn.addEventListener('click', calc);

// allow enter to submit
[els.height, els.heightFt, els.heightIn, els.weight, els.age].forEach((inp) => {
  if (inp) inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') calc(); });
});
