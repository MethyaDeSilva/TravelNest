// ============================================================
// generator.js  –  Random Trip Generator
// ============================================================

/* ── Destination images (Unsplash direct CDN links – no API key needed) ── */
const DEST_IMAGES = {
  'Kyoto':          'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
  'Bali':           'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
  'Queenstown':     'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=800&q=80',
  'Marrakech':      'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800&q=80',
  'Santorini':      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80',
  'Reykjavik':      'https://images.unsplash.com/photo-1504233529578-6d46baba6d34?w=800&q=80',
  'Bangkok':        'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80',
  'Cape Town':      'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800&q=80',
  'Paris':          'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
  'Machu Picchu':   'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80',
  'New York City':  'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=800&q=80',
  'Dubrovnik':      'https://images.unsplash.com/photo-1555990538-c4e7f5f4f5b4?w=800&q=80',
  'Tokyo':          'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
  'Maldives':       'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
  'Lisbon':         'https://images.unsplash.com/photo-1588170956059-bc3ee9c4d4b2?w=800&q=80',
  'Rio de Janeiro': 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&q=80',
};

/* ── Destination Pool ── */
const TRIP_POOL = [
  { name: 'Kyoto', country: 'Japan',
    vibes: ['culture','relaxation','food'], climate: 'temperate', budget: 'mid',
    seasons: ['Mar–May','Oct–Nov'],
    reasons: ['Ancient temples & Zen gardens','World-famous cherry blossoms','Authentic kaiseki cuisine','Geisha district Gion','Peaceful bamboo groves'],
    tags: ['Culture','History','Food','Scenic'] },
  { name: 'Bali', country: 'Indonesia',
    vibes: ['relaxation','nature','romance','culture'], climate: 'tropical', budget: 'backpacker',
    seasons: ['Apr–Oct'],
    reasons: ['Terraced rice paddies','World-class surf & yoga retreats','Hindu temple ceremonies','Vibrant night markets','Budget-friendly luxury'],
    tags: ['Tropical','Beach','Culture','Budget-friendly'] },
  { name: 'Queenstown', country: 'New Zealand',
    vibes: ['adventure','nature'], climate: 'temperate', budget: 'mid',
    seasons: ['Nov–Feb'],
    reasons: ['Bungee jumping & skydiving','Stunning fjord landscapes','World-class skiing','Thrilling white-water rafting','Milford Sound day trips'],
    tags: ['Adventure','Nature','Extreme Sports'] },
  { name: 'Marrakech', country: 'Morocco',
    vibes: ['culture','food','budget'], climate: 'desert', budget: 'backpacker',
    seasons: ['Oct–Apr'],
    reasons: ['Labyrinthine souk markets','Rooftop riad stays','Incredible tagine & spice dishes','Day trip to Atlas Mountains','Vibrant street performers'],
    tags: ['Culture','Food','Markets','Budget-friendly'] },
  { name: 'Santorini', country: 'Greece',
    vibes: ['romance','relaxation','food'], climate: 'temperate', budget: 'luxury',
    seasons: ['Jun–Aug'],
    reasons: ['Legendary caldera sunsets','Cliffside infinity pool hotels','Exquisite local wine','Sailing & snorkelling tours','Iconic blue-domed churches'],
    tags: ['Romance','Scenic','Luxury','Beach'] },
  { name: 'Reykjavik', country: 'Iceland',
    vibes: ['adventure','nature'], climate: 'cold', budget: 'luxury',
    seasons: ['Jun–Aug','Nov–Feb'],
    reasons: ['Northern Lights hunting','Midnight sun in summer','Geothermal hot springs','Dramatic volcanic landscapes','Whale watching tours'],
    tags: ['Nature','Adventure','Unique','Arctic'] },
  { name: 'Bangkok', country: 'Thailand',
    vibes: ['culture','food','party','budget'], climate: 'tropical', budget: 'backpacker',
    seasons: ['Nov–Feb'],
    reasons: ['Legendary street food scene','Grand Palace & temples','Vibrant rooftop bars','Night market shopping','Easy budget travel'],
    tags: ['Food','Culture','Nightlife','Budget-friendly'] },
  { name: 'Cape Town', country: 'South Africa',
    vibes: ['adventure','nature','culture'], climate: 'temperate', budget: 'mid',
    seasons: ['Nov–Mar'],
    reasons: ['Table Mountain cable car','Cape of Good Hope hike','World-class winelands','Penguin colony at Boulders','Diverse vibrant food scene'],
    tags: ['Nature','Adventure','Wildlife','Culture'] },
  { name: 'Paris', country: 'France',
    vibes: ['romance','culture','food'], climate: 'temperate', budget: 'luxury',
    seasons: ['Apr–Jun','Sep–Oct'],
    reasons: ['Eiffel Tower at golden hour','World\'s greatest art museums','Croissants & café culture','Designer boutique shopping','Seine river evening cruise'],
    tags: ['Romance','Culture','Food','Luxury'] },
  { name: 'Machu Picchu', country: 'Peru',
    vibes: ['adventure','culture','nature'], climate: 'temperate', budget: 'mid',
    seasons: ['May–Sep'],
    reasons: ['Ancient Inca citadel in the clouds','Iconic Inca Trail trek','Sacred Valley exploration','Dramatic Andean mountain scenery','Rich indigenous culture'],
    tags: ['History','Adventure','Hiking','UNESCO'] },
  { name: 'New York City', country: 'USA',
    vibes: ['culture','food','party'], climate: 'temperate', budget: 'luxury',
    seasons: ['Sep–Nov'],
    reasons: ['World-class museums & Broadway','Central Park autumn foliage','Iconic skyline views','Incredible diverse food scene','Ultimate shopping destination'],
    tags: ['Urban','Culture','Food','Nightlife'] },
  { name: 'Dubrovnik', country: 'Croatia',
    vibes: ['culture','romance','relaxation'], climate: 'temperate', budget: 'mid',
    seasons: ['May–Sep'],
    reasons: ['Walk the ancient city walls','Crystal-clear Adriatic sea','Stunning sunset from Fort Lovrijenac','Game of Thrones filming locations','Fresh seafood by the harbour'],
    tags: ['History','Coastal','Scenic','Romance'] },
  { name: 'Tokyo', country: 'Japan',
    vibes: ['culture','food','adventure'], climate: 'temperate', budget: 'mid',
    seasons: ['Mar–May','Sep–Nov'],
    reasons: ['Neon-lit futuristic streetscapes','World\'s best sushi & ramen','Shibuya & Harajuku fashion','Historic Senso-ji temple','Endless kawaii culture'],
    tags: ['Urban','Culture','Food','Unique'] },
  { name: 'Maldives', country: 'Maldives',
    vibes: ['romance','relaxation'], climate: 'tropical', budget: 'luxury',
    seasons: ['Nov–Apr'],
    reasons: ['Overwater bungalow stays','Pristine turquoise lagoons','World-class snorkelling & diving','Total disconnection & privacy','Spectacular marine life'],
    tags: ['Luxury','Romance','Beach','Snorkelling'] },
  { name: 'Lisbon', country: 'Portugal',
    vibes: ['culture','food','budget','relaxation'], climate: 'temperate', budget: 'backpacker',
    seasons: ['Mar–May','Sep–Oct'],
    reasons: ['Charming Alfama tram rides','Incredible pastéis de nata','Vibrant Fado music scene','Belém tower & viewpoints','Most affordable Western European capital'],
    tags: ['Culture','Food','Budget-friendly','Charming'] },
  { name: 'Rio de Janeiro', country: 'Brazil',
    vibes: ['party','culture','adventure','relaxation'], climate: 'tropical', budget: 'mid',
    seasons: ['Dec–Mar'],
    reasons: ['Christ the Redeemer at sunrise','Copacabana & Ipanema beaches','Vibrant Carnival celebrations','Sugarloaf Mountain views','Samba clubs & nightlife'],
    tags: ['Beach','Culture','Nightlife','Iconic'] },
];

/* ── Preferences state ── */
const prefs = { vibe: [], climate: [], budget: [], duration: [] };

/* ── Chip toggle ── */
document.querySelectorAll('.chip[data-group]').forEach(chip => {
  chip.addEventListener('click', () => {
    const group = chip.dataset.group;
    const val   = chip.dataset.val;
    const arr   = prefs[group];
    if (group !== 'vibe') {
      prefs[group] = arr.includes(val) ? [] : [val];
      document.querySelectorAll(`.chip[data-group="${group}"]`).forEach(c => c.classList.remove('selected'));
    } else {
      const idx = arr.indexOf(val);
      idx === -1 ? arr.push(val) : arr.splice(idx, 1);
    }
    chip.classList.toggle('selected', prefs[group].includes(val));
  });
});

/* ── Score a destination ── */
function scoreDestination(d) {
  let score = 0, max = 0;
  if (prefs.vibe.length) {
    max += 40;
    const matches = prefs.vibe.filter(v => d.vibes.includes(v)).length;
    score += (matches / Math.max(prefs.vibe.length, d.vibes.length)) * 40;
  }
  if (prefs.climate.length) {
    max += 30;
    if (d.climate === prefs.climate[0] || prefs.climate[0] === 'any') score += 30;
  }
  if (prefs.budget.length) {
    max += 20;
    if (d.budget === prefs.budget[0]) score += 20;
  }
  if (max === 0) return Math.floor(Math.random() * 40) + 60;
  const base = Math.round((score / max) * 100);
  return Math.min(99, Math.max(55, base + Math.floor(Math.random() * 8) - 4));
}

/* ── Generate ── */
let lastResult = null;

function generate() {
  const candidates = TRIP_POOL.filter(d => !lastResult || d.name !== lastResult.name);
  const scored = candidates.map(d => ({ ...d, score: scoreDestination(d) }));
  scored.sort((a, b) => b.score - a.score);
  const topN   = prefs.vibe.length || prefs.climate.length || prefs.budget.length ? 3 : scored.length;
  const pool   = scored.slice(0, Math.min(topN, scored.length));
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  lastResult   = chosen;
  renderResult(chosen);
  saveHistory(chosen);
}

/* ── Render result with REAL IMAGE ── */
function renderResult(d) {
  document.getElementById('resultPlaceholder')?.classList.add('hidden');
  const card = document.getElementById('resultCard');
  card.classList.remove('hidden');

  const imgUrl = DEST_IMAGES[d.name] || '';
  const budgetMap  = { backpacker: 'Budget', mid: 'Mid-Range', luxury: 'Luxury' };
  const climateMap = { tropical: 'Tropical', temperate: 'Temperate', cold: 'Cold', desert: 'Desert' };

  // Hero image with overlay
  const heroEl = document.getElementById('resultEmoji');
  heroEl.innerHTML = `
    <div class="result-img-wrap">
      <img
        class="result-destination-img"
        src="${imgUrl}"
        alt="${d.name}"
        onerror="this.parentElement.style.background='linear-gradient(135deg,#1a3a4a,#2d5a6b)';this.style.display='none'"
      />
      <div class="result-img-overlay-text">
        <span class="result-img-country-flag">${d.country}</span>
      </div>
    </div>
  `;

  document.getElementById('resultTitle').textContent   = d.name;
  document.getElementById('resultCountry').textContent = d.country;
  document.getElementById('matchScore').textContent    = d.score + '%';

  document.getElementById('resultTags').innerHTML =
    d.tags.map(t => `<span class="result-tag">${t}</span>`).join('');

  document.getElementById('whyList').innerHTML =
    d.reasons.map(r => `<li>${r}</li>`).join('');

  document.getElementById('resBudget').textContent  = budgetMap[d.budget]  || d.budget;
  document.getElementById('resClimate').textContent = climateMap[d.climate] || d.climate;
  document.getElementById('resSeason').textContent  = d.seasons.join(' / ');

  card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ── History ── */
function saveHistory(d) {
  const history = Store.get('tn_gen_history') || [];
  const imgUrl  = DEST_IMAGES[d.name] || '';
  history.unshift({ name: d.name, country: d.country, imgUrl, score: d.score, at: new Date().toLocaleTimeString() });
  if (history.length > 8) history.pop();
  Store.set('tn_gen_history', history);
  renderHistory();
}

function renderHistory() {
  const history = Store.get('tn_gen_history') || [];
  const sec  = document.getElementById('historySection');
  const list = document.getElementById('historyList');
  if (!sec || !list) return;
  if (!history.length) { sec.classList.add('hidden'); return; }
  sec.classList.remove('hidden');

  list.innerHTML = history.map(h => `
    <div class="history-item">
      <div class="history-thumb">
        <img src="${h.imgUrl}" alt="${h.name}"
          onerror="this.parentElement.style.background='#c1440e';this.style.display='none'" />
      </div>
      <div style="flex:1">
        <div style="font-weight:600;font-size:.88rem;color:var(--brown)">${h.name}</div>
        <div style="font-size:.76rem;color:var(--brown2)">${h.country} • ${h.at}</div>
      </div>
      <div style="font-family:var(--ff-head);font-weight:700;color:var(--terra);font-size:.9rem">${h.score}%</div>
    </div>
  `).join('');
}

/* ── Event listeners ── */
document.getElementById('generateBtn')?.addEventListener('click', () => {
  const btn = document.getElementById('generateBtn');
  btn.textContent = '🎲 Generating…';
  btn.disabled = true;
  setTimeout(() => {
    generate();
    btn.textContent = '🎲 Generate My Trip!';
    btn.disabled = false;
  }, 600);
});

document.getElementById('generateAgainBtn')?.addEventListener('click', () => {
  generate();
  showToast('🎲 Here\'s another suggestion!');
});

document.getElementById('saveResultBtn')?.addEventListener('click', () => {
  if (!lastResult) return;
  const wishlist = Store.get('tn_wishlist') || [];
  if (wishlist.find(x => x.name === lastResult.name)) {
    showToast(`${lastResult.name} is already saved`);
    return;
  }
  wishlist.push({ id: Date.now(), name: lastResult.name, country: lastResult.country, imgUrl: DEST_IMAGES[lastResult.name] || '', score: lastResult.score, status: 'wishlist' });
  Store.set('tn_wishlist', wishlist);
  showToast(`💛 ${lastResult.name} saved to wishlist!`);
});

document.getElementById('clearPrefsBtn')?.addEventListener('click', () => {
  Object.keys(prefs).forEach(k => prefs[k] = []);
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
  showToast('🔄 Preferences cleared');
});

document.getElementById('clearHistoryBtn')?.addEventListener('click', () => {
  Store.remove('tn_gen_history');
  renderHistory();
  showToast('🗑️ History cleared');
});

renderHistory();
