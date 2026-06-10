// ============================================================
// budget.js  –  Trip Budget Planner
// ============================================================

/* ── Slider config ── */
const sliders = [
  { id: 'flightCost',    valId: 'flightVal',    label: '✈️ Flights',         prefix: true },
  { id: 'hotelCost',     valId: 'hotelVal',     label: '🏨 Accommodation',   prefix: true },
  { id: 'foodCost',      valId: 'foodVal',      label: '🍽️ Food',            prefix: true },
  { id: 'transportCost', valId: 'transportVal', label: '🚌 Transport',       prefix: true },
  { id: 'activityCost',  valId: 'activityVal',  label: '🎭 Activities',      prefix: true },
  { id: 'miscCost',      valId: 'miscVal',      label: '🛍️ Shopping / Misc', prefix: true },
  { id: 'insuranceCost', valId: 'insuranceVal', label: '🛡️ Insurance',       prefix: true },
];

function getCurrency() {
  return document.getElementById('currency')?.value || 'USD';
}

function fmt(n) {
  return formatCurrency(n, getCurrency());
}

/* ── Update slider display ── */
function updateSliderDisplay(slider) {
  const el  = document.getElementById(slider.id);
  const val = document.getElementById(slider.valId);
  if (!el || !val) return;
  val.textContent = fmt(parseFloat(el.value));
}

sliders.forEach(s => {
  const el = document.getElementById(s.id);
  if (!el) return;
  el.addEventListener('input', () => {
    updateSliderDisplay(s);
    liveCalc();
  });
  updateSliderDisplay(s);
});

document.getElementById('currency')?.addEventListener('change', () => {
  sliders.forEach(updateSliderDisplay);
  liveCalc();
});

/* ── Calculate number of nights ── */
function getNights() {
  const s = document.getElementById('startDate')?.value;
  const e = document.getElementById('endDate')?.value;
  if (!s || !e) return 0;
  const diff = (new Date(e) - new Date(s)) / 86400000;
  return diff > 0 ? diff : 0;
}

/* ── Live calculation ── */
function liveCalc() {
  const travelers = parseInt(document.getElementById('travelers')?.value) || 1;
  const nights    = getNights();
  const days      = nights > 0 ? nights : 1; // fallback to 1 day

  const flight    = parseFloat(document.getElementById('flightCost')?.value)    || 0;
  const hotel     = parseFloat(document.getElementById('hotelCost')?.value)     || 0;
  const food      = parseFloat(document.getElementById('foodCost')?.value)      || 0;
  const transport = parseFloat(document.getElementById('transportCost')?.value) || 0;
  const activity  = parseFloat(document.getElementById('activityCost')?.value)  || 0;
  const misc      = parseFloat(document.getElementById('miscCost')?.value)      || 0;
  const insurance = parseFloat(document.getElementById('insuranceCost')?.value) || 0;

  // Per-person totals
  const flightTotal    = flight * travelers;
  const hotelTotal     = hotel  * nights * travelers;
  const foodTotal      = food   * days   * travelers;
  const transportTotal = transport * days * travelers;
  const activityTotal  = activity  * days * travelers;
  const miscTotal      = misc * travelers;
  const insuranceTotal = insurance * travelers;

  const grand = flightTotal + hotelTotal + foodTotal + transportTotal + activityTotal + miscTotal + insuranceTotal;

  // Update summary panel
  const rows = document.getElementById('expenseRows');
  const totalSection = document.getElementById('totalSection');

  if (!rows) return;

  const breakdown = [
    { label: 'Flights',         amount: flightTotal },
    { label: `Hotel (${nights} nights)`, amount: hotelTotal },
    { label: `Food (${days} days)`,      amount: foodTotal },
    { label: `Transport (${days} days)`, amount: transportTotal },
    { label: `Activities (${days} days)`,amount: activityTotal },
    { label: 'Shopping / Misc', amount: miscTotal },
    { label: 'Travel Insurance',amount: insuranceTotal },
  ];

  rows.innerHTML = breakdown.map(b => `
    <div class="expense-row">
      <span class="label">${b.label}</span>
      <span class="amount">${fmt(b.amount)}</span>
    </div>
  `).join('');

  document.getElementById('totalAmount').textContent = fmt(grand);
  document.getElementById('perDay').textContent      = fmt(grand / days) + ' / day';

  // Trip name label
  const dest      = document.getElementById('destination')?.value || 'Your Trip';
  const travelStr = `${travelers} traveller${travelers !== 1 ? 's' : ''}, ${nights || days} night${nights !== 1 ? 's' : ''}`;
  document.getElementById('tripName').textContent = `${dest} — ${travelStr}`;

  totalSection?.classList.remove('hidden');

  // Budget goal progress
  const goal      = parseFloat(document.getElementById('budgetGoal')?.value) || 0;
  const goalSec   = document.getElementById('goalSection');
  if (goal > 0 && goalSec) {
    goalSec.classList.remove('hidden');
    const pct  = Math.min((grand / goal) * 100, 100);
    const over = grand > goal;
    document.getElementById('progressFill').style.width = pct + '%';
    document.getElementById('pctLabel').textContent     = Math.round(pct) + '%';
    const status = document.getElementById('budgetStatus');
    if (over) {
      status.innerHTML = `⚠️ <span style="color:#fbbf24">Over budget by ${fmt(grand - goal)}</span>`;
    } else {
      status.innerHTML = `✅ <span style="color:#6ee7b7">Within budget — ${fmt(goal - grand)} remaining</span>`;
    }
  } else if (goalSec) {
    goalSec.classList.add('hidden');
  }

  return { grand, travelers, days, dest };
}

/* ── Trigger calc on input changes ── */
['travelers', 'startDate', 'endDate', 'budgetGoal'].forEach(id => {
  document.getElementById(id)?.addEventListener('input', liveCalc);
  document.getElementById(id)?.addEventListener('change', liveCalc);
});

/* ── Calculate button ── */
document.getElementById('calcBtn')?.addEventListener('click', () => {
  const result = liveCalc();
  showToast('💰 Budget calculated!');
  document.getElementById('summaryPanel')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

/* ── Reset ── */
document.getElementById('resetBtn')?.addEventListener('click', () => {
  document.getElementById('destination').value   = '';
  document.getElementById('travelers').value     = '2';
  document.getElementById('startDate').value     = '';
  document.getElementById('endDate').value       = '';
  document.getElementById('budgetGoal').value    = '';
  document.getElementById('flightCost').value    = '500';
  document.getElementById('hotelCost').value     = '80';
  document.getElementById('foodCost').value      = '40';
  document.getElementById('transportCost').value = '20';
  document.getElementById('activityCost').value  = '30';
  document.getElementById('miscCost').value      = '100';
  document.getElementById('insuranceCost').value = '50';
  sliders.forEach(updateSliderDisplay);
  document.getElementById('expenseRows').innerHTML = '<div style="text-align:center;padding:32px 0;color:rgba(255,255,255,.3);font-size:.88rem">Adjust the sliders to see your<br>budget breakdown here.</div>';
  document.getElementById('totalSection')?.classList.add('hidden');
  document.getElementById('tripName').textContent = 'Fill in your trip details to see the breakdown.';
  showToast('🔄 Planner reset');
});

/* ── Save plan ── */
document.getElementById('saveBtn')?.addEventListener('click', () => {
  const dest = document.getElementById('destination')?.value?.trim();
  if (!dest) { showToast('⚠️ Please enter a destination first'); return; }

  const result = liveCalc();
  if (!result) return;

  const plan = {
    id:          Date.now(),
    destination: dest,
    travelers:   parseInt(document.getElementById('travelers')?.value) || 1,
    startDate:   document.getElementById('startDate')?.value,
    endDate:     document.getElementById('endDate')?.value,
    currency:    getCurrency(),
    flight:      parseFloat(document.getElementById('flightCost')?.value)    || 0,
    hotel:       parseFloat(document.getElementById('hotelCost')?.value)     || 0,
    food:        parseFloat(document.getElementById('foodCost')?.value)      || 0,
    transport:   parseFloat(document.getElementById('transportCost')?.value) || 0,
    activity:    parseFloat(document.getElementById('activityCost')?.value)  || 0,
    misc:        parseFloat(document.getElementById('miscCost')?.value)      || 0,
    insurance:   parseFloat(document.getElementById('insuranceCost')?.value) || 0,
    total:       result.grand,
    savedAt:     new Date().toLocaleDateString(),
  };

  Store.push('tn_budgets', plan);
  renderSavedPlans();
  showToast(`💾 Plan saved for ${dest}!`);
});

/* ── Export / Copy summary ── */
document.getElementById('exportBtn')?.addEventListener('click', () => {
  const dest = document.getElementById('destination')?.value || 'Trip';
  const total = document.getElementById('totalAmount')?.textContent;
  const perDay = document.getElementById('perDay')?.textContent;
  const text = `TravelNest Budget Summary\n========================\nDestination: ${dest}\nTotal Estimate: ${total}\nPer Day: ${perDay}\nGenerated: ${new Date().toLocaleDateString()}`;
  navigator.clipboard?.writeText(text).then(() => showToast('📋 Summary copied to clipboard!'))
    .catch(() => showToast('Could not copy — try manually'));
});

/* ── Render saved plans ── */
function renderSavedPlans() {
  const plans   = Store.get('tn_budgets') || [];
  const section = document.getElementById('savedPlans');
  if (!section) return;

  if (!plans.length) { section.innerHTML = ''; return; }

  section.innerHTML = `
    <div style="background:var(--white);border-radius:var(--r-lg);padding:24px;box-shadow:var(--shadow-sm)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <h3 style="font-family:var(--ff-head);font-size:1.05rem;color:var(--brown)">💾 Saved Plans</h3>
        <button class="btn btn-ghost btn-sm" id="clearPlansBtn">Clear All</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px">
        ${plans.slice().reverse().map(p => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:var(--sand);border-radius:var(--r-sm)">
            <div>
              <div style="font-weight:600;font-size:.9rem;color:var(--brown)">✈️ ${p.destination}</div>
              <div style="font-size:.78rem;color:var(--brown2)">${p.travelers} traveller${p.travelers!==1?'s':''} • Saved ${p.savedAt}</div>
            </div>
            <div style="font-family:var(--ff-head);font-weight:700;color:var(--terra)">
              ${formatCurrency(p.total, p.currency)}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  document.getElementById('clearPlansBtn')?.addEventListener('click', () => {
    Store.remove('tn_budgets');
    renderSavedPlans();
    showToast('🗑️ All plans cleared');
  });
}

/* ── Set default dates ── */
(function setDefaultDates() {
  const today = new Date();
  const next  = new Date(today);
  next.setDate(today.getDate() + 7);
  const fmt = d => d.toISOString().split('T')[0];
  const startEl = document.getElementById('startDate');
  const endEl   = document.getElementById('endDate');
  if (startEl && !startEl.value) startEl.value = fmt(today);
  if (endEl   && !endEl.value)   endEl.value   = fmt(next);
  liveCalc();
})();

renderSavedPlans();