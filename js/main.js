/* =====================================================================
 * main.js — 인터랙션 및 설정값(config.js) 반영
 * ---------------------------------------------------------------------
 * 채용 정보 문구는 이 파일이 아니라 js/config.js 에서 수정하세요.
 * ===================================================================== */
(function () {
  'use strict';

  var C = window.SITE_CONFIG || {};
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function mailtoHref() {
    var href = 'mailto:' + (C.contactEmail || '');
    if (C.contactSubject) href += '?subject=' + encodeURIComponent(C.contactSubject);
    return href;
  }

  /* -------------------------------------------------------------
   * 1. 설정값 반영
   * ----------------------------------------------------------- */
  function applyConfig() {
    // 텍스트 바인딩: data-bind="키"
    $$('[data-bind]').forEach(function (el) {
      var key = el.getAttribute('data-bind');
      if (C[key] !== undefined && C[key] !== '') el.textContent = C[key];
    });

    // 지원 링크
    $$('[data-apply]').forEach(function (a) {
      if (C.applyUrl) a.setAttribute('href', C.applyUrl);
      if (C.isClosed) {
        a.setAttribute('aria-disabled', 'true');
        a.removeAttribute('href');
      }
    });

    // 모집 마감 안내
    if (C.isClosed) {
      $$('[data-closed-notice]').forEach(function (el) {
        el.textContent = C.closedMessage || '현재 모집이 마감되었습니다.';
        el.hidden = false;
      });
    }

    // 이메일 링크
    if (C.contactEmail) {
      $$('[data-mailto]').forEach(function (a) { a.setAttribute('href', mailtoHref()); });
    }

    // 핵심 정보
    var key = $('#keyinfo-list');
    if (key && Array.isArray(C.keyInfo)) {
      key.innerHTML = C.keyInfo.map(function (it) {
        return '<div><dt>' + escapeHtml(it.label) + '</dt><dd>' + escapeHtml(it.value) + '</dd></div>';
      }).join('');
    }

    // 모집 안내 표
    var details = $('#details-list');
    if (details && Array.isArray(C.details)) {
      details.innerHTML = C.details.map(function (it) {
        return '<div' + (it.highlight ? ' class="is-highlight"' : '') + '><dt>' +
          escapeHtml(it.label) + '</dt><dd>' + escapeHtml(it.value) + '</dd></div>';
      }).join('');
    }

    // 포스터 다운로드 버튼 (파일이 지정된 경우에만 노출)
    var poster = $('#poster-btn');
    if (poster) {
      if (C.posterUrl) {
        poster.setAttribute('href', C.posterUrl);
        poster.hidden = false;
      } else {
        poster.remove();
      }
    }

    buildFaq();
  }

  /* -------------------------------------------------------------
   * 2. FAQ 아코디언
   * ----------------------------------------------------------- */
  function buildFaq() {
    var wrap = $('#faq-list');
    if (!wrap || !Array.isArray(C.faq)) return;

    var email = escapeHtml(C.contactEmail || '');
    var mailLink = '<a href="' + escapeHtml(mailtoHref()) + '">' + email + '</a>';

    wrap.innerHTML = C.faq.map(function (item, i) {
      var id = 'faq-' + (i + 1);
      var answer = escapeHtml(item.a).replace(/\{email\}/g, mailLink);
      return (
        '<div class="acc-item">' +
          '<h3 class="acc-heading">' +
            '<button class="acc-trigger" type="button" aria-expanded="false" id="' + id + '-btn" aria-controls="' + id + '-panel">' +
              '<span class="acc-mark" aria-hidden="true">Q</span>' +
              '<span class="acc-q">' + escapeHtml(item.q) + '</span>' +
              '<span class="acc-icon" aria-hidden="true"></span>' +
            '</button>' +
          '</h3>' +
          '<div class="acc-panel" id="' + id + '-panel" role="region" aria-labelledby="' + id + '-btn">' +
            '<div><p>' + answer + '</p></div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    // 닫힌 패널 안의 링크가 탭 이동에 잡히지 않도록 inert 처리
    $$('.acc-panel', wrap).forEach(function (p) { p.inert = true; });

    wrap.addEventListener('click', function (e) {
      var btn = e.target.closest('.acc-trigger');
      if (!btn) return;
      var item = btn.closest('.acc-item');
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      item.classList.toggle('is-open', !open);
      panel.inert = open;
    });
  }

  /* -------------------------------------------------------------
   * 3. 헤더 / 모바일 메뉴
   * ----------------------------------------------------------- */
  function initHeader() {
    var header = $('.site-header');
    var toggle = $('.menu-toggle');
    var nav = $('#site-nav');
    var mq = window.matchMedia('(max-width: 1024px)');

    function setMenu(open) {
      toggle.setAttribute('aria-expanded', String(open));
      $('.sr-only', toggle).textContent = open ? '메뉴 닫기' : '메뉴 열기';
      nav.classList.toggle('is-open', open);
      header.classList.toggle('menu-active', open);
      document.body.classList.toggle('menu-open', open);
    }

    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
    });
    mq.addEventListener('change', function () { setMenu(false); });

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* -------------------------------------------------------------
   * 4. 현재 섹션 내비게이션 표시 (Active state)
   * ----------------------------------------------------------- */
  function initActiveNav() {
    var links = $$('.site-nav ul a[href^="#"]');
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });

    // 내비게이션에 없는 섹션은 가까운 메뉴로 묶어 표시
    var groups = { impact: 'about', process: 'role', why: 'role', apply: null };
    var sections = $$('main section[id]');

    function update() {
      var y = window.scrollY + window.innerHeight * 0.35;
      var current = null;
      sections.forEach(function (s) { if (s.offsetTop <= y) current = s.id; });
      if (current && Object.prototype.hasOwnProperty.call(groups, current)) current = groups[current];
      links.forEach(function (a) {
        var active = current && map[current] === a;
        a.classList.toggle('is-active', !!active);
        if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }

  /* -------------------------------------------------------------
   * 5. 스크롤 등장 애니메이션 + 숫자 카운트
   * ----------------------------------------------------------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target) || reduceMotion) return;
    var start = null, dur = 1200;
    function frame(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(frame); else el.textContent = target;
    }
    el.textContent = '0';
    requestAnimationFrame(frame);
  }

  function initReveal() {
    var items = $$('.reveal');
    var hero = $('.hero-visual');

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      if (hero) hero.classList.add('is-drawn');
      return;
    }

    if (hero) requestAnimationFrame(function () { hero.classList.add('is-drawn'); });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('is-visible');
        $$('[data-count]', el).forEach(countUp);
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    items.forEach(function (el) { io.observe(el); });
  }

  /* -------------------------------------------------------------
   * 6. 모바일 하단 지원 버튼 / 맨 위로 버튼
   * ----------------------------------------------------------- */
  function initFloating() {
    var bar = $('.mobile-apply');
    var barLink = bar && $('a', bar);
    var toTop = $('.to-top');
    var heroCta = $('.hero-cta');
    var finalCta = $('.cta');

    function visible(el) {
      if (!el) return false;
      var r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    }

    function update() {
      var showBar = !C.isClosed && !visible(heroCta) && !visible(finalCta);
      if (bar) {
        bar.classList.toggle('is-visible', showBar);
        bar.setAttribute('aria-hidden', String(!showBar));
        if (barLink) barLink.tabIndex = showBar ? 0 : -1;
      }
      if (toTop) toTop.hidden = window.scrollY < window.innerHeight * 1.2;
    }

    if (toTop) {
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        var skip = $('.brand');
        if (skip) skip.focus({ preventScroll: true });
      });
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }

  /* -------------------------------------------------------------
   * 7. 앵커 이동 시 포커스 이동 (키보드·스크린리더 사용자)
   * ----------------------------------------------------------- */
  function initAnchors() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href').slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      history.replaceState(null, '', '#' + id);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyConfig();
    initHeader();
    initActiveNav();
    initReveal();
    initFloating();
    initAnchors();
  });
})();
