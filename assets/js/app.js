/**
 * LastBrowser Web Platform - Main Application Logic
 * Zero Telemetry · High Performance · Local-first
 */

document.addEventListener('DOMContentLoaded', function() {
  // --- 1. Mobile Menu Drawer (a11y: aria-expanded, Escape, Fokus-Rueckgabe, Scroll-Lock) ---
  var mobileToggle = document.querySelector('.mobile-toggle');
  var mobileDrawer = document.querySelector('.mobile-drawer');
  if (mobileToggle && mobileDrawer) {
    var lastFocus = null;
    var setDrawer = function(open) {
      mobileDrawer.classList.toggle('open', open);
      if (open) {
        mobileDrawer.removeAttribute('hidden');
      } else {
        mobileDrawer.setAttribute('hidden', '');
      }
      mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-open', open);
      if (open) {
        lastFocus = document.activeElement;
        var first = mobileDrawer.querySelector('nav a, nav button');
        if (first) first.focus();
      } else if (lastFocus && lastFocus.focus) {
        lastFocus.focus();
      }
    };
    mobileToggle.addEventListener('click', function() {
      setDrawer(!mobileDrawer.classList.contains('open'));
    });
    mobileDrawer.addEventListener('click', function(e) {
      if (e.target.closest('a')) setDrawer(false);
    });
    document.addEventListener('keydown', function(e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && mobileDrawer.classList.contains('open')) {
        setDrawer(false);
        mobileToggle.focus();
      }
    });
    window.addEventListener('resize', function() {
      if (window.innerWidth > 1020 && mobileDrawer.classList.contains('open')) setDrawer(false);
    });
  }

  // --- 2. Language Picker Dropdown ---
  var langPickers = document.querySelectorAll('.lang-picker');
  langPickers.forEach(function(picker) {
    var btn = picker.querySelector('.lang-btn');
    var menu = picker.querySelector('.lang-menu');
    if (btn && menu) {
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        var isOpen = menu.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
      menu.querySelectorAll('a').forEach(function(item) {
        item.addEventListener('click', function() {
          var chosenLang = item.getAttribute('data-lang');
          if (chosenLang) {
            localStorage.setItem('preferred_lang', chosenLang);
          }
        });
      });
    }
  });

  document.addEventListener('click', function() {
    document.querySelectorAll('.lang-menu.open').forEach(function(menu) {
      menu.classList.remove('open');
      var picker = menu.closest('.lang-picker');
      if (picker) {
        var btn = picker.querySelector('.lang-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' || e.key === 'Esc') {
      document.querySelectorAll('.lang-menu.open').forEach(function(menu) {
        menu.classList.remove('open');
        var picker = menu.closest('.lang-picker');
        if (picker) {
          var btn = picker.querySelector('.lang-btn');
          if (btn) {
            btn.setAttribute('aria-expanded', 'false');
            btn.focus();
          }
        }
      });
    }
  });

  // --- 3. Interactive Screenshot Showcase ---
  var scBtns = document.querySelectorAll('.sc-btn');
  var scImg = document.getElementById('showcase-image');
  var scTitle = document.getElementById('showcase-title');
  var scDesc = document.getElementById('showcase-desc');

  if (scBtns.length > 0 && scImg) {
    scBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        scBtns.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');

        var newSrc = btn.getAttribute('data-img');
        var newTitle = btn.getAttribute('data-title');
        var newDesc = btn.getAttribute('data-desc');

        scImg.classList.add('fade-out');
        setTimeout(function() {
          scImg.src = newSrc;
          if (scTitle && newTitle) scTitle.textContent = newTitle;
          if (scDesc && newDesc) scDesc.textContent = newDesc;
          scImg.classList.remove('fade-out');
        }, 200);
      });
    });
  }

  // --- 4. Lightbox Modal ---
  var lightbox = document.getElementById('lightbox-modal');
  var lightboxImg = document.getElementById('lightbox-img');
  if (lightbox && lightboxImg) {
    document.querySelectorAll('.zoomable-img, .showcase-view img').forEach(function(img) {
      img.addEventListener('click', function() {
        lightboxImg.src = img.currentSrc || img.src;
        lightbox.classList.add('open');
      });
    });

    lightbox.addEventListener('click', function(e) {
      if (e.target === lightbox || e.target.classList.contains('modal-close') || e.target.closest('.modal-close')) {
        lightbox.classList.remove('open');
      }
    });
  }

  // --- 5. Windows SmartScreen Modal ---
  var smartScreenModal = document.getElementById('smartscreen-modal');
  var openSmartScreenBtns = document.querySelectorAll('.open-smartscreen-modal');
  if (smartScreenModal) {
    openSmartScreenBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        smartScreenModal.classList.add('open');
      });
    });

    smartScreenModal.addEventListener('click', function(e) {
      if (e.target === smartScreenModal || e.target.classList.contains('modal-close') || e.target.closest('.modal-close')) {
        smartScreenModal.classList.remove('open');
      }
    });
  }

  // --- 6. Waitlist Modal (Non-Windows Visitors) ---
  var waitlistModal = document.getElementById('waitlist-modal');
  var openWaitlistBtns = document.querySelectorAll('.open-waitlist-modal');
  if (waitlistModal) {
    openWaitlistBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        waitlistModal.classList.add('open');
      });
    });

    waitlistModal.addEventListener('click', function(e) {
      if (e.target === waitlistModal || e.target.classList.contains('modal-close') || e.target.closest('.modal-close')) {
        waitlistModal.classList.remove('open');
      }
    });
  }

  // --- 7. Sticky Floating Download Bar ---
  var floatingBar = document.querySelector('.floating-bar');
  if (floatingBar) {
    var checkScroll = function() {
      if (window.scrollY > 600) {
        floatingBar.classList.add('visible');
      } else {
        floatingBar.classList.remove('visible');
      }
    };
    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
  }

  // --- 8. Code & Checksum Copy Buttons ---
  document.querySelectorAll('.copy-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var targetId = btn.getAttribute('data-target');
      var textToCopy = '';
      if (targetId) {
        var targetEl = document.getElementById(targetId);
        if (targetEl) textToCopy = targetEl.textContent.trim();
      } else if (btn.getAttribute('data-copy')) {
        textToCopy = btn.getAttribute('data-copy');
      }

      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(function() {
          var originalText = btn.innerHTML;
          btn.innerHTML = '✓ Kopiert';
          btn.classList.add('copied');
          setTimeout(function() {
            btn.innerHTML = originalText;
            btn.classList.remove('copied');
          }, 2200);
        });
      }
    });
  });

  // --- 9. Direkt-Download: OS erkennen, Download startet ohne Zwischenseite ---
  // Primaere Download-Buttons verlinkten bisher auf die /download/-Seite und von
  // dort weiter zu GitHub. Jetzt zeigen sie direkt auf die eigenen
  // /downloads/-Endpunkte (Pages Function, liefert die Datei als Attachment):
  // Windows -> Setup-Installer, Linux (x64) -> AppImage. Fuer macOS und Mobil
  // gibt es keinen Build, dort bleibt es bei der Download-Seite als Infoziel.
  var lbUa = navigator.userAgent || '';
  var lbIsMac = /Macintosh|Mac OS X/i.test(lbUa);
  var lbIsArm = /aarch64|arm64/i.test(lbUa);
  var lbOs = null;
  if (/Windows/i.test(lbUa)) {
    lbOs = 'windows';
  } else if (/Linux/i.test(lbUa) && !/Android/i.test(lbUa) && !lbIsArm) {
    lbOs = 'linux';
  }
  var lbDirect = {
    windows: '/downloads/setup.exe',
    linux: '/downloads/appimage'
  };
  var lbSwapOsLabel = function(anchor, osName) {
    var walker = document.createTreeWalker(anchor, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue.indexOf('Windows') !== -1) {
        node.nodeValue = node.nodeValue.replace(/Windows/g, osName);
      }
    }
  };

  if (lbOs && lbDirect[lbOs]) {
    // a) Alle primaeren Download-CTAs (Nav, Hero, Drawer, Sektionen, Footer-Buttons),
    //    die auf eine /download/-Seite (beliebige Sprache) zeigen, direkt auf die Datei.
    //    Sprachmenue-Links sind keine CTAs und bleiben unveraendert.
    document.querySelectorAll('a.btn').forEach(function(a) {
      if (a.closest('.lang-picker, .lang-menu')) return;
      var path = a.getAttribute('href') || '';
      try { path = new URL(path, window.location.origin).pathname; } catch (e) { return; }
      if (/^\/(?:[a-z]{2}\/)?download\/?$/.test(path)) {
        a.setAttribute('href', lbDirect[lbOs]);
        a.setAttribute('download', '');
        a.setAttribute('data-direct-os', lbOs);
        if (lbOs === 'linux') lbSwapOsLabel(a, 'Linux');
      }
    });

    // b) Download-Seite: Hero-Button ist der Windows-Setup-Button; fuer
    //    Linux-Nutzer direkt auf das AppImage umbiegen und beschriften.
    var lbHero = document.getElementById('hero-win-download');
    if (lbHero && lbOs === 'linux') {
      lbHero.setAttribute('href', lbDirect.linux);
      lbHero.setAttribute('download', '');
      lbHero.setAttribute('data-direct-os', 'linux');
      lbSwapOsLabel(lbHero, 'Linux');
      // Das Hero-Label nennt aus dem Windows-Original noch ".exe" und die
      // Windows-Dateigroesse; beides passt nicht zum AppImage-Ziel.
      var lbHeroWalker = document.createTreeWalker(lbHero, NodeFilter.SHOW_TEXT);
      var lbHeroNode;
      while ((lbHeroNode = lbHeroWalker.nextNode())) {
        lbHeroNode.nodeValue = lbHeroNode.nodeValue
          .replace(/\.exe/g, 'AppImage')
          .replace(/\s*\([\d.,]+\s*MB\)/g, '');
      }
    }
  }

  var osNotice = document.getElementById('hero-os-notice');
  if (osNotice && lbIsMac) {
    osNotice.innerHTML = 'Hinweis: Du besuchst uns von macOS. LastBrowser ist aktuell nativ optimiert für <strong>Windows 10 & 11 (64-Bit)</strong>, eine Linux-Vorschau gibt es als AppImage.';
  }

  // --- 10. Filterable Feature Matrix ---
  var filterBtns = document.querySelectorAll('.filter-btn');
  var featureRows = document.querySelectorAll('.matrix-row');
  if (filterBtns.length > 0 && featureRows.length > 0) {
    filterBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        filterBtns.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var category = btn.getAttribute('data-category');

        featureRows.forEach(function(row) {
          if (category === 'all' || row.getAttribute('data-category') === category) {
            row.style.display = '';
          } else {
            row.style.display = 'none';
          }
        });
      });
    });
  }
});
