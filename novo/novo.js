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
    const t0 = performance.now() + 3000, D = 2800;
    const tick = now => {
      const p = Math.min(1, Math.max(0, (now - t0) / D)), e = 1 - Math.pow(1 - p, 4);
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
    ['all', 'Todos'], ['podcast', 'Podcast'], ['beleza', 'Beleza & estética'], ['youtube', 'YouTube'], ['marcas', 'Marcas'],
    ['ia', 'Edição com IA'], ['motion', 'Motion'], ['cinema', 'Sound design & cor']
  ];
  function label(w) {
    if (w.client === 'RBG Escuela') return 'Escola de edição';
    if (w.client === 'Fernando Quilici') return 'Implementador de CRM';
    if (w.client === 'Ads Cast') return 'Podcast de marketing';
    if (w.client === 'Cliente do nicho de estética' || w.beauty) return 'Clínica de estética';
    if (w.client === 'Marcos Machado') return 'Agência de marketing';
    if (w.ai) return 'Edição com IA';
    if (w.id === 'curta-blender') return 'Curta 3D';
    if (w.cat === 'cine') return 'Cinematográfico';
    if (w.cat === 'color') return 'Color grading';
    if (w.cat === 'motion') return 'Motion graphics';
    if (w.cat === 'podcast') return 'Podcast';
    return 'Criador de conteúdo';
  }
  function tabsOf(w) {
    if (w.id === 'fernando-carro-ia') return ['ia', 'cinema'];
    if (w.ai) return ['ia'];
    if (w.client === 'RBG Escuela') return ['youtube'];
    if (w.client === 'Ads Cast') return ['podcast', 'youtube'];
    if (w.client === 'Fernando Quilici') return [];
    if (w.client === 'Cliente do nicho de estética' || w.beauty) return ['beleza'];
    if (w.client === 'Marcos Machado') return ['marcas'];
    if (w.cat === 'cine' || w.cat === 'color') return ['cinema'];
    if (w.cat === 'motion') return ['motion'];
    if (w.cat === 'podcast') return ['podcast'];
    return ['criador'];
  }
  const isClient = w => !!(w.client || w.isClient);
  const viewsNum = w => { if (!w.views) return 0; const m = w.views.replace(/\./g, '').match(/([\d,]+)\s*(mi|mil)?/i); if (!m) return 0; const n = parseFloat(m[1].replace(',', '.')); return n * (m[2] && m[2].toLowerCase() === 'mi' ? 1e6 : m[2] ? 1e3 : 1); };
  const ROLE = { podcast: 'Corte de podcast', color: 'Color grading', cine: 'Vídeo cinematográfico', motion: 'Motion graphics', ia: 'Edição com IA', conteudo: 'Edição de conteúdo' };
  const FEAT_V = ['DewU3DBuoIR', 'fernando-carro-ia', 'beleza-criativo-2', 'DhGcVTUJUq_'];
  const FEAT_H = ['B3BwATqMN3o', '1o_Bca6Zk3M', 'beleza-promo-site', 'curta-blender'];
  const ALL = (window.WORKS || []).map((w, i) => Object.assign({}, w, { label: label(w), tabs: tabsOf(w), order: i }));
  const byClient = (a, b) => (isClient(b) - isClient(a)) || (viewsNum(b) - viewsNum(a)) || (a.order - b.order);
  const asset = p => (p && !/^https?:/.test(p) ? ROOT + p : p);
  function thumb(w) {
    if (w.thumb) return [asset(w.thumb), ''];
    if (w.platform === 'yt') return w.format === 'h'
      ? [`https://i.ytimg.com/vi/${w.id}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${w.id}/hqdefault.jpg`]
      : [`https://i.ytimg.com/vi/${w.id}/oar2.jpg`, `https://i.ytimg.com/vi/${w.id}/hqdefault.jpg`];
    return ['', ''];
  }
  const PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
  function card(w, n) {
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
      <div class="meta"><span class="num">${String(n).padStart(2, '0')}</span>
        <div><div class="niche">${esc(w.label)}</div><div class="role">${esc(role)}</div></div></div>`;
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
  function setupGrid(rootId, tabsId, mode) {
    const root = document.getElementById(rootId), tabs = document.getElementById(tabsId);
    if (!root || !tabs) return;
    const colV = root.querySelector('.col-v .list'), colH = root.querySelector('.col-h .list');
    const countEl = document.getElementById('count');
    const present = new Set(ALL.flatMap(w => w.tabs));
    const params = new URLSearchParams(location.search);
    let cur = params.get('nicho') && present.has(params.get('nicho')) ? params.get('nicho') : 'all';
    NICHES.filter(([k]) => k === 'all' || present.has(k)).forEach(([k, txt]) => {
      const b = document.createElement('button');
      b.className = 'tab' + (k === cur ? ' on' : ''); b.textContent = txt; b.dataset.k = k;
      b.onclick = () => { cur = k; tabs.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t === b)); draw(); };
      tabs.appendChild(b);
    });
    function draw() {
      let vs, hs;
      if (mode === 'home' && cur === 'all') {
        vs = FEAT_V.map(id => ALL.find(w => w.id === id)).filter(Boolean);
        hs = FEAT_H.map(id => ALL.find(w => w.id === id)).filter(Boolean);
      } else {
        const list = (cur === 'all' ? ALL : ALL.filter(w => w.tabs.includes(cur))).slice().sort(byClient);
        vs = list.filter(w => w.format !== 'h'); hs = list.filter(w => w.format === 'h');
        if (mode === 'home') {
          const n = Math.min(vs.length, hs.length) >= 2 ? Math.min(4, vs.length, hs.length) : 4;
          vs = vs.slice(0, n); hs = hs.slice(0, n);
        }
      }
      colV.innerHTML = ''; colH.innerHTML = '';
      vs.forEach((w, i) => colV.appendChild(card(w, i + 1)));
      hs.forEach((w, i) => colH.appendChild(card(w, vs.length + i + 1)));
      const stack = hs.length === 1 && vs.length >= 2;
      root.classList.toggle('stack', stack);
      root.style.setProperty('--n', Math.min(4, vs.length || 1));
      root.classList.toggle('only-v', !hs.length); root.classList.toggle('only-h', !vs.length);
      if (countEl) countEl.textContent = (vs.length + hs.length) + ' vídeos · ' + vs.length + ' verticais e ' + hs.length + ' horizontais';
      const more = document.getElementById('moreLink');
      if (more) more.href = 'trabalhos.html' + (cur === 'all' ? '' : '?nicho=' + cur);
    }
    draw();
  }
  setupGrid('homeWorks', 'homeTabs', 'home');
  setupGrid('allWorks', 'allTabs', 'all');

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
