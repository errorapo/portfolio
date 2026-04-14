/* ── Navbar: add .scrolled class when user scrolls ── */
const navbar = document.getElementById('navbar');

// FIX 1: Null check before attaching scroll listener
if (navbar) {
  window.addEventListener('scroll', handleScroll, { passive: true });
}

/* ── Scroll reveal — trigger immediately on load too ── */

// FIX 3: Cache DOM query once instead of re-querying on every scroll
const revealEls = document.querySelectorAll('.reveal');

function checkReveal() {
  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 100) {
      el.classList.add('visible');
    }
  });
}

// FIX 2: Merge both scroll handlers into one debounced listener
let scrollTimer = null;
function handleScroll() {
  if (scrollTimer) return;
  scrollTimer = requestAnimationFrame(() => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }
    checkReveal();
    scrollTimer = null;
  });
}

window.addEventListener('scroll', handleScroll, { passive: true });
window.addEventListener('load', checkReveal);
checkReveal();

/* ── Contact submit ── */
const contactForm = document.getElementById('c-email');
const contactOk   = document.getElementById('c-ok');
const contactBtn  = document.getElementById('c-submit');
const contactErr  = document.getElementById('c-error');
const errMsg      = document.getElementById('c-error-msg');

// Strict email regex: no spaces, proper domain, TLD min 2 chars
const strictEmail = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

function showError(msg) {
  if (errMsg)      errMsg.textContent = msg;
  if (contactErr)  contactErr.style.display = 'block';
  if (contactOk)   contactOk.style.display  = 'none';
  if (contactForm) {
    contactForm.style.border = '1.5px solid #e53935';
  }
}

function clearError() {
  if (contactErr)  contactErr.style.display = 'none';
  if (contactForm) contactForm.style.border = '';
}

function showSuccess() {
  if (contactOk)   { contactOk.style.display = 'block'; contactOk.classList.add('show'); }
  if (contactErr)  contactErr.style.display = 'none';
  if (contactForm) contactForm.style.border = '1.5px solid #4ade80';
}

// Clear error only when user starts re-typing after a failed attempt
if (contactForm) {
  contactForm.addEventListener('input', () => {
    if (contactForm.style.border.includes('#e53935')) {
      clearError();
    }
  });
}

// FIX 7: Wire up via addEventListener — validate ONLY on submit click
// FIX 6: Null checks on all contact elements
if (contactBtn) {
  contactBtn.addEventListener('click', () => {
    if (!contactForm) return;

    const email = contactForm.value.trim();

    if (!email)                                    { showError('Email cannot be empty.'); return; }
    if (email.includes(' '))                       { showError('Spaces are not allowed — e.g. "er ror@gmail.com" is invalid.'); return; }
    if (!email.includes('@'))                      { showError('Missing @ symbol — e.g. "errorgmail.com" is invalid.'); return; }
    if (email.split('@')[0] === '')                { showError('Enter something before @ — e.g. "error@gmail.com".'); return; }
    if (email.split('@')[1]?.startsWith('.'))      { showError('Domain cannot start with a dot — like "error@.com".'); return; }
    if (!email.includes('.'))                      { showError('Domain must have a dot — e.g. "error@gmail.com".'); return; }
    if (!strictEmail.test(email))                  { showError('Invalid format. Use something like error24@gmail.com'); return; }

    showSuccess();
    contactForm.value = '';
    setTimeout(() => {
      clearError();
      if (contactForm) contactForm.style.border = '';
      if (contactOk)   { contactOk.style.display = 'none'; contactOk.classList.remove('show'); }
    }, 4000);
  });
}

/* ── Word grid flicker animation ── */
const wgrid = document.getElementById('wgrid');

// FIX 4: Store interval reference so it can be cleared later
let flickerTimer = null;

if (wgrid) {
  const spans = wgrid.querySelectorAll('span');

  flickerTimer = setInterval(() => {
    spans.forEach(s => {
      s.style.opacity = (Math.random() * 0.55 + 0.2).toFixed(2);
    });
  }, 1100);
}

// Call this when the page/component is torn down to avoid memory leaks
// e.g. in a SPA: clearInterval(flickerTimer);