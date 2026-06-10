// ============================================================
// destinations.js  –  Destination Explorer
// ============================================================

/* ── Destination Data ── */
const DESTINATIONS = [
  { id: 1, name: 'Paris', country: 'France', region: 'europe', emoji: '🗼',
    tag: 'Romance', budget: 180, rating: 4.9, days: '5–7',
    climate: 'Temperate', best: 'Apr–Jun',
    img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&q=80',
    desc: 'The City of Light dazzles with iconic landmarks, world-class cuisine, and an unmatched cultural scene. Stroll cobbled Montmartre streets, admire the Eiffel Tower at dusk, and linger over café au lait.',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Montmartre', 'Versailles', 'Seine River Cruise'] },
  { id: 2, name: 'Bali', country: 'Indonesia', region: 'asia', emoji: '🌿',
    tag: 'Tropical', budget: 60, rating: 4.8, days: '7–14',
    climate: 'Tropical', best: 'Apr–Oct',
    img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=500&q=80',
    desc: 'Lush rice terraces, ancient temples, and idyllic beaches make Bali a tropical paradise. Ubud\'s arts scene and Seminyak\'s sunset beaches offer something for every traveller.',
    highlights: ['Tanah Lot Temple', 'Tegallalang Rice Terraces', 'Kuta Beach', 'Uluwatu', 'Ubud Monkey Forest'] },
  { id: 3, name: 'Rome', country: 'Italy', region: 'europe', emoji: '🏛️',
    tag: 'History', budget: 140, rating: 4.8, days: '4–6',
    climate: 'Mediterranean', best: 'Sep–Nov',
    img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=500&q=80',
    desc: 'Walk in the footsteps of emperors through the Colosseum, toss a coin in the Trevi Fountain, and taste the finest gelato on cobblestone piazzas.',
    highlights: ['Colosseum', 'Vatican Museums', 'Trevi Fountain', 'Pantheon', 'Trastevere'] },
  { id: 4, name: 'Kyoto', country: 'Japan', region: 'asia', emoji: '⛩️',
    tag: 'Culture', budget: 120, rating: 4.9, days: '5–7',
    climate: 'Temperate', best: 'Mar–May',
    img: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=500&q=80',
    desc: 'Japan\'s ancient capital preserves over 1,600 Buddhist temples, exquisite zen gardens, and the mesmerising Fushimi Inari shrine with its thousands of vermilion torii gates.',
    highlights: ['Fushimi Inari', 'Arashiyama Bamboo Grove', 'Kinkaku-ji', 'Gion District', 'Philosopher\'s Path'] },
  { id: 5, name: 'Santorini', country: 'Greece', region: 'europe', emoji: '🏖️',
    tag: 'Scenic', budget: 200, rating: 4.8, days: '4–6',
    climate: 'Mediterranean', best: 'Jun–Aug',
    img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=500&q=80',
    desc: 'Iconic blue-domed churches perched above volcanic cliffs, world-famous sunsets over the caldera, and crystalline Aegean waters make Santorini Greece\'s crown jewel.',
    highlights: ['Oia Sunset', 'Red Beach', 'Akrotiri Archaeological Site', 'Wine Tasting', 'Caldera Sailing'] },
  { id: 6, name: 'New York City', country: 'USA', region: 'americas', emoji: '🗽',
    tag: 'Urban', budget: 250, rating: 4.7, days: '5–7',
    climate: 'Continental', best: 'Sep–Nov',
    img: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=500&q=80',
    desc: 'The city that never sleeps — from the neon blaze of Times Square to the serene paths of Central Park, NYC pulses with infectious energy and endless possibilities.',
    highlights: ['Central Park', 'Times Square', 'The Met', 'Brooklyn Bridge', 'High Line'] },
  { id: 7, name: 'Machu Picchu', country: 'Peru', region: 'americas', emoji: '🏔️',
    tag: 'Adventure', budget: 90, rating: 4.9, days: '3–5',
    climate: 'Subtropical', best: 'May–Sep',
    img: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500&q=80',
    desc: 'The lost city of the Incas, draped in mist high in the Andes, is one of the world\'s most awe-inspiring archaeological wonders.',
    highlights: ['Inca Trail', 'Sun Gate', 'Huayna Picchu', 'Aguas Calientes', 'Sacred Valley'] },
  { id: 8, name: 'Sydney', country: 'Australia', region: 'oceania', emoji: '🦘',
    tag: 'Coastal', budget: 170, rating: 4.7, days: '5–7',
    climate: 'Temperate', best: 'Sep–Nov',
    img: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=500&q=80',
    desc: 'Sydney\'s stunning harbour, flanked by the iconic Opera House and Harbour Bridge, sets the stage for a city that blends cosmopolitan culture with beautiful beaches.',
    highlights: ['Sydney Opera House', 'Bondi Beach', 'Harbour Bridge Climb', 'The Rocks', 'Manly Ferry'] },
  { id: 9, name: 'Cape Town', country: 'South Africa', region: 'africa', emoji: '🌍',
    tag: 'Scenic', budget: 80, rating: 4.8, days: '5–8',
    climate: 'Mediterranean', best: 'Nov–Mar',
    img: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=500&q=80',
    desc: 'Table Mountain looms majestically over a city where African wildlife, vineyards, and pristine beaches converge in spectacular fashion.',
    highlights: ['Table Mountain', 'Cape of Good Hope', 'Boulders Penguin Colony', 'Winelands', 'Robben Island'] },
  { id: 10, name: 'Istanbul', country: 'Turkey', region: 'europe', emoji: '🕌',
    tag: 'History', budget: 70, rating: 4.8, days: '5–7',
    climate: 'Mediterranean', best: 'Apr–May',
    img: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=500&q=80',
    desc: 'Where East meets West — Istanbul\'s skyline of minarets and domes, the Grand Bazaar\'s sensory maze, and the Bosphorus strait make it utterly unique.',
    highlights: ['Hagia Sophia', 'Grand Bazaar', 'Topkapi Palace', 'Bosphorus Cruise', 'Blue Mosque'] },
  { id: 11, name: 'Reykjavik', country: 'Iceland', region: 'europe', emoji: '🌌',
    tag: 'Nature', budget: 220, rating: 4.7, days: '5–7',
    climate: 'Subarctic', best: 'Jun–Aug',
    img: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=500&q=80',
    desc: 'Iceland\'s quirky capital is your gateway to otherworldly landscapes: glaciers, geysers, volcanic fields, and the ethereal Northern Lights.',
    highlights: ['Northern Lights', 'Golden Circle', 'Blue Lagoon', 'Gullfoss Falls', 'Silfra Snorkelling'] },
  { id: 12, name: 'Bangkok', country: 'Thailand', region: 'asia', emoji: '🛕',
    tag: 'Culture', budget: 50, rating: 4.7, days: '4–6',
    climate: 'Tropical', best: 'Nov–Feb',
    img: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=500&q=80',
    desc: 'Bangkok explodes the senses with golden temples, street food markets sizzling at midnight, rooftop bars, and a chaotic energy that is completely addictive.',
    highlights: ['Wat Phra Kaew', 'Floating Markets', 'Khao San Road', 'Chatuchak Market', 'Chao Phraya River'] },
  { id: 13, name: 'Dubrovnik', country: 'Croatia', region: 'europe', emoji: '⚓',
    tag: 'Coastal', budget: 130, rating: 4.8, days: '3–5',
    climate: 'Mediterranean', best: 'May–Sep',
    img: 'https://images.unsplash.com/photo-1555990538-c4c7a3bfc08c?w=500&q=80',
    desc: 'The "Pearl of the Adriatic" — walk the ancient city walls above a jewel-blue sea, explore baroque churches, and sample the finest Dalmatian seafood.',
    highlights: ['City Walls', 'Stradun Promenade', 'Fort Lovrijenac', 'Lokrum Island', 'Cable Car View'] },
  { id: 14, name: 'Marrakech', country: 'Morocco', region: 'africa', emoji: '🏮',
    tag: 'Culture', budget: 55, rating: 4.7, days: '4–6',
    climate: 'Semi-arid', best: 'Oct–Apr',
    img: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=500&q=80',
    desc: 'Dive into a labyrinth of souks, inhale clouds of exotic spices, rest in lush riads, and let the call to prayer echo across Jemaa el-Fnaa square.',
    highlights: ['Jemaa el-Fnaa', 'Bahia Palace', 'Majorelle Garden', 'Medina Souks', 'Atlas Mountains'] },
  { id: 15, name: 'Rio de Janeiro', country: 'Brazil', region: 'americas', emoji: '🌅',
    tag: 'Beaches', budget: 100, rating: 4.7, days: '5–8',
    climate: 'Tropical', best: 'Dec–Mar',
    img: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=500&q=80',
    desc: 'Christ the Redeemer spreads his arms over a city of samba rhythms, Carnival fever, and the golden sweep of Copacabana and Ipanema beaches.',
    highlights: ['Christ the Redeemer', 'Copacabana Beach', 'Sugarloaf Mountain', 'Lapa Arches', 'Santa Teresa'] },
  { id: 16, name: 'Queenstown', country: 'New Zealand', region: 'oceania', emoji: '🪂',
    tag: 'Adventure', budget: 160, rating: 4.8, days: '5–7',
    climate: 'Temperate', best: 'Nov–Feb',
    img: 'https://images.unsplash.com/photo-1589802829985-817e51171b92?w=500&q=80',
    desc: 'The adventure capital of the world — bungee jump over glacier lakes, ski world-class slopes, or simply soak in the jaw-dropping Remarkables scenery.',
    highlights: ['Bungee Jumping', 'Milford Sound', 'Skyline Gondola', 'Queenstown Gardens', 'Wine Tours'] },
];

/* ── State ── */
let activeFilter = 'all';
let activeSort   = 'name';
let searchQuery  = '';

/* ── Render grid ── */
function renderDestinations() {
  let list = [...DESTINATIONS];

  // Filter by region
  if (activeFilter !== 'all') {
    list = list.filter(d => d.region === activeFilter);
  }

  // Search
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.country.toLowerCase().includes(q) ||
      d.tag.toLowerCase().includes(q) ||
      d.desc.toLowerCase().includes(q)
    );
  }

  // Sort
  if (activeSort === 'name')   list.sort((a, b) => a.name.localeCompare(b.name));
  if (activeSort === 'budget') list.sort((a, b) => a.budget - b.budget);
  if (activeSort === 'rating') list.sort((a, b) => b.rating - a.rating);

  const grid = document.getElementById('destGrid');
  const none = document.getElementById('noResults');
  const count = document.getElementById('resultCount');

  count.textContent = `${list.length} destination${list.length !== 1 ? 's' : ''}`;

  if (!list.length) {
    grid.innerHTML = '';
    none.classList.remove('hidden');
    return;
  }
  none.classList.add('hidden');

  grid.innerHTML = list.map(d => `
    <div class="card" style="cursor:pointer" onclick="openModal(${d.id})" tabindex="0"
         role="article" aria-label="${d.name}, ${d.country}">
      <div style="position:relative;height:200px;overflow:hidden;background:${regionGradient(d.region)};">
        <img
          src="${d.img}"
          alt="${d.name}, ${d.country}"
          style="width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s ease;"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
          onmouseover="this.style.transform='scale(1.06)'"
          onmouseout="this.style.transform='scale(1)'"
        />
        <div style="display:none;width:100%;height:100%;align-items:center;justify-content:center;font-size:3.5rem;position:absolute;inset:0;">${d.emoji}</div>
        <div style="position:absolute;top:10px;right:10px;background:rgba(0,0,0,.45);color:#fff;font-size:.65rem;font-weight:700;padding:3px 9px;border-radius:100px;backdrop-filter:blur(4px);">⭐ ${d.rating}</div>
      </div>
      <div class="card-body">
        <div class="card-tag">${d.tag} • ${d.country}</div>
        <h3 class="card-title">${d.name}</h3>
        <p class="card-desc">${d.desc.substring(0, 100)}…</p>
        <div class="card-meta">
          <span>💰 $${d.budget}/day</span>
          <span>🗓️ ${d.days} days</span>
          <span>🌤️ ${d.climate}</span>
        </div>
      </div>
    </div>
  `).join('');

  // keyboard support
  grid.querySelectorAll('.card').forEach(card => {
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') card.click();
    });
  });
}

function regionGradient(r) {
  const g = {
    europe:   'linear-gradient(135deg,#1a3a4a,#2d5a6b)',
    asia:     'linear-gradient(135deg,#3d1a2e,#6b2d4a)',
    americas: 'linear-gradient(135deg,#1a3d2b,#2d6b4a)',
    oceania:  'linear-gradient(135deg,#1a2a4a,#2d4a7b)',
    africa:   'linear-gradient(135deg,#4a2d1a,#7b4a2d)',
  };
  return g[r] || 'linear-gradient(135deg,var(--sand),var(--gray1))';
}

/* ── Modal ── */
function openModal(id) {
  const d = DESTINATIONS.find(x => x.id === id);
  if (!d) return;

  document.getElementById('modalHero').innerHTML =
    `<div style="position:relative;width:100%;height:100%;overflow:hidden;background:${regionGradient(d.region)};">
       <img src="${d.img}" alt="${d.name}" style="width:100%;height:100%;object-fit:cover;display:block;"
         onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
       <div style="display:none;width:100%;height:100%;align-items:center;justify-content:center;font-size:5rem;position:absolute;inset:0;">${d.emoji}</div>
     </div>`;
  document.getElementById('modalTitle').textContent = `${d.name}, ${d.country}`;
  document.getElementById('modalSub').textContent   = `${d.tag} • Best visited: ${d.best} • ${d.days} days recommended`;
  document.getElementById('modalDesc').textContent  = d.desc;

  document.getElementById('modalFacts').innerHTML = `
    <div class="modal-fact"><div class="val">$${d.budget}</div><div class="lbl">Per Day Est.</div></div>
    <div class="modal-fact"><div class="val">⭐ ${d.rating}</div><div class="lbl">Rating</div></div>
    <div class="modal-fact"><div class="val">${d.climate}</div><div class="lbl">Climate</div></div>
  `;

  document.getElementById('modalHighlights').innerHTML = `
    <div style="font-size:.78rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--terra);margin-bottom:10px">Top Highlights</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px">
      ${d.highlights.map(h => `<span style="background:var(--sand);padding:5px 12px;border-radius:100px;font-size:.8rem;color:var(--brown2)">${h}</span>`).join('')}
    </div>
  `;

  document.getElementById('modalSave').onclick = () => {
    saveWishlist(d);
  };

  const overlay = document.getElementById('destModal');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  overlay.focus();
}

function closeModal() {
  const overlay = document.getElementById('destModal');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function saveWishlist(d) {
  const list = Store.get('tn_wishlist') || [];
  if (list.find(x => x.id === d.id)) {
    showToast(`${d.emoji} ${d.name} is already in your wishlist`);
    return;
  }
  list.push({ id: d.id, name: d.name, country: d.country, emoji: d.emoji, status: 'wishlist' });
  Store.set('tn_wishlist', list);
  showToast(`💛 ${d.name} added to wishlist!`);
}

/* ── Event listeners ── */
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalClose2').addEventListener('click', closeModal);
document.getElementById('destModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// Search
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', debounce(() => {
  searchQuery = searchInput.value.trim();
  renderDestinations();
}));

// Region filters
document.querySelectorAll('.filter-btn[data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn[data-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderDestinations();
  });
});

// Sort
document.querySelectorAll('.filter-btn[data-sort]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn[data-sort]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeSort = btn.dataset.sort;
    renderDestinations();
  });
});

// Initial render
renderDestinations();


