/* ============================================================
   SCRIPT PRINCIPAL — Fraelbeth González
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. NAVBAR HAMBURGUESA ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- 2. SLIDERS (flechas + drag mouse) ---------- */
  function initSlider(trackId, prevId, nextId) {
    const track = document.getElementById(trackId);
    const prev  = document.getElementById(prevId);
    const next  = document.getElementById(nextId);
    if (!track || !prev || !next) return;

    const getStep = () => {
      const card = track.querySelector('.card');
      if (!card) return 320;
      const gap = parseInt(getComputedStyle(track).gap) || 24;
      return card.offsetWidth + gap;
    };

    prev.addEventListener('click', () => track.scrollBy({ left: -getStep(), behavior: 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left:  getStep(), behavior: 'smooth' }));

    // Drag con mouse
    let isDown = false, startX = 0, startScroll = 0, moved = false;

    track.addEventListener('mousedown', e => {
      isDown = true;
      moved = false;
      track.classList.add('dragging');
      startX = e.pageX - track.offsetLeft;
      startScroll = track.scrollLeft;
    });

    track.addEventListener('mouseleave', () => {
      isDown = false;
      track.classList.remove('dragging');
    });

    track.addEventListener('mouseup', () => {
      isDown = false;
      track.classList.remove('dragging');
    });

    track.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.4;
      if (Math.abs(walk) > 5) moved = true;
      track.scrollLeft = startScroll - walk;
    });

    // Evitar click accidental en tarjetas-enlace tras un drag
    track.addEventListener('click', e => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    }, true);

    // Deshabilitar flechas en los extremos
    const updateArrows = () => {
      const max = track.scrollWidth - track.clientWidth;
      const atStart = track.scrollLeft <= 4;
      const atEnd   = track.scrollLeft >= max - 4;
      prev.style.opacity = atStart ? '0.35' : '1';
      prev.style.pointerEvents = atStart ? 'none' : 'auto';
      next.style.opacity = atEnd ? '0.35' : '1';
      next.style.pointerEvents = atEnd ? 'none' : 'auto';
    };
    track.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    updateArrows();
  }

  initSlider('sliderServicios',   'btnPrevServ', 'btnNextServ');
  initSlider('sliderEjemplos',    'btnPrevEj',   'btnNextEj');
  initSlider('sliderTestimonios', 'btnPrevTest', 'btnNextTest');

  /* ---------- 3. MODAL TÉRMINOS Y CONDICIONES ---------- */
  const termsModal    = document.getElementById('termsModal');
  const btnOpenTerms  = document.getElementById('btnOpenTerms');
  const btnCloseTerms = document.getElementById('btnCloseTerms');
  const btnAccept     = document.getElementById('btnAcceptTerms');

  const openTerms = () => {
    if (!termsModal) return;
    termsModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  const closeTerms = () => {
    if (!termsModal) return;
    termsModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  btnOpenTerms?.addEventListener('click', openTerms);
  btnCloseTerms?.addEventListener('click', closeTerms);
  btnAccept?.addEventListener('click', closeTerms);

  termsModal?.addEventListener('click', e => {
    if (e.target === termsModal) closeTerms();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && termsModal?.classList.contains('active')) closeTerms();
  });

  /* ---------- 4. TOGGLE PRECIOS (semana / mes) ---------- */
  const toggleWeek  = document.getElementById('toggleWeek');
  const toggleMonth = document.getElementById('toggleMonth');

  function setPeriod(period) {
    toggleWeek?.classList.toggle('active',  period === 'week');
    toggleMonth?.classList.toggle('active', period === 'month');

    document.querySelectorAll('.plan-price').forEach(el => {
      el.textContent = period === 'week' ? el.dataset.priceWeek : el.dataset.priceMonth;
    });
    document.querySelectorAll('.plan-period').forEach(el => {
      el.textContent = period === 'week' ? el.dataset.periodWeek : el.dataset.periodMonth;
    });
    document.querySelectorAll('.plan-save').forEach(el => {
      const val = period === 'week' ? el.dataset.saveWeek : el.dataset.saveMonth;
      if (val) {
        el.textContent = val;
        el.style.display = 'inline-block';
      } else {
        el.textContent = '';
        el.style.display = 'none';
      }
    });
    document.querySelectorAll('.feature-month-only').forEach(el => {
      el.style.display = period === 'month' ? 'list-item' : 'none';
    });
  }

  toggleWeek?.addEventListener('click',  () => setPeriod('week'));
  toggleMonth?.addEventListener('click', () => setPeriod('month'));

  /* ---------- 5. BOTONES WHATSAPP DINÁMICOS ---------- */
  const WA_NUMBER = "573192757931";
  const waMessages = {
    general: "Hola, vi la página de Fraelbeth González y quiero información.",
    basico:  "Hola, quiero el Plan Básico de publicidad.",
    plus:    "Hola, quiero el Plan Plus de publicidad."
  };

  document.querySelectorAll('[data-wa]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const key = el.dataset.wa || 'general';
      const text = waMessages[key] || waMessages.general;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
    });
  });

});