/* ===== Ascend Limitlessly — shared site settings =====
   Fill these in once; the footer, contact section and About video update on every page.
   Leave a value empty ('') to hide that item. */
window.SITE = {
  email: 'akashlenin51@gmail.com',
  phone: '+91 6380093301',
  whatsapp: '916380093301', // WhatsApp Business number that receives contact-form enquiries (country code + number, digits only)
  youtubeVideoId: 'zbxESpnDuHM',   // the part after watch?v= in your YouTube video link
  // All six icons always show. Paste a link to make an icon clickable; an empty one shows but does nothing.
  socials: {
    facebook: '',       // e.g. 'https://www.facebook.com/ascendlimitlessly'
    instagram: '',      // e.g. 'https://www.instagram.com/ascendlimitlessly'
    linkedin: 'https://www.linkedin.com/in/akash-lenin-2612aa24a',
    youtube: 'https://www.youtube.com/watch?v=L0CelXdlup8',   // swap for your channel link when you have it
    pinterest: 'https://www.pinterest.com/ascendlimitlesslywebsolutions'
    // whatsapp icon removed by request
  },

  // EmailJS (same account as your current site). Add the template ID to switch the form on.
  emailjs: { serviceId: 'service_cqihmsp', publicKey: 'GU5Xcrd0a_LfAQTJK', templateId: '' }
};

(() => {
  const S = window.SITE, ico = n => `<svg class="icon"><use href="#i-${n}"/></svg>`;
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const telHref = n => 'tel:' + n.replace(/[^\d+]/g, '');
  const NAMES = { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn', youtube: 'YouTube', pinterest: 'Pinterest' };
  const ICONS = { whatsapp: 'wa-solid' };
  const socialHTML = Object.keys(NAMES).map(k => {
    const u = S.socials[k] || '';
    return u ? `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${NAMES[k]}" title="${NAMES[k]}" class="s-${k}">${ico(ICONS[k] || k)}</a>`
             : `<a href="#" aria-label="${NAMES[k]} (link coming soon)" title="${NAMES[k]}" class="s-${k}" data-nolink>${ico(ICONS[k] || k)}</a>`;
  }).join('');
  document.addEventListener('click', e => { if (e.target.closest('[data-nolink]')) e.preventDefault(); });
  // footer socials
  const soc = document.getElementById('ftSocial');
  if (soc) soc.innerHTML = socialHTML;
  // footer contact
  const fc = document.getElementById('ftContact');
  if (fc) {
    if (S.phone) fc.insertAdjacentHTML('afterbegin', `<li>${ico('phone')}<a href="${telHref(S.phone)}">${esc(S.phone)}</a></li>`);
    if (S.email) fc.insertAdjacentHTML('afterbegin', `<li>${ico('mail')}<a href="mailto:${esc(S.email)}">${esc(S.email)}</a></li>`);
    fc.insertAdjacentHTML('beforeend', `<li>${ico('globe')}<a href="https://ascendlimitlessly.in" target="_blank" rel="noopener">ascendlimitlessly.in</a></li>`);
  }
  // contact section: socials, email, phone
  const cs = document.getElementById('cSocial');   // contact card: same icons as the footer
  if (cs) cs.innerHTML = socialHTML;
  document.querySelectorAll('[data-site-if]').forEach(el => { if (!S[el.dataset.siteIf]) el.remove(); });
  document.querySelectorAll('[data-site-email]').forEach(a => { a.href = 'mailto:' + S.email; const t = a.querySelector('span'); if (t) t.textContent = S.email; });
  document.querySelectorAll('[data-site-tel]').forEach(a => { a.href = telHref(S.phone); const t = a.querySelector('span'); if (t) t.textContent = S.phone; });
  const yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
})();

/* ---------- Text animations: headings rise in word by word, eyebrows wipe in ---------- */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const isClipText = el => { const cs = getComputedStyle(el); return (cs.webkitBackgroundClip || cs.backgroundClip) === 'text'; };
  const wrap = (node, idx) => {
    const w = document.createElement('span'); w.className = 'tw';
    const i = document.createElement('span'); i.className = 'tw__i'; i.style.setProperty('--i', idx.n++);
    w.appendChild(i); return [w, i];
  };
  const split = (el, idx) => {
    [...el.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const parts = n.textContent.split(/(\s+)/); if (!n.textContent.trim()) return;
        const frag = document.createDocumentFragment();
        parts.forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
          const [w, i] = wrap(n, idx); i.textContent = p; frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR' && n.tagName !== 'svg') {
        if (isClipText(n)) { const [w, i] = wrap(n, idx); n.replaceWith(w); i.appendChild(n); }
        else split(n, idx);
      }
    });
  };
  const init = () => {
    const heads = [...document.querySelectorAll('main h1, main h2, section h1, section h2, .ab-cta h2, .sv-cta h2')]
      .filter((h, k, a) => a.indexOf(h) === k && !h.closest('.hero') && !h.dataset.ta && h.textContent.trim());
    heads.forEach(h => {
      h.dataset.ta = '1';
      if (!h.hasAttribute('aria-label')) h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
      if (isClipText(h)) { h.classList.add('ta-fade'); return; }
      split(h, { n: 0 }); h.classList.add('ta');
      h.querySelectorAll('.tw').forEach(w => w.setAttribute('aria-hidden', 'true'));
    });
    const eyes = [...document.querySelectorAll('.eyebrow, .pill')].filter(e => !e.closest('.hero'));
    eyes.forEach(e => e.classList.add('ta-eye'));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { (e.target._ta || [e.target]).forEach(t => t.classList.add('ta-in')); io.unobserve(e.target); }
    }), { threshold: .2, rootMargin: '0px 0px -6% 0px' });
    heads.forEach(el => io.observe(el));
    // clip-path hides the eyebrow from the observer, so watch its parent instead
    eyes.forEach(e => { const p = e.parentElement; (p._ta = p._ta || []).push(e); io.observe(p); });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
