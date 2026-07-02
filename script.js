/* ============================================================
   Aqua Dent Turizmo — JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Numri i WhatsApp (pa "+", vetëm shifra) ----------
     ZËVENDËSO këtu me numrin real të klinikës. */
  const WHATSAPP_NUMBER = '355691234567';

  /* ---------- Viti aktual në footer ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header shadow në scroll ---------- */
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 20) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menuja mobile ---------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Mbyll menunë' : 'Hap menunë');
    });
    // Mbyll menunë kur klikohet një link
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ---------- Formulari → WhatsApp ---------- */
  const form = document.getElementById('bookingForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const service = form.service.value;
      const date = form.date.value;
      const message = form.message.value.trim();

      // Validim i thjeshtë i fushave të detyrueshme
      let valid = true;
      [form.name, form.phone].forEach(f => {
        if (!f.value.trim()) { f.classList.add('invalid'); valid = false; }
        else f.classList.remove('invalid');
      });
      if (!valid) {
        form.querySelector('.invalid')?.focus();
        return;
      }

      // Formatim i datës në shqip nëse është dhënë
      let dateText = 'Pa përcaktuar';
      if (date) {
        const d = new Date(date + 'T00:00:00');
        dateText = d.toLocaleDateString('sq-AL', { day: '2-digit', month: 'long', year: 'numeric' });
      }

      // Ndërto mesazhin e para-mbushur
      const lines = [
        '🦷 *Kërkesë për Takim — Aqua Dent Turizmo*',
        '',
        `👤 Emri: ${name}`,
        `📞 Telefoni: ${phone}`,
        `🔧 Shërbimi: ${service}`,
        `📅 Data e preferuar: ${dateText}`
      ];
      if (message) lines.push(`💬 Mesazh: ${message}`);

      const text = encodeURIComponent(lines.join('\n'));
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;

      window.open(url, '_blank');
    });

    // Hiq shenjën e gabimit kur përdoruesi shkruan
    form.querySelectorAll('input, select, textarea').forEach(el => {
      el.addEventListener('input', () => el.classList.remove('invalid'));
    });
  }

  /* ---------- Data minimale = sot ---------- */
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

});
