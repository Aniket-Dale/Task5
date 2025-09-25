const form = document.getElementById('activityForm');
const log = document.getElementById('activityLog');
const ctx = document.getElementById('footprintChart').getContext('2d');

let activities = JSON.parse(localStorage.getItem('ecoActivities')) || [];

const emissionFactors = {
  Travel: 0.12,       // per km (kg CO₂)
  Food: 2.5,          // per meal (kg CO₂)
  Electricity: 0.85   // per kWh (kg CO₂)
};

function updateLog() {
  log.innerHTML = '';
  activities.forEach((act, i) => {
    const li = document.createElement('li');
    li.textContent = `${act.type} - ${act.amount} units → ${act.co2.toFixed(2)} kg CO₂`;
    log.appendChild(li);
  });
}

function updateChart() {
  const totals = { Travel: 0, Food: 0, Electricity: 0 };
  activities.forEach(a => totals[a.type] += a.co2);

  footprintChart.data.datasets[0].data = [
    totals.Travel, totals.Food, totals.Electricity
  ];
  footprintChart.update();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const type = document.getElementById('activityType').value;
  const amount = parseFloat(document.getElementById('activityAmount').value);
  const co2 = amount * emissionFactors[type];

  activities.push({ type, amount, co2 });
  localStorage.setItem('ecoActivities', JSON.stringify(activities));

  updateLog();
  updateChart();
  form.reset();
});

const footprintChart = new Chart(ctx, {
  type: 'doughnut',
  data: {
    labels: ['Travel', 'Food', 'Electricity'],
    datasets: [{
      label: 'Carbon Footprint (kg CO₂)',
      data: [0, 0, 0],
      backgroundColor: ['#43a047', '#66bb6a', '#a5d6a7']
    }]
  }
});

updateLog();
updateChart();
