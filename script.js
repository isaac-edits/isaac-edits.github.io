(function () {
  const CAT_LABEL = Object.assign({ ia: 'Edição com IA' }, Object.fromEntries(window.CATEGORIES.map(c => [c.key, c.label])));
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

  function thumbFor(w) {
    if (w.thumb) return { src: w.thumb, fallback: '' };
    if (w.platform === 'yt') {
      return w.format === 'h'
        ? { src: `https://i.ytimg.com/vi/${w.id}/maxresdefault.jpg`, fallback: `https://i.ytimg.com/vi/${w.id}/hqdefault.jpg` }
        : { src: `https://i.ytimg.com/vi/${w.id}/oar2.jpg`, fallback: `https://i.ytimg.com/vi/${w.id}/hqdefault.jpg` };
    }
    return { src: '', fallback: '' };
  }

  function card(w, i) {
    const t = thumbFor(w);
    const el = document.createElement('article');
    el.className = 'card' + (w.format === 'h' ? ' h' : ' v');
    el.dataset.work = `${w.platform}:${w.id}:${w.play || w.format}`;
    el.innerHTML = `
      <div class="thumb">
        <img loading="lazy" src="${t.src}" alt="${esc(w.title)}"${t.fallback ? ` onerror="this.onerror=null;this.src='${t.fallback}'"` : ''}>
        <div class="badges">
          ${w.client ? `<span class="badge client">${esc(w.client)}</span>` : ''}
          ${w.views ? `<span class="badge">🔥 ${esc(w.views)}</span>` : ''}
        </div>
        <span class="plat">${w.platform === 'yt' ? ICON_YT : ICON_IG}</span>
        ${w.dur ? `<span class="dur">${esc(w.dur)}</span>` : ''}
        <span class="play">${ICON_PLAY}</span>
      </div>
      <div class="meta"><span class="tag">${esc(CAT_LABEL[w.cat] || '')}</span><h3>${esc(w.title)}</h3></div>`;
    setTimeout(() => observer.observe(el), 0);
    return el;
  }

  function render() {
    const list = window.WORKS.filter(w => !w.ai && (currentCat === 'all' || w.cat === currentCat));
    const hs = list.filter(w => w.format === 'h');
    const vs = list.filter(w => w.format !== 'h');
    gridH.innerHTML = ''; gridV.innerHTML = '';
    (showAllH ? hs : hs.slice(0, H_LIMIT)).forEach((w, i) => gridH.appendChild(card(w, i)));
    const vShown = showAllV ? vs : vs.slice(0, V_LIMIT);
    vShown.forEach((w, i) => gridV.appendChild(card(w, i)));
    document.getElementById('rowH').style.display = hs.length ? '' : 'none';
    document.getElementById('rowV').style.display = vs.length ? '' : 'none';
    document.getElementById('countH').textContent = hs.length + (hs.length === 1 ? ' vídeo' : ' vídeos');
    document.getElementById('countV').textContent = vs.length + (vs.length === 1 ? ' vídeo' : ' vídeos');
    moreV.parentElement.style.display = vs.length > V_LIMIT ? '' : 'none';
    moreV.textContent = showAllV ? 'Mostrar menos' : `Ver mais verticais (+${vs.length - V_LIMIT})`;
    moreH.parentElement.style.display = hs.length > H_LIMIT ? '' : 'none';
    moreH.textContent = showAllH ? 'Mostrar menos' : `Ver mais horizontais (+${hs.length - H_LIMIT})`;
  }

  // faixa "Edição com IA"
  const strip = document.getElementById('aiStrip');
  if (strip) {
    window.WORKS.filter(w => w.ai).forEach((w, i) => strip.appendChild(card(w, i)));
    const step = () => Math.max(260, strip.clientWidth * 0.7);
    document.getElementById('aiPrev').onclick = () => strip.scrollBy({ left: -step(), behavior: 'smooth' });
    document.getElementById('aiNext').onclick = () => strip.scrollBy({ left: step(), behavior: 'smooth' });
    strip.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') strip.scrollBy({ left: step(), behavior: 'smooth' });
      if (e.key === 'ArrowLeft') strip.scrollBy({ left: -step(), behavior: 'smooth' });
    });
  }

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

  window.CATEGORIES.forEach((c, i) => {
    const b = document.createElement('button');
    b.className = 'filter' + (i === 0 ? ' active' : '');
    b.textContent = c.label;
    b.onclick = () => {
      filters.querySelectorAll('.filter').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      currentCat = c.key;
      showAllV = false; showAllH = false;
      render();
    };
    filters.appendChild(b);
  });

  document.getElementById('clients').innerHTML = (window.CLIENTS || []).map(c =>
    `<div class="client"><span class="client-mark">${esc(c.mark)}</span><div><strong>${esc(c.name)}</strong><small>${esc(c.note)}</small></div></div>`
  ).join('');

  // aparecer ao rolar
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  render();

  // modal de vídeo
  const modal = document.getElementById('modal');
  const box = document.getElementById('modalBox');
  function openWork(spec) {
    const [platform, id, format] = spec.split(':');
    box.className = 'modal-box' + (format === 'h' ? ' h' : '') + (platform === 'ig' ? ' ig' : '');
    if (platform === 'yt') {
      box.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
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
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-work]');
    if (t) openWork(t.dataset.work);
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
