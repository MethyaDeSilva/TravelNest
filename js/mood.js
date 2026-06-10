// ============================================================
// mood.js  –  Travel Mood: Ambient Sounds + Destination Tracker
// ============================================================

/* ── Web Audio Context ── */
let audioCtx   = null;
let activeSrc  = null;   // currently playing node chain
let gainNode   = null;
let activeCard = null;

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

/* ── Ambient sound generators ── */
const SOUNDS = {
  ocean: (ctx, gain) => {
    // Layered band-pass noise → ocean-like wash
    const bufLen  = ctx.sampleRate * 4;
    const buffer  = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data    = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1;

    const src = ctx.createBufferSource();
    src.buffer = buffer; src.loop = true;

    const bp1 = ctx.createBiquadFilter(); bp1.type = 'bandpass'; bp1.frequency.value = 300; bp1.Q.value = 0.3;
    const bp2 = ctx.createBiquadFilter(); bp2.type = 'bandpass'; bp2.frequency.value = 180; bp2.Q.value = 0.5;
    const lfo  = ctx.createOscillator();  lfo.frequency.value = 0.12;
    const lfoG = ctx.createGain();        lfoG.gain.value = 180;

    lfo.connect(lfoG); lfoG.connect(bp1.frequency);
    src.connect(bp1); bp1.connect(bp2); bp2.connect(gain);
    src.start(); lfo.start();
    return src;
  },

  forest: (ctx, gain) => {
    const bufLen = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data   = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * 0.6;
    const src = ctx.createBufferSource();
    src.buffer = buffer; src.loop = true;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1200;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';  lp.frequency.value = 4000;
    src.connect(hp); hp.connect(lp); lp.connect(gain);

    // Random chirp-like tones for bird effect
    function chirp() {
      const osc = ctx.createOscillator();
      const og  = ctx.createGain();
      osc.frequency.value = 1800 + Math.random() * 1200;
      og.gain.setValueAtTime(0, ctx.currentTime);
      og.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 0.05);
      og.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.25);
      osc.connect(og); og.connect(gain);
      osc.start(); osc.stop(ctx.currentTime + 0.3);
      setTimeout(chirp, 800 + Math.random() * 2000);
    }
    src.start(); chirp();
    return src;
  },

  rain: (ctx, gain) => {
    const bufLen = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(2, bufLen, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buffer.getChannelData(c);
      for (let i = 0; i < bufLen; i++) d[i] = Math.random() * 2 - 1;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer; src.loop = true;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2000;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';  lp.frequency.value = 8000;
    src.connect(hp); hp.connect(lp); lp.connect(gain);
    src.start();
    return src;
  },

  city: (ctx, gain) => {
    const bufLen = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data   = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * 0.4;
    const src = ctx.createBufferSource();
    src.buffer = buffer; src.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600;
    src.connect(lp); lp.connect(gain);

    // Occasional horn honks
    function honk() {
      const osc = ctx.createOscillator();
      const og  = ctx.createGain();
      osc.type = 'sawtooth'; osc.frequency.value = 220 + Math.random() * 80;
      og.gain.setValueAtTime(0, ctx.currentTime);
      og.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.1);
      og.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
      const lpH = ctx.createBiquadFilter(); lpH.type = 'lowpass'; lpH.frequency.value = 800;
      osc.connect(lpH); lpH.connect(og); og.connect(gain);
      osc.start(); osc.stop(ctx.currentTime + 0.7);
      setTimeout(honk, 3000 + Math.random() * 5000);
    }
    src.start(); honk();
    return src;
  },

  desert: (ctx, gain) => {
    const bufLen = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data   = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 120; bp.Q.value = 1;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.05;
    const lg  = ctx.createGain();       lg.gain.value = 60;
    lfo.connect(lg); lg.connect(bp.frequency);
    src.connect(bp); bp.connect(gain); src.start(); lfo.start();
    return src;
  },

  fire: (ctx, gain) => {
    const bufLen = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data   = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer; src.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 800;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 2.5;
    const lg  = ctx.createGain();       lg.gain.value = 200;
    lfo.connect(lg); lg.connect(lp.frequency);
    src.connect(lp); lp.connect(gain); src.start(); lfo.start();
    return src;
  },

  mountain: (ctx, gain) => {
    const bufLen = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data   = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * 0.5;
    const src = ctx.createBufferSource();
    src.buffer = buffer; src.loop = true;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 600;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.08;
    const lg  = ctx.createGain();       lg.gain.value = 400;
    lfo.connect(lg); lg.connect(hp.frequency);
    src.connect(hp); hp.connect(gain); src.start(); lfo.start();
    return src;
  },

  cafe: (ctx, gain) => {
    const bufLen = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(2, bufLen, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buffer.getChannelData(c);
      for (let i = 0; i < bufLen; i++) d[i] = (Math.random() * 2 - 1) * 0.3;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 800; bp.Q.value = 0.4;
    src.connect(bp); bp.connect(gain);

    // Cup clinks
    function clink() {
      const osc = ctx.createOscillator();
      const og  = ctx.createGain();
      osc.type = 'sine'; osc.frequency.value = 1200 + Math.random() * 400;
      og.gain.setValueAtTime(0.07, ctx.currentTime);
      og.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      osc.connect(og); og.connect(gain);
      osc.start(); osc.stop(ctx.currentTime + 0.5);
      setTimeout(clink, 2000 + Math.random() * 4000);
    }
    src.start(); clink();
    return src;
  },
};

/* ── Play / Stop ── */
function playSound(card) {
  const soundKey = card.dataset.sound;
  const ctx      = getAudioCtx();

  // Stop existing
  stopAll();

  gainNode = ctx.createGain();
  gainNode.gain.value = parseFloat(document.getElementById('volumeSlider')?.value || 0.5);
  gainNode.connect(ctx.destination);

  const fn = SOUNDS[soundKey];
  if (fn) {
    activeSrc = fn(ctx, gainNode);
  }

  activeCard = card;
  card.classList.add('playing');

  // Now-playing bar
  const names = {
    ocean:'Ocean Waves 🌊', forest:'Rainforest 🌿', rain:'Gentle Rain 🌧️',
    city:'City Buzz 🌆', desert:'Desert Wind 🏜️', fire:'Campfire 🔥',
    mountain:'Mountain Air ⛰️', cafe:'Cosy Café ☕'
  };
  const emojis = { ocean:'🌊', forest:'🌿', rain:'🌧️', city:'🌆', desert:'🏜️', fire:'🔥', mountain:'⛰️', cafe:'☕' };
  const bar = document.getElementById('nowPlaying');
  if (bar) {
    bar.classList.remove('hidden');
    document.getElementById('npEmoji').textContent = emojis[soundKey] || '🎵';
    document.getElementById('npName').textContent  = names[soundKey]  || soundKey;
  }
}

function stopAll() {
  if (activeSrc) {
    try { activeSrc.stop(); } catch (_) {}
    activeSrc = null;
  }
  if (gainNode) {
    gainNode.disconnect();
    gainNode = null;
  }
  if (activeCard) {
    activeCard.classList.remove('playing');
    activeCard = null;
  }
  document.getElementById('nowPlaying')?.classList.add('hidden');
}

/* ── Mood card clicks ── */
document.querySelectorAll('.mood-card').forEach(card => {
  const handler = () => {
    if (card.classList.contains('playing')) {
      stopAll();
      showToast('⏹ Sound stopped');
    } else {
      playSound(card);
      const name = card.querySelector('.mood-name')?.textContent;
      showToast(`▶ Now playing: ${name}`);
    }
  };
  card.addEventListener('click', handler);
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); } });
});

/* ── Volume slider ── */
document.getElementById('volumeSlider')?.addEventListener('input', function() {
  if (gainNode) gainNode.gain.value = parseFloat(this.value);
  document.getElementById('volPct').textContent = Math.round(this.value * 100) + '%';
});

/* ── Stop button ── */
document.getElementById('stopBtn')?.addEventListener('click', () => {
  stopAll();
  showToast('⏹ Sound stopped');
});

// ============================================================
// DESTINATION TRACKER
// ============================================================

const TRACKER_KEY = 'tn_tracker';

function getItems() { return Store.get(TRACKER_KEY) || []; }
function saveItems(arr) { Store.set(TRACKER_KEY, arr); }

/* ── Render tracker ── */
let activeFilter = 'all';

function renderTracker() {
  const all    = getItems();
  const filter = activeFilter;
  const list   = filter === 'all' ? all : all.filter(i => i.status === filter);
  const el     = document.getElementById('trackerList');
  const empty  = document.getElementById('emptyTracker');
  if (!el) return;

  if (!list.length) {
    el.innerHTML = '';
    empty.style.display = 'block';
  } else {
    empty.style.display = 'none';
    const statusEmoji = { wishlist: '💛', planned: '💙', visited: '💚' };
    const statusClass = { wishlist: 'status-wishlist', planned: 'status-planned', visited: 'status-visited' };
    const destEmojis  = ['✈️','🌍','🗺️','🏖️','🏔️','🌿','🏛️','⛩️','🌊','🎭','☕','🎡'];

    el.innerHTML = list.map((item, i) => `
      <div class="tracker-item" data-id="${item.id}">
        <div class="emoji">${destEmojis[i % destEmojis.length]}</div>
        <div class="info">
          <div class="name">${escapeHtml(item.name)}</div>
          ${item.note ? `<div class="note">${escapeHtml(item.note)}</div>` : ''}
          <div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">
            ${['wishlist','planned','visited'].map(s => `
              <button class="btn btn-sm" onclick="changeStatus('${item.id}','${s}')"
                style="padding:4px 10px;font-size:.72rem;${item.status===s?'background:var(--terra);color:#fff':'background:var(--sand);color:var(--brown2)'}">
                ${statusEmoji[s]} ${s.charAt(0).toUpperCase()+s.slice(1)}
              </button>`).join('')}
          </div>
        </div>
        <button class="del-btn" onclick="deleteItem('${item.id}')" aria-label="Delete ${item.name}">✕</button>
      </div>
    `).join('');
  }

  renderStats(all);
}

function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

/* ── Stats ── */
function renderStats(all) {
  const el = document.getElementById('trackerStats');
  if (!el) return;
  const counts = { wishlist: 0, planned: 0, visited: 0 };
  all.forEach(i => counts[i.status]++);
  el.innerHTML = [
    { label:'💛 Wishlist', val: counts.wishlist, bg:'#fef3c7', col:'#92400e' },
    { label:'💙 Planned',  val: counts.planned,  bg:'#dbeafe', col:'#1e40af' },
    { label:'💚 Visited',  val: counts.visited,  bg:'#d1fae5', col:'#065f46' },
  ].map(s => `
    <div style="background:${s.bg};border-radius:var(--r-md);padding:16px;text-align:center">
      <div style="font-family:var(--ff-head);font-size:1.8rem;font-weight:800;color:${s.col}">${s.val}</div>
      <div style="font-size:.78rem;font-weight:600;color:${s.col};margin-top:2px">${s.label}</div>
    </div>
  `).join('');
}

/* ── Add item ── */
document.getElementById('addTrackBtn')?.addEventListener('click', () => {
  const name   = document.getElementById('trackDest')?.value.trim();
  const note   = document.getElementById('trackNote')?.value.trim();
  const status = document.getElementById('trackStatus')?.value || 'wishlist';
  if (!name) { showToast('⚠️ Please enter a destination name'); return; }

  const items = getItems();
  items.push({ id: Date.now().toString(), name, note, status, addedAt: new Date().toLocaleDateString() });
  saveItems(items);
  renderTracker();
  document.getElementById('trackDest').value = '';
  document.getElementById('trackNote').value = '';
  showToast(`📍 ${name} added to tracker!`);
});

/* ── Enter key on input ── */
document.getElementById('trackDest')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('addTrackBtn')?.click();
});

/* ── Change status ── */
window.changeStatus = function(id, newStatus) {
  const items = getItems();
  const item  = items.find(i => i.id === id);
  if (!item) return;
  item.status = newStatus;
  saveItems(items);
  renderTracker();
};

/* ── Delete item ── */
window.deleteItem = function(id) {
  const items = getItems().filter(i => i.id !== id);
  saveItems(items);
  renderTracker();
  showToast('🗑️ Destination removed');
};

/* ── Filter buttons ── */
document.querySelectorAll('.filter-btn[data-tfilter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn[data-tfilter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.tfilter;
    renderTracker();
  });
});

/* ── Init ── */
renderTracker();

/* ── Seed wishlist items from destinations page ── */
(function seedFromWishlist() {
  const wishlist = Store.get('tn_wishlist') || [];
  const tracker  = getItems();
  const trackerNames = tracker.map(t => t.name.toLowerCase());
  let added = 0;
  wishlist.forEach(w => {
    if (!trackerNames.includes(w.name.toLowerCase())) {
      tracker.push({ id: Date.now().toString() + added, name: w.name, note: `Saved from Destinations`, status: w.status || 'wishlist', addedAt: new Date().toLocaleDateString() });
      added++;
    }
  });
  if (added) { saveItems(tracker); renderTracker(); }
})();