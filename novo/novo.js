(function () {
  const ROOT = '../';
  const WA = 'https://wa.me/5548999104274?text=';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isMobile = () => window.matchMedia('(max-width: 820px)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- intro (playhead) ---------- */
  const intro = document.querySelector('.intro');
  const start = () => document.body.classList.add('ready');
  if (intro && !reduced) {
    setTimeout(start, 650);
    setTimeout(() => intro.classList.add('done'), 1150);
  } else { start(); if (intro) intro.classList.add('done'); }

  /* ---------- nav ---------- */
  const nav = document.querySelector('.nav');
  const onScroll = () => nav && nav.classList.toggle('solid', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const menuBtn = document.querySelector('.menu-btn'), links = document.querySelector('.nav-links');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  /* ---------- WhatsApp links with ready message ---------- */
  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = WA + encodeURIComponent(a.dataset.wa || 'Oi Isaac! Vi seu portfólio e quero conversar sobre um projeto.');
    a.target = '_blank'; a.rel = 'noopener';
  });

  /* ---------- 3D: body follows the mouse / phone tilt ---------- */
  const fig = document.querySelector('.figure'), word = document.querySelector('.word');
  if (fig && word && !reduced) {
    let tx = 0, ty = 0, x = 0, y = 0;
    window.addEventListener('mousemove', e => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });
    window.addEventListener('deviceorientation', e => {
      if (e.gamma == null) return;
      tx = Math.max(-1, Math.min(1, e.gamma / 25));
      ty = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    }, { passive: true });
    const loop = () => {
      x += (tx - x) * 0.07; y += (ty - y) * 0.07;
      const base = isMobile() ? '' : 'translateX(-50%) ';
      fig.style.transform = `${base}rotateY(${x * 9}deg) rotateX(${-y * 5}deg) translate3d(${x * 14}px, ${y * 8}px, 0)`;
      word.style.transform = isMobile() ? `translate(${-x * 18}px, ${-y * 8}px)` : `translateX(calc(-50% + ${-x * 34}px)) translateY(${-y * 16}px)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ---------- counters ---------- */
  document.querySelectorAll('[data-to]').forEach(el => {
    const to = parseFloat(el.dataset.to), dec = (el.dataset.to.split('.')[1] || '').length;
    const pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    const t0 = performance.now() + 1300, D = 1400;
    const tick = now => {
      const p = Math.min(1, Math.max(0, (now - t0) / D)), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + (to * e).toFixed(dec).replace('.', ',') + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    el.textContent = pre + (0).toFixed(dec).replace('.', ',') + suf;
    requestAnimationFrame(tick);
  });

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal,.rise').forEach(el => io.observe(el));

  /* ---------- works by niche ---------- */
  const NICHES = [
    ['all', 'Todos'], ['podcast', 'Podcast'], ['beleza', 'Beleza'], ['youtube', 'YouTube'], ['marcas', 'Marcas'],
    ['ia', 'Edição com IA'], ['motion', 'Motion'], ['cinema', 'Cinema & som'], ['criador', 'Criador de conteúdo']
  ];
  function niche(w) {
    if (w.client === 'RBG Escuela') return ['youtube', 'Escola de edição'];
    if (w.client === 'Fernando Quilici') return ['podcast', 'Implementador de CRM'];
    if (w.client === 'Ads Cast') return ['podcast', 'Podcast de marketing'];
    if (w.client === 'Cliente do nicho de estética' || w.beauty) return ['beleza', 'Clínica de estética'];
    if (w.client === 'Marcos Machado') return ['marcas', 'Agência de marketing'];
    if (w.ai) return ['ia', 'Edição com IA'];
    if (w.id === 'curta-blender') return ['cinema', 'Curta 3D'];
    if (w.cat === 'cine') return ['cinema', 'Cinematográfico'];
    if (w.cat === 'color') return ['cinema', 'Color grading'];
    if (w.cat === 'motion') return ['motion', 'Motion graphics'];
    if (w.cat === 'podcast') return ['podcast', 'Podcast'];
    return ['criador', 'Criador de conteúdo'];
  }
  const ROLE = { podcast: 'Corte de podcast', color: 'Color grading', cine: 'Vídeo cinematográfico', motion: 'Motion graphics', ia: 'Edição com IA', conteudo: 'Edição de conteúdo' };
  const FEATURED = ['B3BwATqMN3o', 'DewU3DBuoIR', 'beleza-criativo-2', '1o_Bca6Zk3M', '_GHW0Bibei8', 'curta-blender'];
  const ALL = (window.WORKS || []).map(w => Object.assign({}, w, { n: niche(w) }));
  const asset = p => (p && !/^https?:/.test(p) ? ROOT + p : p);
  function thumb(w) {
    if (w.thumb) return [asset(w.thumb), ''];
    if (w.platform === 'yt') return w.format === 'h'
      ? [`https://i.ytimg.com/vi/${w.id}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${w.id}/hqdefault.jpg`]
      : [`https://i.ytimg.com/vi/${w.id}/oar2.jpg`, `https://i.ytimg.com/vi/${w.id}/hqdefault.jpg`];
    return ['', ''];
  }
  const PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
  function card(w, i) {
    const [src, fb] = thumb(w);
    const el = document.createElement('article');
    el.className = 'work ' + (w.format === 'h' ? 'h' : 'v');
    el.dataset.work = `${w.platform}:${w.platform === 'file' ? asset(w.src) : w.id}:${w.play || w.format}:${w.start || 0}`;
    const role = w.role || ROLE[w.cat] || '';
    el.innerHTML = `
      <div class="th">
        <div class="bgblur" style="background-image:url('${src}')"></div>
        <img loading="lazy" src="${src}" alt="${esc(w.title)}"${fb ? ` onerror="this.onerror=null;this.src='${fb}';this.previousElementSibling.style.backgroundImage='url(${fb})'"` : ''}>
        ${w.views ? `<span class="views">🔥 ${esc(w.views)}</span>` : ''}
        ${w.dur ? `<span class="dur">${esc(w.dur)}</span>` : ''}
        <span class="play">${PLAY}</span>
      </div>
      <div class="meta"><span class="num">${String(i + 1).padStart(2, '0')}</span>
        <div><div class="niche">${esc(w.n[1])}</div><div class="role">${esc(role)}</div></div></div>`;
    if (w.platform === 'file' && window.matchMedia('(hover: hover)').matches) {
      let v;
      el.addEventListener('mouseenter', () => {
        if (!v) { v = document.createElement('video'); v.src = asset(w.src); v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; el.querySelector('.th').insertBefore(v, el.querySelector('.views,.dur,.play')); }
        v.currentTime = 0; v.play().then(() => el.classList.add('playing')).catch(() => {});
      });
      el.addEventListener('mouseleave', () => { el.classList.remove('playing'); if (v) v.pause(); });
    }
    setTimeout(() => io.observe(el), 0);
    return el;
  }
  function setupGrid(gridId, tabsId, mode) {
    const grid = document.getElementById(gridId), tabs = document.getElementById(tabsId);
    if (!grid || !tabs) return;
    const countEl = document.getElementById('count');
    const present = new Set(ALL.map(w => w.n[0]));
    const params = new URLSearchParams(location.search);
    let cur = params.get('nicho') && present.has(params.get('nicho')) ? params.get('nicho') : 'all';
    NICHES.filter(([k]) => k === 'all' || present.has(k)).forEach(([k, label]) => {
      const b = document.createElement('button');
      b.className = 'tab' + (k === cur ? ' on' : ''); b.textContent = label; b.dataset.k = k;
      b.onclick = () => { cur = k; tabs.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t === b)); draw(); };
      tabs.appendChild(b);
    });
    function draw() {
      let list;
      if (mode === 'home') {
        list = cur === 'all'
          ? FEATURED.map(id => ALL.find(w => w.id === id)).filter(Boolean)
          : ALL.filter(w => w.n[0] === cur).sort((a, b) => (FEATURED.includes(b.id) - FEATURED.includes(a.id)) || (!!b.views - !!a.views)).slice(0, 6);
      } else {
        list = cur === 'all' ? ALL : ALL.filter(w => w.n[0] === cur);
      }
      grid.innerHTML = '';
      list.forEach((w, i) => grid.appendChild(card(w, i)));
      if (!list.length) grid.innerHTML = '<p class="empty">Nenhum vídeo nesse nicho ainda.</p>';
      if (countEl) countEl.textContent = list.length + (list.length === 1 ? ' vídeo' : ' vídeos');
      const more = document.getElementById('moreLink');
      if (more) more.href = 'trabalhos.html' + (cur === 'all' ? '' : '?nicho=' + cur);
    }
    draw();
  }
  setupGrid('homeGrid', 'homeTabs', 'home');
  setupGrid('allGrid', 'allTabs', 'all');

  /* ---------- video modal ---------- */
  const modal = document.getElementById('modal'), box = document.getElementById('modalBox');
  function openWork(spec) {
    const [platform, id, format, startAt] = spec.split(':');
    box.className = 'modal-box' + (format === 'v' ? ' v' : '') + (platform === 'ig' ? ' ig' : '');
    if (platform === 'file') box.innerHTML = `<video src="${id}" controls autoplay playsinline></video>`;
    else if (platform === 'yt') box.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1${Number(startAt) > 0 ? '&start=' + Number(startAt) : ''}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    else box.innerHTML = `<iframe src="https://www.instagram.com/reel/${id}/embed/" allow="autoplay; encrypted-media" scrolling="no"></iframe>`;
    modal.classList.add('open'); document.body.style.overflow = 'hidden';
  }
  function closeModal() { modal.classList.remove('open'); box.innerHTML = ''; document.body.style.overflow = ''; }
  document.addEventListener('click', e => {
    const w = e.target.closest('[data-work]');
    if (w) { e.preventDefault(); openWork(w.dataset.work); }
  });
  if (modal) {
    document.getElementById('modalClose').onclick = closeModal;
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  }
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
})();
