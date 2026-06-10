// ============================================================
// home.js  –  Home page specific JS
// ============================================================

/* ── Auto-Rotating Hero Quotes ── */
const HERO_SLIDES = [
  {
    quote: "The world is a book, and those who do not travel read only one page.",
    author: "Saint Augustine",
    highlight: "Paris, France",
    sub: "City of Light • Romance • Art",
    img: "../images/paris.jpeg",
    bg: "linear-gradient(135deg,#1a3a4a 0%,#2d5a6b 100%)"
  },
  {
    quote: "Travel is the only thing you buy that makes you richer.",
    author: "Anonymous",
    highlight: "Bali, Indonesia",
    sub: "Tropical Paradise • Culture • Surf",
    img: "../images/bali.jpg",
    bg: "linear-gradient(135deg,#1a3a1a 0%,#2d6b3a 100%)"
  },
  {
    quote: "Not all those who wander are lost.",
    author: "J.R.R. Tolkien",
    highlight: "Kyoto, Japan",
    sub: "Ancient Temples • Zen Gardens",
    img: "../images/kyoto.jpeg",
    bg: "linear-gradient(135deg,#2a1a3a 0%,#4a2d6b 100%)"
  },
  {
    quote: "Life is either a daring adventure or nothing at all.",
    author: "Helen Keller",
    highlight: "Santorini, Greece",
    sub: "Caldera Views • Greek Islands",
    img: "../images/santorini.jpg",
    bg: "linear-gradient(135deg,#1a2a4a 0%,#2d4a8b 100%)"
  },
  {
    quote: "To travel is to live.",
    author: "Hans Christian Andersen",
    highlight: "Rome, Italy",
    sub: "Eternal City • History • Culture",
    img: "../images/rome.jpg",
    bg: "linear-gradient(135deg,#3a1a0a 0%,#6b2d1a 100%)"
  }
];

let currentSlide = 0;
let slideTimer = null;

function buildHeroSection() {
  const heroSection = document.getElementById('home');
  if (!heroSection) return;

  heroSection.innerHTML = `
    <div class="hero-bg" id="heroBg"></div>
    <div class="hero-overlay"></div>

    <div class="hero-grid">
      <!-- LEFT: Text Content -->
      <div class="hero-content">
        <div class="hero-badge fade-up">✈️ &nbsp; Your next adventure awaits</div>
        <h1 class="hero-title fade-up delay-1">
          Discover<br><em>Extraordinary</em><br>Destinations
        </h1>

        <!-- Quote rotator -->
        <div class="hero-quote-wrap fade-up delay-2">
          <div class="quote-bar"></div>
          <div class="hero-quote-text" id="heroQuoteText">
            "The world is a book, and those who do not travel read only one page."
          </div>
          <div class="hero-quote-author" id="heroQuoteAuthor">— Saint Augustine</div>
        </div>

        <div class="hero-actions fade-up delay-3">
          <a href="destinations.html" class="btn btn-primary btn-lg">Explore Destinations</a>
          <a href="generator.html" class="btn btn-secondary btn-lg">Surprise Me 🎲</a>
        </div>

        <!-- Slide dots -->
        <div class="hero-dots" id="heroDots"></div>
      </div>

      <!-- RIGHT: Destination Image Card -->
      <div class="hero-right fade-up delay-2">
        <div class="hero-img-card" id="heroImgCard">
          <img id="heroSlideImg" src="../images/paris.jpeg" alt="Paris" />
          <div class="hero-img-overlay">
            <div class="hero-img-badge">📍 Featured Destination</div>
            <div class="hero-img-name" id="heroImgName">Paris, France</div>
            <div class="hero-img-sub" id="heroImgSub">City of Light • Romance • Art</div>
          </div>
        </div>
        <!-- DOTD card overlapping -->
        <div class="dotd-floating" id="dotdCard">
          <div class="dotd-pulse"></div>
          <div class="dotd-label">DESTINATION OF THE DAY</div>
          <div class="dotd-name" id="dotdName">—</div>
          <div class="dotd-country" id="dotdCountry">—</div>
          <a href="destinations.html" class="dotd-btn">Explore →</a>
        </div>
      </div>
    </div>

    <div class="scroll-indicator">
      <span style="font-size:.65rem;letter-spacing:.12em">SCROLL</span>
      <div class="arrow"></div>
    </div>
  `;

  buildDots();
  setSlide(0, false);
  startAutoSlide();
}

function buildDots() {
  const dotsEl = document.getElementById('heroDots');
  if (!dotsEl) return;
  dotsEl.innerHTML = HERO_SLIDES.map((_, i) =>
    `<button class="hero-dot${i === 0 ? ' active' : ''}" onclick="setSlide(${i},true)" aria-label="Slide ${i+1}"></button>`
  ).join('');
}

function setSlide(idx, resetTimer = true) {
  currentSlide = idx;
  const s = HERO_SLIDES[idx];

  // Update quote
  const qText = document.getElementById('heroQuoteText');
  const qAuth = document.getElementById('heroQuoteAuthor');
  if (qText && qAuth) {
    qText.classList.add('fading');
    setTimeout(() => {
      qText.textContent = `"${s.quote}"`;
      qAuth.textContent = `— ${s.author}`;
      qText.classList.remove('fading');
    }, 280);
  }

  // Update image
  const img = document.getElementById('heroSlideImg');
  const imgCard = document.getElementById('heroImgCard');
  const imgName = document.getElementById('heroImgName');
  const imgSub  = document.getElementById('heroImgSub');
  if (img && imgCard) {
    imgCard.classList.add('img-fade');
    setTimeout(() => {
      img.src = s.img;
      img.alt = s.highlight;
      if (imgName) imgName.textContent = s.highlight;
      if (imgSub)  imgSub.textContent  = s.sub;
      imgCard.classList.remove('img-fade');
    }, 280);
  }

  // Update hero bg colour
  const heroBg = document.getElementById('heroBg');
  if (heroBg) heroBg.style.background = s.bg;

  // Update dots
  document.querySelectorAll('.hero-dot').forEach((d, i) =>
    d.classList.toggle('active', i === idx)
  );

  if (resetTimer) {
    clearInterval(slideTimer);
    startAutoSlide();
  }
}

function startAutoSlide() {
  slideTimer = setInterval(() => {
    setSlide((currentSlide + 1) % HERO_SLIDES.length, false);
  }, 5000);
}

/* ── Destination of the Day (date-based logic) ── */
const DOTD_POOL = [
  { name: 'Kyoto', country: 'Japan' },
  { name: 'Santorini', country: 'Greece' },
  { name: 'Bali', country: 'Indonesia' },
  { name: 'Paris', country: 'France' },
  { name: 'Machu Picchu', country: 'Peru' },
  { name: 'Marrakech', country: 'Morocco' },
  { name: 'Cape Town', country: 'South Africa' },
  { name: 'Tokyo', country: 'Japan' },
  { name: 'Dubrovnik', country: 'Croatia' },
  { name: 'Reykjavik', country: 'Iceland' },
  { name: 'Maldives', country: 'Maldives' },
  { name: 'Lisbon', country: 'Portugal' },
  { name: 'Rio de Janeiro', country: 'Brazil' },
  { name: 'New York City', country: 'USA' },
  { name: 'Bangkok', country: 'Thailand' },
  { name: 'Rome', country: 'Italy' },
  { name: 'Queenstown', country: 'New Zealand' },
];

function initDOTD() {
  const today = new Date();
  // Day-of-year index so it changes every day
  const start = new Date(today.getFullYear(), 0, 0);
  const diff  = today - start;
  const dayOfYear = Math.floor(diff / 86400000);
  const pick = DOTD_POOL[dayOfYear % DOTD_POOL.length];

  const nameEl    = document.getElementById('dotdName');
  const countryEl = document.getElementById('dotdCountry');
  if (nameEl)    nameEl.textContent    = pick.name;
  if (countryEl) countryEl.textContent = pick.country;
}

/* ── Animated Stat Counters ── */
function animateCounter(el, target, duration = 1800) {
  const isLarge = target > 1000;
  const start = performance.now();
  function tick(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = Math.round(eased * target);
    if (isLarge)                        el.textContent = current.toLocaleString() + '+';
    else if (el.dataset.target === '98') el.textContent = current + '%';
    else                                el.textContent = current + '+';
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const statsEl = document.getElementById('stats');
if (statsEl && 'IntersectionObserver' in window) {
  let triggered = false;
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !triggered) {
      triggered = true;
      document.querySelectorAll('.num[data-target]').forEach(el => {
        animateCounter(el, parseInt(el.dataset.target, 10));
      });
    }
  }, { threshold: 0.3 });
  io.observe(statsEl);
}

/* ── Newsletter Form ── */
const newsletterForm = document.getElementById('newsletterForm');
const newsletterMsg  = document.getElementById('newsletterMsg');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailEl = document.getElementById('newsletterEmail');
    const email   = emailEl.value.trim();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRe.test(email)) {
      newsletterMsg.textContent = '⚠️ Please enter a valid email address.';
      newsletterMsg.style.display = 'block';
      emailEl.focus();
      return;
    }
    const subs = Store.get('tn_subscribers') || [];
    if (subs.includes(email)) {
      newsletterMsg.textContent = '👋 You\'re already subscribed!';
    } else {
      subs.push(email);
      Store.set('tn_subscribers', subs);
      newsletterMsg.textContent = '🎉 You\'re subscribed! Expect travel magic in your inbox.';
    }
    newsletterMsg.style.display = 'block';
    emailEl.value = '';
    showToast('✈️ Subscribed successfully!');
  });
}

/* ── Hero parallax on scroll ── */
window.addEventListener('scroll', () => {
  const bg = document.getElementById('heroBg');
  if (bg) bg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
}, { passive: true });

/* ── Destination card hover tilt ── */
document.querySelectorAll('.dest-card-big, .dest-card-sm').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width  / 2)) / rect.width;
    const dy = (e.clientY - (rect.top  + rect.height / 2)) / rect.height;
    card.style.transform = `perspective(800px) rotateY(${dx*5}deg) rotateX(${-dy*5}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .4s ease';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform .12s ease';
  });
});

/* ── Init ── */
buildHeroSection();
initDOTD();
