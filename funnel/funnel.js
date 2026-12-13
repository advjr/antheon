// Antheon booking funnel: tracking, video facade, FAQ, sticky CTA, attribution and the audit form.
// Works alongside blog/blog.js (reveals and the shared scroll controller).
(function () {
  var dl = (window.dataLayer = window.dataLayer || []);
  var push = function (o) { dl.push(o); };
  var store = {
    get: function (k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  var THANKS = '/tour-operator-crm-dashboard-thank-you.htm';

  // ---------- Attribution: first-touch UTMs and referrer for this visit ----------
  var attr = store.get('antheon_funnel_attr');
  if (!attr) {
    var qs = new URLSearchParams(location.search);
    attr = {
      utm_source: qs.get('utm_source') || '', utm_medium: qs.get('utm_medium') || '', utm_campaign: qs.get('utm_campaign') || '',
      utm_content: qs.get('utm_content') || '', utm_term: qs.get('utm_term') || '',
      referrer: document.referrer || '', landing_page: location.pathname + location.search,
    };
    store.set('antheon_funnel_attr', attr);
  }
  document.querySelectorAll('[data-track]').forEach(function (input) { input.value = attr[input.getAttribute('data-track')] || ''; });

  // ---------- CTA clicks (one event per click) ----------
  document.addEventListener('click', function (e) {
    var cta = e.target.closest('[data-cta-loc]');
    if (cta && cta.type !== 'submit') push({ event: 'cta_click', cta_location: cta.getAttribute('data-cta-loc'), cta_label: cta.getAttribute('data-cta-label') || cta.textContent.trim() });
    var demo = e.target.closest('[data-demo-link]');
    if (demo) push({ event: 'demo_open', demo_location: demo.getAttribute('data-demo-link') });
  });

  // ---------- Video facade: nothing loads until the visitor presses play ----------
  var played = false;
  document.querySelectorAll('.vid-play').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wrap = btn.parentNode;
      var v = document.createElement('video');
      v.src = btn.getAttribute('data-video-src');
      v.muted = true; v.playsInline = true; v.controls = true; v.loop = true;
      v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
      v.setAttribute('aria-label', 'Travelz CRM walkthrough, 59 seconds, no sound');
      wrap.replaceChild(v, btn);
      var p = v.play(); if (p && p.catch) p.catch(function () {});
      v.focus({ preventScroll: true });
      if (!played) { played = true; push({ event: 'video_play', video_title: 'Travelz CRM walkthrough' }); }
    });
  });

  // ---------- FAQ accordion ----------
  document.querySelectorAll('.faq-b').forEach(function (b) {
    b.addEventListener('click', function () {
      var panel = document.getElementById(b.getAttribute('aria-controls'));
      var open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      if (open) push({ event: 'faq_open', question: b.textContent.trim().slice(0, 100) });
    });
  });

  // ---------- Scroll depth (25, 50, 75, 90 percent), each fired once ----------
  if ('IntersectionObserver' in window) {
    var holder = document.createElement('div');
    holder.setAttribute('aria-hidden', 'true');
    holder.style.cssText = 'position:absolute;left:0;top:0;width:1px;height:100%;pointer-events:none;';
    document.body.style.position = 'relative';
    document.body.appendChild(holder);
    var depthIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        push({ event: 'scroll_depth', percent: +en.target.getAttribute('data-p') });
        depthIO.unobserve(en.target);
      });
    });
    [25, 50, 75, 90].forEach(function (p) {
      var s = document.createElement('div');
      s.setAttribute('data-p', p);
      s.style.cssText = 'position:absolute;left:0;width:1px;height:1px;top:' + p + '%;';
      holder.appendChild(s);
      depthIO.observe(s);
    });
  }

  // ---------- Mobile sticky CTA: after the hero, hidden while the form is on screen ----------
  var sticky = document.getElementById('stickyCta');
  var hero = document.getElementById('hero'), book = document.getElementById('book');
  if (sticky && hero && book && 'IntersectionObserver' in window) {
    var heroGone = false, formShown = false;
    var setSticky = function () {
      var on = heroGone && !formShown;
      sticky.classList.toggle('show', on);
      sticky.setAttribute('aria-hidden', String(!on));
      sticky.tabIndex = on ? 0 : -1;
    };
    new IntersectionObserver(function (es) { heroGone = !es[0].isIntersecting && es[0].boundingClientRect.top < 0; setSticky(); }, { rootMargin: '-120px 0px 0px 0px' }).observe(hero.querySelector('.f-actions') || hero);
    new IntersectionObserver(function (es) { formShown = es[0].isIntersecting; setSticky(); }).observe(book);
  }

  // ---------- Booking links: carry the visitor's campaign tags to book.antheonph.com ----------
  // First-touch UTMs from this visit win; otherwise the funnel tags itself as the source.
  document.querySelectorAll('a[data-book]').forEach(function (a) {
    var u = new URL(a.href);
    var tags = attr.utm_source
      ? { utm_source: attr.utm_source, utm_medium: attr.utm_medium, utm_campaign: attr.utm_campaign, utm_content: attr.utm_content, utm_term: attr.utm_term }
      : { utm_source: 'antheon-site', utm_medium: 'funnel', utm_campaign: document.body.getAttribute('data-campaign') || 'tour-operator-crm', utm_content: a.getAttribute('data-cta-loc') || '' };
    Object.keys(tags).forEach(function (k) { if (tags[k]) u.searchParams.set(k, tags[k]); });
    a.href = u.toString();
  });

  // ---------- Book now first, request form on demand ----------
  // Without JS both stay visible; with JS the form waits behind "Send a request instead".
  var bookCard = document.getElementById('book-card');
  var showReq = document.getElementById('show-request');
  var showBook = document.getElementById('show-book');
  var reqForm = document.getElementById('audit-form');
  if (bookCard && showReq && showBook && reqForm) {
    var swap = function (toForm) {
      bookCard.hidden = toForm; showReq.hidden = toForm;
      reqForm.hidden = !toForm; showBook.hidden = !toForm;
      showReq.setAttribute('aria-expanded', String(toForm));
    };
    swap(false);
    showReq.addEventListener('click', function () {
      swap(true);
      push({ event: 'request_form_open', cta_location: 'final' });
      var first = reqForm.querySelector('#f-name');
      if (first) first.focus({ preventScroll: true });
      reqForm.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    });
    showBook.addEventListener('click', function () {
      swap(false);
      var cta = bookCard.querySelector('a[data-book]');
      if (cta) cta.focus({ preventScroll: true });
      bookCard.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    });
  }

  // ---------- Audit form ----------
  var form = document.getElementById('audit-form');
  if (form) {
    var started = false;
    form.addEventListener('input', function () { if (!started) { started = true; push({ event: 'form_start', form_id: 'tour_crm_audit' }); } });
    var showErr = function (input, errId, bad) {
      var err = document.getElementById(errId);
      input.setAttribute('aria-invalid', String(bad));
      if (err) err.hidden = !bad;
    };
    form.addEventListener('submit', function (e) {
      var name = form.querySelector('#f-name'), email = form.querySelector('#f-email');
      var badName = !name.value.trim();
      var badEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
      showErr(name, 'f-name-err', badName);
      showErr(email, 'f-email-err', badEmail);
      if (badName || badEmail) { e.preventDefault(); (badName ? name : email).focus(); return; }
      push({ event: 'form_submit', form_id: 'tour_crm_audit', cta_location: 'final', utm_source: attr.utm_source, utm_medium: attr.utm_medium, utm_campaign: attr.utm_campaign });
      // The thank-you page fires booking_complete once, only when this flag is present.
      store.set('antheon_audit_pending', { at: Date.now(), utm_source: attr.utm_source, utm_medium: attr.utm_medium, utm_campaign: attr.utm_campaign });
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = 'Sending your request…';
      var go = function () { location.href = THANKS; };
      var frame = document.querySelector('iframe[name="ml_funnel_iframe"]');
      if (frame) frame.addEventListener('load', function () { setTimeout(go, 150); }, { once: true });
      setTimeout(go, 4000); // fallback if the email service is slow to answer
    });
  }
})();
