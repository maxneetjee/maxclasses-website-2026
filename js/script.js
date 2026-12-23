/* Max Classes — small client-side helpers
   - Mobile nav toggle
   - Sticky header shadow on scroll
   - Enquiry form: programme preselect, send on WhatsApp
   - Current year in footer
*/
(function () {
  'use strict';

  // ----- Mobile nav toggle -----
  var navToggle = document.getElementById('navToggle');
  var primaryNav = document.getElementById('primary-nav');
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var open = primaryNav.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    // Close menu when a link is clicked (on mobile)
    primaryNav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && window.matchMedia('(max-width: 720px)').matches) {
        primaryNav.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ----- Header shadow on scroll -----
  var header = document.getElementById('siteHeader');
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 8) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ----- Enquiry form -----
  // Programme pages link to contact.html#dropper etc: preselect that programme.
  // "Send on WhatsApp instead" carries over whatever has been typed so far.
  var form = document.getElementById('enquiry');
  if (form) {
    var program = form.elements.program;
    var option = program.querySelector('[data-key="' + window.location.hash.slice(1).replace(/[^a-z0-9-]/g, '') + '"]');
    if (option) {
      option.selected = true;
      form.scrollIntoView();
    }
    var waLink = document.getElementById('enquiryWhatsApp');
    waLink.addEventListener('click', function () {
      var lines = ['Hello Max Classes, I have an enquiry.'];
      [['Name', 'name'], ['Phone', 'phone'], ['Programme', 'program'], ['Message', 'message']].forEach(function (f) {
        var value = form.elements[f[1]].value.trim();
        if (value) lines.push(f[0] + ': ' + value);
      });
      waLink.href = 'https://wa.me/919622043332?text=' + encodeURIComponent(lines.join('\n'));
    });
  }

  // ----- Auto year in footer -----
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
