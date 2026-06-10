// ============================================================
// feedback.js  –  Feedback & Support page
// ============================================================

/* ── FAQ Data ── */
const FAQS = [
  { q: 'How do I plan a trip using TravelNest?', a: 'Start with our Destination Explorer to find where you want to go, then head to the Budget Planner to estimate your costs. You can also use the Trip Generator if you\'re feeling spontaneous!', cat: 'planning' },
  { q: 'Is TravelNest free to use?', a: 'Yes! All features on TravelNest are completely free — from browsing destinations and planning budgets to generating random trips and setting travel moods.', cat: 'account' },
  { q: 'How does the Budget Planner calculate costs?', a: 'The Budget Planner uses your inputs for flights, accommodation, food, transport, activities, and miscellaneous expenses. It multiplies per-day costs by your trip duration and per-person costs by your traveller count to give a total estimate.', cat: 'budget' },
  { q: 'Can I save my wishlist and budget plans?', a: 'Yes! Your wishlist, budget plans, tracker entries, and generation history are all saved automatically in your browser\'s localStorage. They persist between sessions on the same device and browser.', cat: 'account' },
  { q: 'How does the Random Trip Generator work?', a: 'The generator scores destinations against your preferences (vibe, climate, budget level, and duration), then selects from the top matches with a small random element to keep results varied and surprising.', cat: 'planning' },
  { q: 'Are the budget figures in the planner accurate?', a: 'The Budget Planner uses your own estimates — it\'s a calculation tool, not a price feed. The figures you enter should be based on current research from booking sites. We recommend checking Skyscanner, Booking.com, and local blogs for up-to-date prices.', cat: 'budget' },
  { q: 'What are the ambient sounds on the Mood page?', a: 'The ambient sounds are procedurally generated using the Web Audio API — no audio files are downloaded. They use layered noise filters and oscillators to simulate ocean waves, rain, forest birds, city buzz, and more.', cat: 'technical' },
  { q: 'Does TravelNest work offline?', a: 'TravelNest supports Progressive Web App (PWA) installation. Once installed, cached pages can load without internet. However, some features depend on live data. Adding it to your home screen enables offline-first support.', cat: 'technical' },
  { q: 'How do I change the currency in the Budget Planner?', a: 'Use the Currency dropdown in the Budget Planner form. All displayed amounts will update instantly to reflect the selected currency symbol. Note that exchange rate conversion is not applied — values are in your chosen currency as entered.', cat: 'budget' },
  { q: 'Can I suggest a new destination?', a: 'Absolutely! Use the Feedback form on this page, choose "Feature Request" as the subject, and describe the destination you\'d love to see added. We regularly update our destination database based on user suggestions.', cat: 'planning' },
  { q: 'Why aren\'t my saved items showing on a different device?', a: 'TravelNest saves data to your browser\'s localStorage, which is device and browser specific. Data does not sync across devices. We\'re working on account-based cloud sync as a future feature.', cat: 'technical' },
  { q: 'How do I report a bug or technical issue?', a: 'Use the contact form on this page and select "Report a Bug" as the subject. Please describe the issue, what browser you\'re using, and any steps to reproduce the problem. We aim to fix critical bugs within 48 hours.', cat: 'technical' },
];

/* ── Render FAQs ── */
let faqFilter = 'all';

function renderFAQs() {
  const list = document.getElementById('faqList');
  if (!list) return;
  const filtered = faqFilter === 'all' ? FAQS : FAQS.filter(f => f.cat === faqFilter);

  if (!filtered.length) {
    list.innerHTML = '<p style="color:var(--brown2);padding:20px 0">No FAQs in this category yet.</p>';
    return;
  }

  list.innerHTML = filtered.map((faq, i) => `
    <div class="faq-item" id="faq-${i}">
      <button class="faq-q" aria-expanded="false" aria-controls="faq-a-${i}">
        ${faq.q}
        <span class="arrow" aria-hidden="true">▼</span>
      </button>
      <div class="faq-a" id="faq-a-${i}" role="region">
        ${faq.a}
      </div>
    </div>
  `).join('');

  // Accordion behaviour
  list.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      list.querySelectorAll('.faq-item').forEach(x => {
        x.classList.remove('open');
        x.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      // Open clicked if it was closed
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ── FAQ filter buttons ── */
document.querySelectorAll('.filter-btn[data-faq]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn[data-faq]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    faqFilter = btn.dataset.faq;
    renderFAQs();
  });
});

renderFAQs();

/* ── Star Rating ── */
let selectedRating = 0;
const stars = document.querySelectorAll('.star');

stars.forEach(star => {
  star.addEventListener('click', () => {
    selectedRating = parseInt(star.dataset.val);
    document.getElementById('ratingVal').value = selectedRating;
    updateStars(selectedRating);
  });
  star.addEventListener('mouseenter', () => updateStars(parseInt(star.dataset.val)));
  star.addEventListener('mouseleave', () => updateStars(selectedRating));
});

function updateStars(n) {
  stars.forEach(s => s.classList.toggle('active', parseInt(s.dataset.val) <= n));
}

/* ── Character counter ── */
const messageEl  = document.getElementById('message');
const charCount  = document.getElementById('charCount');
const MAX_CHARS  = 500;

messageEl?.addEventListener('input', () => {
  const len = messageEl.value.length;
  if (charCount) {
    charCount.textContent = `${len} / ${MAX_CHARS}`;
    charCount.style.color = len > MAX_CHARS * 0.9 ? 'var(--terra)' : 'var(--gray3)';
  }
  if (len > MAX_CHARS) messageEl.value = messageEl.value.substring(0, MAX_CHARS);
});

/* ── Validation helpers ── */
function setError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
}
function clearErrors() {
  ['fnameErr','lnameErr','emailErr','phoneErr','subjectErr','messageErr','termsErr']
    .forEach(id => setError(id, ''));
  document.querySelectorAll('.form-control.error').forEach(el => el.classList.remove('error'));
}
function markError(fieldId, errId, msg) {
  const field = document.getElementById(fieldId);
  if (field) field.classList.add('error');
  setError(errId, msg);
}

/* ── Form validation & submit ── */
document.getElementById('feedbackForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();

  const fname   = document.getElementById('fname')?.value.trim();
  const lname   = document.getElementById('lname')?.value.trim();
  const email   = document.getElementById('email')?.value.trim();
  const phone   = document.getElementById('phone')?.value.trim();
  const subject = document.getElementById('subject')?.value;
  const message = document.getElementById('message')?.value.trim();
  const terms   = document.getElementById('terms')?.checked;
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRe = /^[+\d\s\-().]{7,20}$/;

  let valid = true;

  if (!fname) { markError('fname', 'fnameErr', 'First name is required.'); valid = false; }
  else if (fname.length < 2) { markError('fname', 'fnameErr', 'Must be at least 2 characters.'); valid = false; }

  if (!lname) { markError('lname', 'lnameErr', 'Last name is required.'); valid = false; }
  else if (lname.length < 2) { markError('lname', 'lnameErr', 'Must be at least 2 characters.'); valid = false; }

  if (!email) { markError('email', 'emailErr', 'Email address is required.'); valid = false; }
  else if (!emailRe.test(email)) { markError('email', 'emailErr', 'Please enter a valid email address.'); valid = false; }

  if (phone && !phoneRe.test(phone)) { markError('phone', 'phoneErr', 'Please enter a valid phone number.'); valid = false; }

  if (!subject) { markError('subject', 'subjectErr', 'Please select a subject.'); valid = false; }

  if (!message) { markError('message', 'messageErr', 'Message is required.'); valid = false; }
  else if (message.length < 20) { markError('message', 'messageErr', 'Message must be at least 20 characters.'); valid = false; }

  if (!terms) { setError('termsErr', 'You must accept the Privacy Policy to continue.'); valid = false; }

  if (!valid) {
    // Scroll to first error
    const firstErr = document.querySelector('.form-control.error');
    if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  // Save submission
  const submission = {
    id: Date.now(),
    name: `${fname} ${lname}`,
    email,
    subject,
    rating: selectedRating,
    message,
    newsletter: document.getElementById('newsletter2')?.checked,
    submittedAt: new Date().toLocaleString(),
  };
  Store.push('tn_submissions', submission);

  // Show success
  document.getElementById('feedbackForm').style.display = 'none';
  document.getElementById('successMsg').classList.add('show');
  showToast('✅ Message sent successfully!');
});

/* ── Live validation on blur ── */
document.getElementById('fname')?.addEventListener('blur', function() {
  if (!this.value.trim()) markError('fname', 'fnameErr', 'First name is required.');
  else if (this.value.trim().length < 2) markError('fname', 'fnameErr', 'Must be at least 2 characters.');
  else { this.classList.remove('error'); setError('fnameErr', ''); }
});

document.getElementById('email')?.addEventListener('blur', function() {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!this.value.trim()) markError('email', 'emailErr', 'Email address is required.');
  else if (!re.test(this.value.trim())) markError('email', 'emailErr', 'Please enter a valid email address.');
  else { this.classList.remove('error'); setError('emailErr', ''); }
});

document.getElementById('message')?.addEventListener('blur', function() {
  if (!this.value.trim()) markError('message', 'messageErr', 'Message is required.');
  else if (this.value.trim().length < 20) markError('message', 'messageErr', 'Message must be at least 20 characters.');
  else { this.classList.remove('error'); setError('messageErr', ''); }
});