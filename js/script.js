// ============================================
// Sahana Sriram — Portfolio
// ============================================

document.addEventListener('DOMContentLoaded', async () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Load shared navbar ---------- */
  const navPlaceholder = document.getElementById('navbar-placeholder');
  if (navPlaceholder) {
    try {
      const res = await fetch('nav.html');
      const html = await res.text();
      navPlaceholder.outerHTML = html;
    } catch (err) {
      console.error('Failed to load navbar:', err);
    }
  }

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navRight = document.querySelector('.nav-right');

  if (navToggle && navRight) {
    navToggle.addEventListener('click', () => {
      const isOpen = navRight.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    navRight.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navRight.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Nav dropdowns (tap to open on touch devices) ---------- */
  const drops = Array.from(document.querySelectorAll('.has-drop'));
  drops.forEach(d => {
    const t = d.querySelector('.drop-toggle');
    t.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !d.classList.contains('open');
      drops.forEach(x => { x.classList.remove('open'); x.querySelector('.drop-toggle').setAttribute('aria-expanded', 'false'); });
      d.classList.toggle('open', open);
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  const closeDrops = () => drops.forEach(x => { x.classList.remove('open'); x.querySelector('.drop-toggle').setAttribute('aria-expanded', 'false'); });
  document.addEventListener('click', closeDrops);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrops(); });

  /* ---------- Nav: page links, in-page jumps and scroll-spy ---------- */
  const navAnchors = Array.from(document.querySelectorAll('.navlinks a'));
  const currentFile = document.body.dataset.parent || window.location.pathname.split('/').pop() || 'index.html';
  const onHome = document.body.classList.contains('home');
  const setActive = (el) => navAnchors.forEach(a => a.classList.toggle('active', a === el));

  if (!onHome) {
    // other pages: highlight the section this page belongs to
    navAnchors.forEach(a => { if (a.dataset.page === currentFile) a.classList.add('active'); });
    document.querySelectorAll('.drop-menu a[data-drop-page="' + currentFile + '"]').forEach(a => a.classList.add('active'));
  } else {
    const jumpTo = (id, push) => {
      const target = id ? document.getElementById(id) : document.getElementById('home');
      if (!target) return false;
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      if (push) history.pushState(null, '', id ? '#' + id : window.location.pathname);
      return true;
    };
    // links to a section of this page scroll instead of reloading
    document.querySelectorAll('a[href^="index.html"], a[data-jump]').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href.startsWith('index.html')) return;
        const hash = href.split('#')[1] || '';
        if (jumpTo(hash, true)) e.preventDefault();
      });
    });
    // scroll-spy: highlight the section currently in view
    const sections = ['home', 'about', 'experience', 'projects', 'designs', 'contact']
      .map(id => document.getElementById(id)).filter(Boolean);
    const linkFor = (id) => navAnchors.find(a => a.dataset.sec === id);
    const spy = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0];
      sections.forEach(s => { if (s.offsetTop <= y) current = s; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];
      setActive(linkFor(current.id));
    };
    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('resize', spy);
    spy();
    if (location.hash) setTimeout(() => jumpTo(location.hash.slice(1), false), 60);
  }

  /* ---------- Hero: typed role line ---------- */
  const typedEl = document.getElementById('typed');
  if (typedEl) {
    const phrases = ['full-stack developer', 'UI/UX designer', 'Carnatic vocalist & violinist'];
    if (prefersReducedMotion) {
      typedEl.textContent = phrases[0];
    } else {
      let p = 0, c = 0, del = false;
      const tick = () => {
        const word = phrases[p];
        c += del ? -1 : 1;
        typedEl.textContent = word.slice(0, c);
        let wait = del ? 35 : 70;
        if (!del && c === word.length) { del = true; wait = 1600; }
        else if (del && c === 0) { del = false; p = (p + 1) % phrases.length; wait = 350; }
        setTimeout(tick, wait);
      };
      typedEl.textContent = '';
      setTimeout(tick, 600);
    }
  }

  /* ---------- Hero: profile.json types itself out, then keeps cycling a value ---------- */
  const termBody = document.querySelector('.hero-visual .term-body');
  if (termBody && !prefersReducedMotion) {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const dyn = { c: 'c-s', t: '"opportunities"' };
    const segs = [
      { c: 'c-p', t: '{' }, { c: '', t: '\n  ' },
      { c: 'c-k', t: '"name"' }, { c: '', t: ': ' }, { c: 'c-s', t: '"Sahana Sriram"' }, { c: '', t: ',\n  ' },
      { c: 'c-k', t: '"school"' }, { c: '', t: ': ' }, { c: 'c-s', t: '"Singapore Polytechnic"' }, { c: '', t: ',\n  ' },
      { c: 'c-k', t: '"course"' }, { c: '', t: ': ' }, { c: 'c-s', t: '"Dip. in IT"' }, { c: '', t: ',\n  ' },
      { c: 'c-k', t: '"focus"' }, { c: '', t: ': [' }, { c: 'c-s', t: '"UI/UX"' }, { c: '', t: ', ' }, { c: 'c-s', t: '"Full-stack"' }, { c: '', t: '],\n  ' },
      { c: 'c-k', t: '"open_to"' }, { c: '', t: ': ' }, dyn, { c: '', t: '\n' }, { c: 'c-p', t: '}' }
    ];
    const total = segs.reduce((n, s) => n + s.t.length, 0);
    const draw = (limit) => {
      let left = limit, out = '';
      for (const s of segs) {
        if (left <= 0) break;
        const t = s.t.slice(0, left); left -= t.length;
        out += s.c ? '<span class="' + s.c + '">' + esc(t) + '</span>' : esc(t);
      }
      termBody.innerHTML = out + '<span class="caret" aria-hidden="true"></span>';
    };
    termBody.style.minHeight = termBody.offsetHeight + 'px'; // keep the card from jumping while it types
    const words = ['opportunities', 'internships', 'collaborations', 'new ideas'];
    let w = 0, n = 0;
    const type = () => {
      n++; draw(n);
      if (n < total) return setTimeout(type, segs.length && termBody.textContent.slice(-1) === '\n' ? 140 : 22);
      setTimeout(cycle, 2600);
    };
    const cycle = () => {
      let cur = words[w];
      const erase = () => {
        cur = cur.slice(0, -1); dyn.t = '"' + cur + '"'; draw(Infinity);
        if (cur.length) return setTimeout(erase, 35);
        w = (w + 1) % words.length;
        const next = words[w]; let k = 0;
        const write = () => {
          k++; cur = next.slice(0, k); dyn.t = '"' + cur + '"'; draw(Infinity);
          if (k < next.length) return setTimeout(write, 70);
          setTimeout(cycle, 2600);
        };
        setTimeout(write, 200);
      };
      erase();
    };
    draw(0);
    setTimeout(type, 500);
  }

  /* ---------- Experience timeline: line draws down and lights each job ---------- */
  const tl = document.getElementById('timeline');
  if (tl) {
    const fill = tl.querySelector('.tl-fill');
    const items = Array.from(tl.querySelectorAll('.tl-item'));
    const drawTimeline = () => {
      const r = tl.getBoundingClientRect();
      const reach = Math.max(0, Math.min(r.height, window.innerHeight * 0.62 - r.top));
      fill.style.height = reach + 'px';
      items.forEach(it => {
        const n = it.querySelector('.tl-node').getBoundingClientRect();
        it.classList.toggle('on', n.top + n.height / 2 - r.top <= reach);
      });
    };
    if (prefersReducedMotion) {
      fill.style.height = '100%';
      items.forEach(it => it.classList.add('on'));
    } else {
      window.addEventListener('scroll', drawTimeline, { passive: true });
      window.addEventListener('resize', drawTimeline);
      drawTimeline();
    }
  }

  /* ---------- Designs: a laptop for wide work, a phone for tall work ---------- */
  const LAPTOP_DESIGNS = [
    ['colours-so-real','Colours So Real','Advertising','Butterflies, a rabbit in a top hat and a phone against a night city skyline'],
    ['travel-the-world','Travel the World','Advertising','Orange banner with a framed collage of world landmarks'],
    ['portfolio-web','Portfolio Website','Web design','Dark website design with a profile photo, info cards and featured projects'],
    ['sweet-juicy','Sweet, Juicy, Unstoppable','Advertising','Watermelon slices and a lollipop in a splash of juice'],
    ['gallery-web','Gallery Page: Web Layout','Web design','Gallery page design with filter chips and a grid of photos'],
    ['wonders','Wonders of the World','Photo manipulation','Framed collage of world landmarks across a field of orange flowers'],
    ['fire-ice','Fire and Ice','Photo manipulation','A fire lion facing an ice dragon on a dark background'],
    ['dreamscape','Dreamscape of Fashion','Advertising','Handbags and heels standing on reflective water'],
    ['studio-art','Studio Art','Web design','Soft green web layout for an art studio with a framed portrait'],
    ['filmstrip-banner','Filmstrip Banner','Layout','Curved film strip with five photos'],
    ['trailnest-icon','TrailNest: App Icon','App design','TrailNest app icon, a pocket compass with a leaf needle over a map of Singapore']
  ];
  const PHONE_DESIGNS = [
    ['home-mobile','Home Page: Mobile Layout','Web design','Mobile home page design with profile, skill cards and project cards'],
    ['gallery-mobile','Gallery Page: Mobile Layout','Web design','Mobile gallery page design with a photo grid'],
    ['trailnest-splash','TrailNest: Splash Screen','App design','TrailNest splash screen with the compass logo on a dark green trail map'],
    ['trailnest-login','TrailNest: Login Screen','App design','TrailNest login screen with email and password fields'],
    ['trailnest-main','TrailNest: Main Screen','App design','TrailNest main screen with search, weather and trail tiles'],
    ['transformation','Transformation Begins Within','Photo manipulation','Colourful butterflies rising from an open book in a forest'],
    ['celebration-poster','Celebration Poster: National Day','Photo manipulation','Singapore National Day poster with a child looking up, a flag and a film strip of photos'],
    ['portfolio-poster','Portfolio','Layout','Portfolio layout with a film strip of travel photos and a performance photo']
  ];

  // one slideshow viewer, used for both devices
  const makeViewer = (o) => {
    const root = document.getElementById(o.root);
    if (!root) return;
    const D = o.list;
    const screen = document.getElementById(o.screen);
    const slides = Array.from(screen.querySelectorAll('.slide'));
    const titleEl = document.getElementById(o.title);
    const catEl = document.getElementById(o.cat);
    const countEl = document.getElementById(o.count);
    const dotsEl = document.getElementById(o.dots);
    const proxies = document.getElementById(o.proxies);
    const playBtn = document.getElementById(o.play);
    const prevBtn = document.getElementById(o.prev);
    const nextBtn = document.getElementById(o.next);
    let idx = 0, front = 0, timer = null, playing = !prefersReducedMotion, hovering = false;

    // hidden buttons so the full-size viewer can step through every design
    const proxyBtns = D.map(([slug, title, , alt]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.tabIndex = -1;
      b.dataset.lightbox = 'images/' + slug + '.jpg';
      b.dataset.caption = title;
      const im = document.createElement('img'); im.alt = alt; b.appendChild(im);
      proxies.appendChild(b);
      return b;
    });
    const dots = D.map(([, title], i) => {
      const d = document.createElement('button');
      d.type = 'button'; d.setAttribute('aria-label', 'Show design ' + (i + 1) + ': ' + title);
      d.addEventListener('click', () => { go(i); restart(); });
      dotsEl.appendChild(d);
      return d;
    });

    const src = (i) => 'images/' + D[i][0] + '-thumb.jpg';
    const paint = (slide, i) => {
      slide.querySelectorAll('img').forEach(im => { im.src = src(i); });
      slide.querySelector('.fg').alt = D[i][3];
    };
    const go = (i) => {
      idx = (i + D.length) % D.length;
      const next = 1 - front;
      paint(slides[next], idx);
      slides[front].classList.remove('on');
      slides[next].classList.add('on');
      front = next;
      titleEl.textContent = D[idx][1];
      catEl.textContent = D[idx][2];
      countEl.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(D.length).padStart(2, '0');
      dots.forEach((d, k) => d.classList.toggle('on', k === idx));
      new Image().src = src((idx + 1) % D.length); // warm up the next one
    };
    const restart = (wait) => {
      clearTimeout(timer);
      if (playing && !hovering) timer = setTimeout(() => { go(idx + 1); restart(); }, wait || 3500);
    };
    prevBtn.addEventListener('click', () => { go(idx - 1); restart(); });
    nextBtn.addEventListener('click', () => { go(idx + 1); restart(); });
    playBtn.addEventListener('click', () => {
      playing = !playing;
      playBtn.textContent = playing ? 'pause' : 'play';
      playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      restart();
    });
    if (prefersReducedMotion) { playBtn.textContent = 'play'; playBtn.setAttribute('aria-pressed', 'false'); }
    root.addEventListener('mouseenter', () => { hovering = true; restart(); });
    root.addEventListener('mouseleave', () => { hovering = false; restart(); });
    // physical arrow keys work while the pointer is over this device or it has focus
    const flash = (el) => { el.classList.add('pressed'); setTimeout(() => el.classList.remove('pressed'), 140); };
    const lb = document.getElementById('lightbox');
    document.addEventListener('keydown', (e) => {
      if (lb && !lb.hidden) return;
      if (!hovering && !root.contains(document.activeElement)) return;
      if (e.target.closest && e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowLeft') { go(idx - 1); restart(); flash(prevBtn); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { go(idx + 1); restart(); flash(nextBtn); e.preventDefault(); }
      else if (e.key === ' ' && e.target === root) { playBtn.click(); flash(playBtn); e.preventDefault(); }
    });
    // swipe on touch screens
    let sx = null;
    screen.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    screen.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) { go(idx + (dx < 0 ? 1 : -1)); restart(); screen.dataset.swiped = '1'; }
    });
    screen.addEventListener('click', () => {
      if (screen.dataset.swiped) { delete screen.dataset.swiped; return; }
      proxyBtns[idx].click();
    });
    go(0); restart(o.firstWait);
  };
  makeViewer({ root: 'laptop', list: LAPTOP_DESIGNS, screen: 'lapScreen', title: 'lapTitle', cat: 'lapCat', count: 'lapCount',
    dots: 'lapDots', proxies: 'lapProxies', play: 'lapPlay', prev: 'lapPrev', next: 'lapNext' });
  makeViewer({ root: 'phone', list: PHONE_DESIGNS, screen: 'phScreen', title: 'phTitle', cat: 'phCat', count: 'phCount',
    dots: 'phDots', proxies: 'phProxies', play: 'phPlay', prev: 'phPrev', next: 'phNext', firstWait: 1800 });

  /* ---------- Image lightbox (case studies and design gallery) ---------- */
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lbImg = document.getElementById('lightboxImg');
    const lbCap = document.getElementById('lightboxCap');
    const lbClose = lightbox.querySelector('.lightbox-close');
    const lbPrev = lightbox.querySelector('.lightbox-nav.prev');
    const lbNext = lightbox.querySelector('.lightbox-nav.next');
    const triggers = Array.from(document.querySelectorAll('[data-lightbox]'));
    let current = -1;

    // only the images that are currently visible can be stepped through
    const visibleTriggers = () => triggers.filter(t => !t.closest('[hidden]'));

    const show = (btn) => {
      current = triggers.indexOf(btn);
      lbImg.src = btn.dataset.lightbox;
      lbImg.alt = btn.querySelector('img') ? btn.querySelector('img').alt : '';
      lbCap.textContent = btn.dataset.caption || '';
      lightbox.classList.remove('zoomed');
      const many = visibleTriggers().length > 1;
      if (lbPrev) lbPrev.hidden = !many;
      if (lbNext) lbNext.hidden = !many;
    };
    const openLb = (btn) => {
      show(btn);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      lbClose.focus();
    };
    const closeLb = () => {
      lightbox.hidden = true;
      lbImg.removeAttribute('src');
      document.body.style.overflow = '';
      if (triggers[current]) triggers[current].focus({ preventScroll: true });
    };
    const step = (dir) => {
      const list = visibleTriggers();
      if (list.length < 2) return;
      const i = list.indexOf(triggers[current]);
      show(list[(i + dir + list.length) % list.length]);
    };

    triggers.forEach(btn => btn.addEventListener('click', () => openLb(btn)));
    lbImg.addEventListener('click', (e) => {
      e.stopPropagation();
      lightbox.classList.toggle('zoomed');
    });
    lbClose.addEventListener('click', closeLb);
    if (lbPrev) lbPrev.addEventListener('click', (e) => { e.stopPropagation(); step(-1); });
    if (lbNext) lbNext.addEventListener('click', (e) => { e.stopPropagation(); step(1); });
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-stage')) closeLb();
    });
    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  /* ---------- Design gallery filters ---------- */
  const filterRow = document.getElementById('designFilters');
  if (filterRow) {
    const chips = filterRow.querySelectorAll('.filter-chip');
    const items = document.querySelectorAll('#designWall .design-item');
    chips.forEach(chip => chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.toggle('active', c === chip));
      const f = chip.dataset.filter;
      items.forEach(it => { it.hidden = !(f === 'all' || it.dataset.cat === f); });
    }));
  }

  /* ---------- Mosaic layout (designs page) ---------- */
  const mosaic = document.querySelector('[data-mosaic]');
  if (mosaic) {
    const GAP = 12;
    const layout = () => {
      const W = mosaic.clientWidth;
      if (!W) return; // hidden view: lay out when it is shown
      const target = W < 560 ? 190 : W < 900 ? 240 : 300;
      const items = Array.from(mosaic.querySelectorAll('.design-item')).filter(i => !i.hidden);
      let row = [], sum = 0;
      const flush = (h) => {
        row.forEach(({ el, r }) => { el.style.width = (r * h) + 'px'; el.style.height = h + 'px'; });
        row = []; sum = 0;
      };
      items.forEach(el => {
        const img = el.querySelector('img');
        const r = img.getAttribute('width') / img.getAttribute('height');
        row.push({ el, r }); sum += r;
        const h = (W - GAP * (row.length - 1) - 0.5) / sum;
        if (h <= target) flush(h);
      });
      if (row.length) {
        const h = (W - GAP * (row.length - 1) - 0.5) / sum;
        flush(Math.min(h, target * 1.1)); // do not blow up a short last row
      }
    };
    mosaic.classList.add('mosaic-on');
    layout();
    let t;
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(layout, 80); });
    document.querySelectorAll('#designFilters .filter-chip').forEach(chip => chip.addEventListener('click', () => setTimeout(layout, 0)));
  }

  /* ---------- Designs page: showcase / all designs switch ---------- */
  const viewBtns = document.querySelectorAll('.dz-switch [data-view]');
  if (viewBtns.length) {
    const showcase = document.getElementById('viewShowcase');
    const all = document.getElementById('viewAll');
    viewBtns.forEach(btn => btn.addEventListener('click', () => {
      const v = btn.dataset.view;
      viewBtns.forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      showcase.hidden = v !== 'showcase';
      all.hidden = v !== 'all';
      window.dispatchEvent(new Event('resize')); // re-run the mosaic now that it has a width
    }));
  }

  /* ---------- Contact form: opens the visitor's email app ---------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const note = document.getElementById('formNote');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = contactForm.elements;
      const name = f.name.value.trim();
      const email = f.email.value.trim();
      const message = f.message.value.trim();
      let ok = true;
      [f.name, f.email, f.message].forEach(el => el.classList.remove('invalid'));
      if (!name) { f.name.classList.add('invalid'); ok = false; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { f.email.classList.add('invalid'); ok = false; }
      if (!message) { f.message.classList.add('invalid'); ok = false; }
      if (!ok) { note.textContent = 'Please fill in your name, a valid email and a message.'; return; }
      const subject = f.subject.value.trim() || 'Message from your portfolio';
      const body = message + '\n\n' + name + '\n' + email;
      note.textContent = 'Opening your email app. If nothing opens, email sahanasriram19@gmail.com directly.';
      window.location.href = 'mailto:sahanasriram19@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  /* ---------- Home page project carousel ---------- */
  const track = document.querySelector('.project-grid.compact');
  if (track && track.children.length > 1) {
    const wrapper = document.createElement('div');
    wrapper.className = 'carousel';
    track.parentNode.insertBefore(wrapper, track);
    wrapper.appendChild(track);
    // a second copy of the cards so the loop has no gap
    Array.from(track.children).forEach(card => {
      const copy = card.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.setAttribute('data-clone', '');
      copy.querySelectorAll('a,button').forEach(el => el.setAttribute('tabindex', '-1'));
      track.appendChild(copy);
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---------- Back to top ---------- */
  const toTop = document.querySelector('.to-top');
  if (toTop) {
    window.addEventListener('scroll', () => {
      toTop.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Gallery filter ---------- */
  const filterPills = document.querySelectorAll('.filter-pill');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterPills.length && galleryItems.length) {
    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        filterPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const category = pill.dataset.filter;

        galleryItems.forEach(item => {
          const matches = category === 'all' || item.dataset.category === category;
          item.classList.toggle('hide', !matches);
        });
      });
    });
  }
});