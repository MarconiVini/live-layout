/* ============================================================
   MARIA CECÍLIA — páginas internas (normal/ e fancy/ usam este)
   CONFIGURAÇÃO GERAL — EDITE AQUI
   ------------------------------------------------------------
   Dados verificados em 2026-11-22 (bio do Instagram oficial):
   - WhatsApp: wa.me/5535991607419 — confirmar posse na aprovação
   - Menu Localíssimo: URL planejada — ATUALIZAR quando o negócio
     for cadastrado no Localíssimo (ver links com comentário
     "EDITÁVEL" no HTML de cada página).
   ============================================================ */
(() => {
  'use strict';

  const CONFIG = {
    whatsappNumber: '5535991607419',
    defaultMessage: 'Olá! Vim pelo site e quero encomendar cafés da Maria Cecília. ☕',
  };

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const waLink = (msg) => `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg || CONFIG.defaultMessage)}`;

  /* ---------- Links de WhatsApp com mensagem contextual ---------- */
  $$('.js-wa').forEach((a) => {
    a.href = waLink(a.getAttribute('data-msg'));
  });

  /* ---------- Header com sombra ao rolar ---------- */
  const header = $('#header');
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
      const progress = $('#scroll-progress');
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      }
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Tema claro/escuro (só existe na variante fancy) ---------- */
  const themeBtn = $('#theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const root = document.documentElement;
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next === 'dark' ? '#1c0f08' : '#fbeedc');
    });
  }

  /* ---------- Menu mobile ---------- */
  const toggle = $('.menu-toggle');
  const mobileMenu = $('#mobile-menu');
  if (toggle && mobileMenu) {
    const setMenu = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('no-scroll', open);
    };
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    $$('#mobile-menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* ---------- Animações de entrada ---------- */
  const revealEls = $$('.reveal, .reveal-zoom');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Esconde o botão flutuante sobre a faixa CTA ---------- */
  const waFloat = $('.wa-float');
  const ctaBand = $('.cta-band');
  if (waFloat && ctaBand && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      waFloat.style.opacity = entry.isIntersecting ? '0' : '';
      waFloat.style.pointerEvents = entry.isIntersecting ? 'none' : '';
    }, { threshold: 0.08 }).observe(ctaBand);
  }

  /* ---------- Ano automático ---------- */
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
