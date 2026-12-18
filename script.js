(function () {
  // ---------- idioma ----------
  const UI = window.I18N.ui;
  let lang = 'pt';
  try { lang = localStorage.getItem('lang') || ''; } catch (_) {}
  if (lang !== 'pt' && lang !== 'es') lang = (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'pt';
  const t = () => UI[lang];

  const ICON_YT = '<svg viewBox="0 0 24 24" fill="#ff3b3b"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>';
  const ICON_IG = '<svg viewBox="0 0 24 24" fill="none" stroke="#ff6aa8" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>';

  const filters = document.getElementById('filters');
  const gridH = document.getElementById('gridH');
  const gridV = document.getElementById('gridV');
  const moreV = document.getElementById('moreV');
  const moreH = document.getElementById('moreH');
  const V_LIMIT = 10, H_LIMIT = 6;
  let currentCat = 'all';
  let showAllV = false, showAllH = false;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // aparecer ao rolar
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });

  function thumbFor(w) {
    if (w.thumb) return { src: w.thumb, fallback: '' };
    if (w.platform === 'yt') {
      return w.format === 'h'
        ? { src: `https://i.ytimg.com/vi/${w.id}/maxresdefault.jpg`, fallback: `https://i.ytimg.com/vi/${w.id}/hqdefault.jpg` }
        : { src: `https://i.ytimg.com/vi/${w.id}/oar2.jpg`, fallback: `https://i.ytimg.com/vi/${w.id}/hqdefault.jpg` };
    }
    return { src: '', fallback: '' };
  }

  function card(w) {
    const th = thumbFor(w);
    const el = document.createElement('article');
    el.className = 'card' + (w.format === 'h' ? ' h' : ' v');
    el.dataset.work = `${w.platform}:${w.platform === 'file' ? w.src : w.id}:${w.play || w.format}:${w.start || 0}`;
    const role = w.role ? ((t().roles || {})[w.role] || w.role) : '';
    el.innerHTML = `
      <div class="thumb">
        <img loading="lazy" src="${th.src}" alt="${esc(w.title)}"${th.fallback ? ` onerror="this.onerror=null;this.src='${th.fallback}'"` : ''}>
        <div class="badges">
          ${w.client ? `<span class="badge client">${esc(w.client)}</span>` : ''}
          ${w.views ? `<span class="badge">🔥 ${esc(w.views)}</span>` : ''}
        </div>
        ${w.platform === 'file' ? '' : `<span class="plat">${w.platform === 'yt' ? ICON_YT : ICON_IG}</span>`}
        ${w.dur ? `<span class="dur">${esc(w.dur)}</span>` : ''}
        <span class="play">${ICON_PLAY}</span>
      </div>
      <div class="meta"><span class="tag">${esc(t().cats[w.cat] || '')}</span><h3>${esc(w.title)}</h3>${role ? `<p class="role">${esc(role)}</p>` : ''}</div>`;
    setTimeout(() => observer.observe(el), 0);
    return el;
  }

  function render() {
    const list = window.WORKS.filter(w => !w.ai && !w.beauty && (currentCat === 'all' || w.cat === currentCat));
    const hs = list.filter(w => w.format === 'h');
    const vs = list.filter(w => w.format !== 'h');
    gridH.innerHTML = ''; gridV.innerHTML = '';
    (showAllH ? hs : hs.slice(0, H_LIMIT)).forEach(w => gridH.appendChild(card(w)));
    (showAllV ? vs : vs.slice(0, V_LIMIT)).forEach(w => gridV.appendChild(card(w)));
    document.getElementById('rowH').style.display = hs.length ? '' : 'none';
    document.getElementById('rowV').style.display = vs.length ? '' : 'none';
    const n = k => k + ' ' + (k === 1 ? t().video : t().videos);
    document.getElementById('countH').textContent = n(hs.length);
    document.getElementById('countV').textContent = n(vs.length);
    moreV.parentElement.style.display = vs.length > V_LIMIT ? '' : 'none';
    moreV.textContent = showAllV ? t().less : `${t().moreV} (+${vs.length - V_LIMIT})`;
    moreH.parentElement.style.display = hs.length > H_LIMIT ? '' : 'none';
    moreH.textContent = showAllH ? t().less : `${t().moreH} (+${hs.length - H_LIMIT})`;
  }

  // faixas com rolagem lateral (Destaques e Edição com IA)
  function fillStrips() {
    const feat = document.getElementById('featStrip');
    const ai = document.getElementById('aiStrip');
    if (feat) { feat.innerHTML = ''; window.WORKS.filter(w => w.featured).sort((a, b) => a.featured - b.featured).forEach(w => feat.appendChild(card(w))); }
    if (ai) { ai.innerHTML = ''; window.WORKS.filter(w => w.ai).forEach(w => ai.appendChild(card(w))); }
    const bz = document.getElementById('beautyStrip');
    if (bz) { bz.innerHTML = ''; window.WORKS.filter(w => w.beauty).forEach(w => bz.appendChild(card(w))); }
  }
  const stepOf = el => Math.max(260, el.clientWidth * 0.7);
  document.querySelectorAll('[data-strip]').forEach(b => {
    b.addEventListener('click', () => {
      const el = document.getElementById(b.dataset.strip);
      el.scrollBy({ left: stepOf(el) * Number(b.dataset.dir), behavior: 'smooth' });
    });
  });
  document.querySelectorAll('.strip').forEach(el => el.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') el.scrollBy({ left: stepOf(el), behavior: 'smooth' });
    if (e.key === 'ArrowLeft') el.scrollBy({ left: -stepOf(el), behavior: 'smooth' });
  }));

  moreV.onclick = () => {
    showAllV = !showAllV;
    render();
    if (!showAllV) document.getElementById('rowV').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  moreH.onclick = () => {
    showAllH = !showAllH;
    render();
    if (!showAllH) document.getElementById('rowH').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  function buildFilters() {
    filters.innerHTML = '';
    window.CATEGORIES.forEach(c => {
      const b = document.createElement('button');
      b.className = 'filter' + (c.key === currentCat ? ' active' : '');
      b.textContent = t().cats[c.key] || c.label;
      b.onclick = () => {
        currentCat = c.key;
        showAllV = false; showAllH = false;
        buildFilters(); render();
      };
      filters.appendChild(b);
    });
  }

  function buildClients() {
    document.getElementById('clients').innerHTML = (window.CLIENTS || []).map(c =>
      `<div class="client"><span class="client-mark">${esc(c.mark)}</span><div><strong>${esc(c.name)}</strong><small>${esc((t().clients || {})[c.name] || c.note)}</small></div></div>`
    ).join('');
  }

  // textos fixos do HTML (data-i18n)
  const nodes = [...document.querySelectorAll('[data-i18n]')];
  nodes.forEach(el => { el.dataset.pt = el.innerHTML; });
  const waBase = 'https://wa.me/5548999104274?text=';
  function applyLang() {
    document.documentElement.lang = lang === 'es' ? 'es' : 'pt-BR';
    const dict = window.I18N.es;
    nodes.forEach(el => { el.innerHTML = lang === 'es' && dict[el.dataset.i18n] ? dict[el.dataset.i18n] : el.dataset.pt; });
    document.querySelectorAll('a.wa-link').forEach(a => {
      const pack = a.dataset.pack;
      const msg = pack ? t().waPack + (((t().packs || {})[pack]) || pack) + '.' : t().wa;
      a.href = waBase + encodeURIComponent(msg);
    });
    const lb = document.getElementById('langBtn');
    if (lb) lb.textContent = lang === 'es' ? 'PT' : 'ES';
    buildFilters(); buildClients(); render(); fillStrips();
  }
  document.getElementById('langBtn').addEventListener('click', () => {
    lang = lang === 'es' ? 'pt' : 'es';
    try { localStorage.setItem('lang', lang); } catch (_) {}
    applyLang();
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  applyLang();

  // modal de vídeo
  const modal = document.getElementById('modal');
  const box = document.getElementById('modalBox');
  function openWork(spec) {
    const [platform, id, format, start] = spec.split(':');
    box.className = 'modal-box' + (format === 'h' ? ' h' : '') + (platform === 'ig' ? ' ig' : '');
    if (platform === 'file') {
      box.innerHTML = `<video src="${id}" controls autoplay playsinline></video>`;
    } else if (platform === 'yt') {
      box.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1${Number(start) > 0 ? '&start=' + Number(start) : ''}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    } else {
      box.innerHTML = `<iframe src="https://www.instagram.com/reel/${id}/embed/" allow="autoplay; encrypted-media" scrolling="no"></iframe>`;
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.remove('open');
    box.innerHTML = '';
    document.body.style.overflow = '';
    if (heroVid && window.scrollY < window.innerHeight) heroVid.play().catch(() => {});
  }
  const heroVid = document.querySelector('#heroMedia video');
  const reelPlayer = document.getElementById('reelPlayer');
  const reelVideo = document.getElementById('reelVideo');
  function playReel() {
    reelVideo.controls = true;
    reelVideo.muted = false;
    reelVideo.play().catch(() => {});
    reelPlayer.classList.add('playing');
    if (heroVid) heroVid.pause();
  }
  function openReel() {
    document.getElementById('showreel').scrollIntoView({ behavior: 'smooth', block: 'center' });
    playReel();
  }
  document.getElementById('reelPlay').addEventListener('click', playReel);
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-work]');
    if (t) openWork(t.dataset.work);
    if (e.target.closest('[data-reel]')) openReel();
  });
  document.getElementById('modalClose').onclick = closeModal;
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // menu mobile
  const links = document.getElementById('navLinks');
  document.getElementById('menuBtn').onclick = () => links.classList.toggle('open');
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

  // copiar email
  const toast = document.getElementById('toast');
  document.getElementById('copyMail').onclick = async (e) => {
    const mail = e.currentTarget.dataset.mail;
    try { await navigator.clipboard.writeText(mail); } catch (_) {}
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 1800);
  };

  document.getElementById('year').textContent = new Date().getFullYear();

  // ---------- abertura: letras entrando como filme ----------
  const title = document.getElementById('heroTitle');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (title) {
    let n = 0;
    title.querySelectorAll('.w1, .w2').forEach(w => {
      const txt = w.textContent;
      w.textContent = '';
      [...txt].forEach(ch => {
        const s = document.createElement('span');
        s.className = 'ch';
        s.textContent = ch;
        s.style.setProperty('--i', n++);
        s.setAttribute('aria-hidden', 'true');
        w.appendChild(s);
      });
    });
    if (reduce) title.classList.add('static');
  }

  // ---------- abertura: vídeo de fundo que some ao rolar ----------
  const hero = document.getElementById('hero');
  const media = document.getElementById('heroMedia');
  const video = document.getElementById('heroVideo');
  if (video && !reduce) {
    const mp4ok = video.canPlayType('video/mp4; codecs="avc1.640028"');
    const portrait = window.matchMedia('(orientation: portrait)').matches;
    if (portrait) {
      // celular em pé: versão vertical recortada no corpo
      video.poster = 'video/hero-poster-mobile.jpg';
      video.src = mp4ok ? 'video/hero-mobile.mp4' : 'video/hero-mobile.webm';
    } else {
      video.src = !mp4ok ? 'video/hero-1280.webm' : (window.innerWidth > 1300 ? 'video/hero-1920.mp4' : 'video/hero-1280.mp4');
    }
    video.addEventListener('playing', () => video.classList.add('on'), { once: true });
    const tryPlay = () => { const p = video.play(); if (p && p.catch) p.catch(() => {}); };
    tryPlay();
    document.addEventListener('touchstart', tryPlay, { once: true, passive: true });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && window.scrollY < window.innerHeight) tryPlay(); });
    video.addEventListener('canplay', () => { if (!document.hidden && window.scrollY < window.innerHeight) tryPlay(); }, { once: true });
  }
  if (media && hero) {
    let ticking = false;
    const onScroll = () => {
      const h = hero.offsetHeight || window.innerHeight;
      const p = Math.min(1, Math.max(0, window.scrollY / (h * 0.75)));
      media.style.opacity = String(1 - p);
      media.style.transform = `scale(${1 + p * 0.08})`;
      if (video && video.src) {
        if (p >= 1 && !video.paused) video.pause();
        else if (p < 1 && video.paused && !reduce) { const q = video.play(); if (q && q.catch) q.catch(() => {}); }
      }
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
  }
})();
