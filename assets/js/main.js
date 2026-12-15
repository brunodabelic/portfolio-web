/* =========================================================
   Bruno Dabelić · portfolio · glavni JavaScript
   1. podaci o galerijama   5. animacije pri skrolanju
   2. zaglavlje             6. filter radova
   3. mobilni izbornik      7. pregled radova (lightbox)
   4. naslovna (hero)       8. kontakt obrazac
   ========================================================= */
(() => {
  'use strict';
  window.__animReady = true;

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const animate = hasGSAP && !reduceMotion;
  if (!animate) root.classList.remove('js-anim');
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  /* ---------- 1. Podaci o galerijama ---------- */
  const D = 'assets/img/dizajn/';
  const F = 'assets/img/foto/';

  const FOTO = [
    ['01-low-key-portret', 'Low key portret', 'Vježba 6a · low key, studijska rasvjeta'],
    ['02-crveni-okvir', 'Crveni okvir', 'Vježba 4a · lov na boje, eksterijer'],
    ['03-zastave', 'Zastave', 'Vježba 4a · lov na boje, eksterijer · Canon EOS 700D · 1/50 s · f/22 · 18 mm'],
    ['04-tenisica', 'Tenisica', 'Vježba 4b · lov na boje, interijer · iPhone 15 Pro Max · 1/60 s · f/1.8'],
    ['05-sakristija', 'Sakristija', 'Vježba 4b · lov na boje, interijer · iPhone 15 Pro Max · 1/60 s · f/2.2'],
    ['06-ograda-i-sjena', 'Ograda i sjena', 'Vježba 5a · svjetlo kao priča · iPhone 15 Pro Max · 1/680 s · f/2.8'],
    ['07-stup', 'Stup', 'Vježba 5a · svjetlo kao priča · iPhone 15 Pro Max · 1/9009 s · f/1.8'],
    ['08-silueta', 'Silueta', 'Vježba 5b · plan i rakurs · Canon EOS 700D · 1/500 s · f/10 · 18 mm'],
    ['09-zoom-portret', 'Zoom portret', 'Vježba 1 · zoom efekt, duža ekspozicija'],
    ['10-eksplozija', 'Eksplozija', 'Vježba 1 · zoom efekt, duža ekspozicija'],
    ['11-white-balance', 'White balance', 'Vježba 3 · isti kadar pod različitim izvorima svjetla'],
    ['12-high-key', 'High key', 'Vježba 6b · high key'],
    ['13-portret', 'Portret', 'Vježba 7 · kreativna fotografija, polazna fotografija'],
    ['14-pop-art-serija', 'Pop art serija', 'Vježba 7 · kreativna fotografija, interpretacija slikarskog stila'],
  ].map(([file, title, info], i) => ({
    src: `${F}${file}.webp`,
    alt: title,
    caption: `${String(i + 1).padStart(2, '0')} ${title} · ${info}`,
  }));

  const GALLERIES = {
    'bd-monogram': {
      title: 'BD monogram',
      meta: 'Grafički dizajn · Logo',
      text: 'Logo je razvijen iz inicijala B i D. Više skiciranih smjerova svedeno je na snažan geometrijski monogram. Crna boja daje autoritet, a kompaktna forma jasnoću identiteta.',
      images: [{ src: `${D}bd-monogram.webp`, alt: 'BD monogram, skice i finalni znak' }],
    },
    'plakat-fmk': {
      title: 'Festival mladog kazališta',
      meta: 'Grafički dizajn · Plakat',
      text: 'Plakat je koncipiran oko simbolike kazališnih maski: radosti i tuge, drame i komedije. Fragmentirani elementi sugeriraju energiju festivala, dok tamna pozadina gradi scenski intenzitet.',
      images: [{ src: `${D}plakat-fmk.webp`, alt: 'Plakat Festivala mladog kazališta s fragmentiranim maskama' }],
    },
    tipografija: {
      title: 'Dinamična tipografija',
      meta: 'Grafički dizajn · Tipografija',
      text: 'Formu pume izgradio sam isključivo od tipografskih znakova. Veličinom, gustoćom i ritmom znakova oblikovao sam siluetu i pokret, a crveno-crni kontrast pojačava energiju kompozicije.',
      images: [{ src: `${D}tipografija-puma.webp`, alt: 'Silueta pume izgrađena od tipografskih znakova' }],
    },
    rotvajler: {
      title: 'Rotvajler',
      meta: 'Grafički dizajn · Prijelom časopisa',
      text: 'Slobodna mreža povezuje snažnu fotografiju, zlatne akcente i jasnu tipografsku hijerarhiju. Pogled čitatelja vodi se od naslovnice preko dvostranice do završnog kadra.',
      images: [
        { src: `${D}rotvajler-naslovnica.webp`, alt: 'Rotvajler, naslovnica', caption: 'Naslovnica' },
        { src: `${D}rotvajler-dvostranica.webp`, alt: 'Rotvajler, dvostranica', caption: 'Dvostranica' },
        { src: `${D}rotvajler-zavrsnica.webp`, alt: 'Rotvajler, završna stranica', caption: 'Završnica' },
      ],
    },
    'vizualna-anarhija': {
      title: 'Vizualna anarhija',
      meta: 'Grafički dizajn · Digitalni kolaž',
      text: 'Najslobodniji zadatak namjerno odbacuje urednu hijerarhiju. Post-apokaliptična kultura, teksture, simboli i fotografija grade vizualni kaos koji ipak prenosi jasnu priču.',
      images: [{ src: `${D}vizualna-anarhija.webp`, alt: 'Digitalni kolaž s post-apokaliptičnim simbolima' }],
    },
    skice: {
      title: 'Skicom do rješenja',
      meta: 'Grafički dizajn · Proces',
      text: 'Vježbu sam započeo ručnim skiciranjem i istražio više kompozicijskih smjerova. Odabrano rješenje razradio sam do finalne forme. Iteracija je temelj dizajnerskog procesa.',
      images: [
        { src: `${D}skica-01.webp`, alt: 'Ručna skica: kompozicija u tri jednaka dijela', caption: '01A / Kompozicija' },
        { src: `${D}skica-02.webp`, alt: 'Ručna skica: riba unutar morskog psa', caption: '01B / Varijacija' },
      ],
    },
    'medijska-fotografija': {
      title: 'Medijska fotografija',
      meta: 'Fotografija · Sveučilište Sjever · 2026./2027.',
      text: '',
      images: FOTO,
    },
  };

  /* pomoćne funkcije */
  const splitInto = (el, cls) => {
    const text = el.textContent;
    el.textContent = '';
    [...text].forEach((ch) => {
      const s = document.createElement('span');
      s.className = cls;
      s.textContent = ch;
      el.appendChild(s);
    });
    return el.querySelectorAll(`.${cls}`);
  };
  const splitWords = (el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach((w, i) => {
      const s = document.createElement('span');
      s.className = 'word';
      s.textContent = w;
      el.appendChild(s);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    return el.querySelectorAll('.word');
  };

  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

  /* ---------- 2. Zaglavlje: prozirno preko naslovne, zatim "staklo" ---------- */
  const header = document.querySelector('[data-header]');
  const hero = document.querySelector('[data-hero]');
  let ticking = false;
  const updateHeader = () => {
    const limit = hero ? hero.offsetHeight - 90 : 24;
    header?.classList.toggle('is-solid', window.scrollY > limit);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(updateHeader); ticking = true; }
  }, { passive: true });
  updateHeader();

  /* ---------- 3. Mobilni izbornik ---------- */
  const menuBtn = document.querySelector('[data-menu-btn]');
  const menu = document.getElementById('mobile-menu');
  const setMenu = (open) => {
    if (!menu || !menuBtn) return;
    menu.classList.toggle('is-open', open);
    menu.inert = !open;
    header?.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Zatvori izbornik' : 'Otvori izbornik');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && animate) {
      gsap.fromTo(menu.querySelectorAll('[data-menu-item]'),
        { yPercent: 110 },
        { yPercent: 0, duration: 1, ease: 'expo.out', stagger: 0.07, delay: 0.2 });
    }
  };
  menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuBtn?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuBtn.focus();
    }
  });
  window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- 4. Naslovna: uvodna animacija, nišan, video u pozadini ---------- */
  function initHeroVideo() {
    const holder = document.getElementById('hero-video');
    if (!holder || reduceMotion || location.protocol === 'file:') return;
    // Na mobitelu YouTube prikazuje svoje gumbe preko videa (a iPhone u štednom načinu blokira autoplay),
    // zato se video učitava samo na računalu — mobitel dobiva sliku s laganim zumiranjem (CSS).
    if (!window.matchMedia('(min-width: 768px) and (pointer: fine)').matches) return;
    const conn = navigator.connection;
    if (conn && (conn.saveData || /2g$/.test(conn.effectiveType || ''))) return;

    const id = holder.dataset.videoId;
    const start = Number(holder.dataset.start || 0);
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof previous === 'function') previous();
      new YT.Player(holder, {
        host: 'https://www.youtube-nocookie.com',
        videoId: id,
        width: '100%',
        height: '100%',
        playerVars: {
          autoplay: 1, mute: 1, controls: 0, loop: 1, playlist: id, start,
          playsinline: 1, rel: 0, modestbranding: 1, disablekb: 1, fs: 0, iv_load_policy: 3,
          origin: location.origin, widget_referrer: location.href,
        },
        events: {
          onReady: (e) => { e.target.mute(); e.target.playVideo(); },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.PLAYING) setTimeout(() => hero.classList.add('video-on'), 700);
          },
        },
      });
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    document.head.appendChild(s);
  }

  if (hero) {
    if (animate) {
      document.querySelectorAll('[data-split]').forEach((el) => splitInto(el, 'char'));
      const draws = hero.querySelectorAll('.ch-draw');
      draws.forEach((el) => {
        const len = el.getTotalLength();
        el.style.strokeDasharray = len;
        el.style.strokeDashoffset = len;
      });

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('.hero-title .char', { yPercent: 118, duration: 1.5, stagger: 0.045 }, 0.15)
        .from('.hero-rule', { scaleX: 0, duration: 1.6 }, 0.55)
        .from('[data-hero-fade]', { autoAlpha: 0, y: 18, duration: 1.2, stagger: 0.1 }, 0.75)
        .from('.crosshair', { autoAlpha: 0, scale: 0.7, rotate: -45, duration: 2 }, 0.35)
        .to(draws, { strokeDashoffset: 0, duration: 2, stagger: 0.15, ease: 'power3.inOut' }, 0.5)
      gsap.set('[data-hero-anim]', { visibility: 'visible' });

      // paralaksa pri skrolanju
      const scrub = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('[data-hero-content]', { yPercent: -14, autoAlpha: 0.15, ease: 'none', scrollTrigger: scrub });
      gsap.to('.hero-media', { scale: 1.1, ease: 'none', scrollTrigger: { ...scrub } });

      // nišan lagano prati pokazivač miša
      if (window.matchMedia('(pointer: fine)').matches) {
        const inner = hero.querySelector('.crosshair-inner');
        const xTo = gsap.quickTo(inner, 'x', { duration: 1, ease: 'power3' });
        const yTo = gsap.quickTo(inner, 'y', { duration: 1, ease: 'power3' });
        hero.addEventListener('pointermove', (e) => {
          const r = hero.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * 0.05);
          yTo((e.clientY - r.top - r.height / 2) * 0.05);
        });
      }
    }
    initHeroVideo();
  }

  /* ---------- 5. Animacije pri skrolanju ---------- */
  if (animate) {
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.fromTo(el, { autoAlpha: 0, y: 36 }, {
        autoAlpha: 1, y: 0, duration: 1.3, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });

    gsap.utils.toArray('[data-reveal-img]').forEach((el) => {
      const img = el.querySelector('img');
      gsap.fromTo(el, { clipPath: 'inset(14% 10% 14% 10% round 6px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 6px)', duration: 1.5, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
      if (img) {
        gsap.fromTo(img, { scale: 1.3 }, {
          scale: 1, duration: 1.8, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      }
    });

    // uvodna rečenica se "pali" riječ po riječ dok skrolaš
    document.querySelectorAll('[data-words]').forEach((el) => {
      gsap.fromTo(splitWords(el), { opacity: 0.12 }, {
        opacity: 1, ease: 'none', stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 50%', scrub: 0.6 },
      });
    });

    window.addEventListener('load', () => ScrollTrigger.refresh());
  }

  /* ---------- 6. Filter radova (stranica Radovi) ---------- */
  const chips = document.querySelectorAll('[data-filter]');
  const groups = document.querySelectorAll('[data-category]');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => {
      const on = c === chip;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    groups.forEach((g) => { g.hidden = !(filter === 'sve' || g.dataset.category === filter); });
    if (animate) {
      const visible = [...groups].filter((g) => !g.hidden);
      gsap.fromTo(visible, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08 });
      ScrollTrigger.refresh();
    }
  }));

  /* ---------- 7. Pregled radova (lightbox) ---------- */
  const lb = document.getElementById('lightbox');
  if (lb) {
    const stage = lb.querySelector('[data-lb-stage]');
    const titleEl = lb.querySelector('[data-lb-title]');
    const textEl = lb.querySelector('[data-lb-text]');
    const metaEl = lb.querySelector('[data-lb-meta]');
    const countEl = lb.querySelector('[data-lb-count]');
    const navEl = lb.querySelector('[data-lb-nav]');
    let gallery = null;
    let index = 0;
    let lastFocus = null;

    const open = () => {
      lastFocus = document.activeElement;
      if (!lb.open) lb.showModal();
      document.body.style.overflow = 'hidden';
    };

    const showImage = () => {
      const item = gallery.images[index];
      const img = new Image();
      img.src = item.src;
      img.alt = item.alt || '';
      img.decoding = 'async';
      stage.replaceChildren(img);
      titleEl.textContent = gallery.title;
      metaEl.textContent = gallery.meta || '';
      textEl.textContent = [item.caption, gallery.text].filter(Boolean).join(' · ');
      navEl.hidden = gallery.images.length < 2;
      const pad = (n) => String(n).padStart(2, '0');
      countEl.textContent = `${pad(index + 1)} / ${pad(gallery.images.length)}`;
      if (animate) gsap.fromTo(img, { autoAlpha: 0, scale: 0.985 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'expo.out' });
    };

    const openGallery = (id, start) => {
      gallery = GALLERIES[id];
      if (!gallery) return;
      index = Math.min(Math.max(start || 0, 0), gallery.images.length - 1);
      showImage();
      open();
    };

    const openVideo = (id, title, meta, vertical) => {
      const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
      // Otvoreno dvoklikom na datoteku (file://): YouTube tada ne dobije adresu stranice i javlja
      // grešku 153, pa se video otvara izravno na YouTubeu.
      if (location.protocol === 'file:') {
        window.open(watchUrl, '_blank', 'noopener');
        return;
      }
      gallery = null;
      const box = document.createElement('div');
      box.className = vertical ? 'lb-video is-vertical' : 'lb-video';
      const frame = document.createElement('iframe');
      const params = new URLSearchParams({
        autoplay: '1', rel: '0', modestbranding: '1', playsinline: '1',
        origin: location.origin, widget_referrer: location.href,
      });
      frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?${params}`;
      frame.referrerPolicy = 'strict-origin-when-cross-origin'; // YouTube traži adresu stranice
      frame.title = title || 'Video';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      box.appendChild(frame);
      stage.replaceChildren(box);
      titleEl.textContent = title || '';
      metaEl.textContent = meta || '';
      // rezervni put ako player ipak javi grešku
      const link = document.createElement('a');
      link.href = watchUrl;
      link.target = '_blank';
      link.rel = 'noopener';
      link.className = 'link-u';
      link.textContent = 'Ne pokreće se? Otvori na YouTubeu ↗';
      textEl.replaceChildren(link);
      navEl.hidden = true;
      open();
    };

    const step = (dir) => {
      if (!gallery) return;
      index = (index + dir + gallery.images.length) % gallery.images.length;
      showImage();
    };

    lb.querySelector('[data-lb-prev]')?.addEventListener('click', () => step(-1));
    lb.querySelector('[data-lb-next]')?.addEventListener('click', () => step(1));
    lb.querySelector('[data-lb-close]')?.addEventListener('click', () => lb.close());
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target === stage) lb.close(); });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });
    lb.addEventListener('close', () => {
      stage.replaceChildren();
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    });

    // listanje prstom na mobitelu
    let touchX = null;
    stage.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      touchX = null;
    });

    document.addEventListener('click', (e) => {
      const g = e.target.closest('[data-gallery]');
      if (g) { e.preventDefault(); openGallery(g.dataset.gallery, Number(g.dataset.index || 0)); return; }
      const v = e.target.closest('[data-video]');
      if (v) { e.preventDefault(); openVideo(v.dataset.video, v.dataset.title, v.dataset.meta, v.hasAttribute('data-vertical')); }
    });
  }

  /* ---------- 8. Kontakt obrazac (Web3Forms, bez vlastitog servera) ---------- */
  const form = document.querySelector('[data-contact-form]');
  if (form) {
    const status = form.querySelector('[data-form-status]');
    const button = form.querySelector('button[type="submit"]');
    const email = 'bruno.dabelic85@gmail.com';
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const key = form.querySelector('[name="access_key"]').value;
      if (!key || key.startsWith('UPISI')) {
        status.textContent = `Obrazac još nije spojen. Piši mi izravno na ${email}.`;
        return;
      }
      button.disabled = true;
      status.textContent = 'Šaljem…';
      try {
        const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
        const data = await res.json();
        if (!data.success) throw new Error(data.message);
        form.reset();
        status.textContent = 'Hvala! Poruka je poslana, javit ću se uskoro.';
      } catch {
        status.textContent = `Nešto nije u redu. Pokušaj ponovno ili piši na ${email}.`;
      } finally {
        button.disabled = false;
      }
    });
  }
})();
