// ============================================================
// js/main.js
// This file makes the page work:
//   1. Fill your name and contact links from js/data.js.
//   2. Open and close the phone menu.
//   3. Add a background to the top bar after you scroll.
//   4. Fade sections in when they come into view.
//   5. Build the project filter buttons and filter the cards.
//   6. Open and close the FAQ answers.
//   7. Show the year and the local time in the footer.
//
// Video numbers (#) refer to the Bro Code JavaScript playlist.
// The README explains every part slowly.
// ============================================================

// ------------------------------------------------------------
// 1. YOUR DETAILS (from js/data.js)
// ------------------------------------------------------------

// waLink() builds the WhatsApp link from the number and the
// message in data.js. encodeURIComponent() makes the text safe
// for a URL: spaces become %20, commas become %2C, and so on.
// (Strings: #14, #15, #16. Functions: #22.)
function waLink() {
  return 'https://wa.me/' + profile.whatsapp + '?text=' + encodeURIComponent(profile.whatsappText);
}

// Put the profile details into every element that asks for them.
// Example: <span data-profile="name"></span> gets profile.name.
// el.dataset.profile reads the value of the data-profile attribute.
// (Finding elements: #64. Attributes: #71 with setAttribute below.)
function fillProfile() {
  document.querySelectorAll('[data-profile]').forEach(function (el) {
    const key = el.dataset.profile; // for example "name"
    el.textContent = profile[key]; // profile["name"] is the same as profile.name
  });

  // Every link with data-wa gets the WhatsApp address.
  document.querySelectorAll('[data-wa]').forEach(function (link) {
    link.href = waLink();
  });

  // Every link with data-email gets a mailto: address.
  document.querySelectorAll('[data-email]').forEach(function (link) {
    link.href = 'mailto:' + profile.email;
  });

  // The logo link at the top needs a label for screen readers.
  const brand = document.querySelector('.nav__brand');
  brand.setAttribute('aria-label', profile.name + ' home');
}

// Add the social links from data.js into every [data-socials] box.
// For example: profile.socials[0].label is "GitHub".
// data-socials="arrow" adds the small arrow after each name.
function renderSocials() {
  document.querySelectorAll('[data-socials]').forEach(function (box) {
    const withArrow = box.dataset.socials === 'arrow';
    let html = '';

    profile.socials.forEach(function (social) {
      html += '<a href="' + social.href + '" target="_blank" rel="noreferrer">' + social.label;
      if (withArrow) {
        html += ' <span aria-hidden="true">&#8599;</span>';
      }
      html += '</a>';
    });

    box.innerHTML += html;
  });
}

// ------------------------------------------------------------
// 2. TOP BAR: OPEN AND CLOSE THE PHONE MENU
// ------------------------------------------------------------
// The button [data-nav-toggle] opens the panel [data-nav-panel].
// JavaScript only changes classes. CSS does the showing and hiding.
// (Click events: #67. classList: #71. If / else: #10.)
function initMenu() {
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');
  const panel = document.querySelector('[data-nav-panel]');

  function setMenu(open) {
    panel.classList.toggle('is-open', open);
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    // Stop the page behind the menu from scrolling while it is open.
    document.body.style.overflow = open ? 'hidden' : '';
  }

  toggle.addEventListener('click', function () {
    const isOpen = panel.classList.contains('is-open');
    setMenu(!isOpen); // true becomes false, false becomes true
  });

  // Tapping a link in the panel closes the menu.
  panel.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenu(false);
    });
  });

  // Tapping the logo also closes the menu (the logo is outside the panel).
  nav.querySelector('.nav__brand').addEventListener('click', function () {
    setMenu(false);
  });
}

// ------------------------------------------------------------
// 3. TOP BAR: BACKGROUND AFTER YOU SCROLL
// ------------------------------------------------------------
// window.scrollY is how far down the page is scrolled, in pixels.
// Past 12 pixels we add the class nav--scrolled.
// (Scroll event: same idea as a click event, #67. Compare: #10.)
function initNavScroll() {
  const nav = document.querySelector('[data-nav]');

  function onScroll() {
    nav.classList.toggle('nav--scrolled', window.scrollY > 12);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once at the start, in case the page opens scrolled down
}

// ------------------------------------------------------------
// 4. FADE SECTIONS IN WHEN THEY COME INTO VIEW
// ------------------------------------------------------------
// index.html marks elements with data-reveal. Here we add the
// class "reveal" (which makes them invisible and ready to move)
// and watch them with IntersectionObserver, a browser tool that
// tells us when an element enters the screen. When it enters, we
// add "is-visible" and the CSS transition brings it in.
//
// If JavaScript breaks, the "reveal" class is never added, so all
// text stays visible. That is safer for a real website.
// (forEach: #32. Arrow functions, a shorter way to write the
// callbacks below: #37.)
function initReveal() {
  const items = document.querySelectorAll('[data-reveal]');

  // Some people turn off animations in their phone settings.
  // Respect that: show everything at once.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(function (item) {
      item.classList.add('is-visible');
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach(function (item) {
    item.classList.add('reveal');
    observer.observe(item);
  });
}

// ------------------------------------------------------------
// 5. PROJECTS: FILTER BUTTONS
// ------------------------------------------------------------
// Every project card in index.html has a data-tag, for example
// data-tag="Business". We read the tags, build one button for
// each tag (plus "All"), and show only the matching cards.
// Add a new project with a new tag and its button appears here
// by itself.
// (Arrays: #25. Creating elements: #66. Show and hide: #69.)
function initFilters() {
  const filterBox = document.querySelector('[data-filters]');
  const cards = document.querySelectorAll('.project');

  // Start with "All", then add each new tag one time.
  const tags = ['All'];
  cards.forEach(function (card) {
    const tag = card.dataset.tag;
    if (!tags.includes(tag)) {
      tags.push(tag);
    }
  });

  // One button per tag.
  tags.forEach(function (tag) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter';
    button.textContent = tag;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', 'false');
    button.addEventListener('click', function () {
      showProjects(tag);
    });
    filterBox.appendChild(button);
  });

  // Show only the cards that match the chosen tag.
  function showProjects(tag) {
    filterBox.querySelectorAll('.filter').forEach(function (button) {
      const isActive = button.textContent === tag;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-selected', isActive);
    });

    cards.forEach(function (card) {
      // "All" shows every card. Otherwise the tag must match.
      const show = tag === 'All' || card.dataset.tag === tag;
      card.hidden = !show; // hidden is an HTML attribute: true hides the card
    });
  }

  // Start with "All" active and every card visible.
  showProjects('All');
}

// ------------------------------------------------------------
// 6. FAQ: OPEN ONE ANSWER AT A TIME
// ------------------------------------------------------------
// Each item has a button .faq__q and an answer .faq__a.
// The class "is-open" changes the icon, and the "hidden"
// attribute on the answer hides the text. The first question is
// already open in index.html (class is-open, no hidden attribute).
function initFaq() {
  const items = document.querySelectorAll('.faq__item');

  function closeItem(item) {
    item.classList.remove('is-open');
    item.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
    item.querySelector('.faq__a').hidden = true;
  }

  items.forEach(function (item) {
    const button = item.querySelector('.faq__q');

    button.addEventListener('click', function () {
      const wasOpen = item.classList.contains('is-open');

      // Close every item first.
      items.forEach(closeItem);

      // If the clicked item was closed, open it now.
      // If it was open, it stays closed (all answers closed).
      if (!wasOpen) {
        item.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
        item.querySelector('.faq__a').hidden = false;
      }
    });
  });
}

// ------------------------------------------------------------
// 7. FOOTER: YEAR AND LOCAL TIME
// ------------------------------------------------------------

// The year in the copyright line changes by itself on January 1st.
// (Date object: #51. Math: #3, #8.)
function showYear() {
  const year = new Date().getFullYear();
  document.querySelector('[data-year]').textContent = year;
}

// The time in your city. profile.timeZone (in data.js) decides
// which city. Intl.DateTimeFormat is a built-in tool that knows
// the time in every time zone. It is not in the playlist.
function showTime() {
  const el = document.querySelector('[data-time]');
  const time = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: profile.timeZone,
  }).format(new Date());
  el.textContent = time;
}

function initTime() {
  showTime();
  // Refresh every 30 seconds, so the clock stays correct.
  setInterval(showTime, 30000);
}

// ------------------------------------------------------------
// START: run everything when the page is ready
// ------------------------------------------------------------
// The two script tags are at the end of <body>, so all the HTML
// above them is already loaded. That is why it is safe to find
// elements right away. data.js loads first, so "profile" exists.
fillProfile();
renderSocials();
initMenu();
initNavScroll();
initReveal();
initFilters();
initFaq();
showYear();
initTime();
