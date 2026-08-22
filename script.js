// ZYQXA Protocol — runtime logic (Optimized & Clean)

function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.dataset.type = type;
  toast.style.display = 'block';

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.style.display = 'none';
  }, 2400);
}

function openWalletModal() {
  const modal = document.getElementById('walletModal');
  if (!modal) return;
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
}

function closeWalletModal() {
  const modal = document.getElementById('walletModal');
  if (!modal) return;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
}

function connectWalletFake(walletName) {
  const wallet = walletName || 'Wallet';
  showToast(`${wallet} connected successfully.`, 'success');
  closeWalletModal();

  const launchBtn = document.querySelector('.header-dashboard-btn');
  if (launchBtn) {
    launchBtn.textContent = 'Wallet Connected';
    launchBtn.setAttribute('aria-label', 'Wallet connected');
  }
}

// ==========================================
// KODE UTAMA YANG DIJALANKAN SETELAH HALAMAN SIAP
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. Video Background Handler
  const scbdVideo = document.getElementById('scbd-video-element');
  if (scbdVideo) {
    scbdVideo.play().catch(() => {
      document.body.addEventListener('click', () => {
        scbdVideo.play().catch(() => {});
      }, { once: true });
    });
  }

  // 2. Header Scroll Effect (.scrolled)
  const header = document.querySelector('header');
  const updateHeaderScroll = () => {
    if (!header) return;
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  updateHeaderScroll();
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });

  // 3. Dropdown Menu Handlers
  const dropdownWrappers = [...document.querySelectorAll('.products-dropdown-wrapper')];

  const closeAllDropdowns = () => {
    dropdownWrappers.forEach((wrapper) => wrapper.classList.remove('active'));
  };

  dropdownWrappers.forEach((wrapper) => {
    const button = wrapper.querySelector('.drop-btn');
    const panel = wrapper.querySelector('.dropdown-box');
    if (!button) return;

    let touchHandled = false;

    const toggleDropdown = (event) => {
      event.stopPropagation();
      const isOpen = wrapper.classList.contains('active');
      closeAllDropdowns();
      if (!isOpen) wrapper.classList.add('active');
      button.setAttribute('aria-expanded', String(!isOpen));
    };

    button.addEventListener('click', (event) => {
      if (touchHandled) return;
      toggleDropdown(event);
    });

    button.addEventListener('touchstart', (event) => {
      event.preventDefault();
      touchHandled = true;
      toggleDropdown(event);
      setTimeout(() => {
        touchHandled = false;
      }, 350);
    }, { passive: false });

    if (panel) {
      panel.addEventListener('click', (event) => event.stopPropagation());
      panel.addEventListener('touchstart', (event) => event.stopPropagation(), { passive: true });
    }
  });

  document.addEventListener('click', (event) => {
    const insideMenu = dropdownWrappers.some((wrapper) => wrapper.contains(event.target));
    if (!insideMenu) closeAllDropdowns();
  });

  document.addEventListener('touchstart', (event) => {
    const insideMenu = dropdownWrappers.some((wrapper) => wrapper.contains(event.target));
    if (!insideMenu) closeAllDropdowns();
  }, { passive: true });

  // 4. Asset Previews & Images
  const previewMap = {
    idry: 'IDRY.svg',
    zdrg: 'ZDRG.svg',
    'yield-portal': 'YportalZ.svg',
    'zyqxa-portal': 'SovereignPZ.svg',
    'vault-protocol': 'VaultPZ.svg',
    'settlement-layer': 'SettlementZ.svg',
    'cross-chain-bridge': 'BridgeZ.svg'
  };

  const syncImage = (element, src) => {
    if (!element || !src) return;
    element.style.opacity = '0';
    setTimeout(() => {
      element.setAttribute('src', src);
      element.style.opacity = '1';
    }, 120);
  };

  document.querySelectorAll('[data-preview]').forEach((row) => {
    row.addEventListener('mouseenter', () => {
      const target = document.getElementById('preview-logo-img');
      const source = previewMap[row.dataset.preview];
      if (source) syncImage(target, source);
    });
  });

  const imageGroups = [
    { selector: '.resources-dropdown-wrapper .dropdown-asset-row', previewId: 'resource-preview-img' },
    { selector: '.ecosystem-dropdown-wrapper .dropdown-asset-row', previewId: 'ecosystem-preview-img' },
    { selector: '.about-dropdown-wrapper .dropdown-asset-row', previewId: 'about-preview-img' }
  ];

  imageGroups.forEach(({ selector, previewId }) => {
    const rows = [...document.querySelectorAll(selector)];
    const previewImage = document.getElementById(previewId);
    if (!previewImage || rows.length === 0) return;

    rows.forEach((row) => {
      row.addEventListener('mouseenter', () => {
        const source = row.dataset.img;
        if (source) syncImage(previewImage, source);
        rows.forEach((item) => item.classList.remove('active'));
        row.classList.add('active');
      });
    });
  });

  const allDropdownRows = document.querySelectorAll('.dropdown-asset-row');
  allDropdownRows.forEach((row) => {
    row.addEventListener('mouseenter', () => {
      const activeWrapper = row.closest('.products-dropdown-wrapper');
      const targetLogo = activeWrapper ? activeWrapper.querySelector('.floating-logo') : null;

      if (targetLogo) {
        targetLogo.style.animation = 'none';
        targetLogo.offsetHeight;
        targetLogo.style.animation = 'spinOnce 2s ease-in-out forwards';
      }
    });
  });

  // 5. Mobile Drawer Menu
  const hamburger = document.getElementById('hamburger');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const drawerClose = mobileDrawer?.querySelector('.drawer-close');
  const drawerLinks = [...document.querySelectorAll('.drawer-link')];

  const setMobileMenuState = (isOpen) => {
    if (!mobileDrawer || !mobileOverlay || !hamburger) return;
    mobileDrawer.classList.toggle('open', isOpen);
    mobileOverlay.classList.toggle('show', isOpen);
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  };

  hamburger?.addEventListener('click', () => {
    const nextState = !mobileDrawer?.classList.contains('open');
    setMobileMenuState(nextState);
  });

  drawerClose?.addEventListener('click', () => setMobileMenuState(false));
  mobileOverlay?.addEventListener('click', () => setMobileMenuState(false));
  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenuState(false));
  });

  // 6. FAQ Accordions
  document.querySelectorAll('.new-faq-accordion').forEach((faq) => {
    const chevron = faq.querySelector('.faq-chevron');
    if (!chevron) return;

    const syncFaqState = () => {
      chevron.style.transform = faq.hasAttribute('open') ? 'rotate(180deg)' : 'rotate(0deg)';
    };

    faq.addEventListener('toggle', syncFaqState);
    syncFaqState();
  });

  // 7. Scroll Progress Bar
  const scrollBar = document.getElementById('scroll-progress');
  if (scrollBar) {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? (scrollTop / total) * 100 : 0;
      scrollBar.style.width = `${Math.min(progress, 100)}%`;
    };

    updateScrollProgress();
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
  }

  const cursorGlow = document.getElementById('cursor-glow');
  if (cursorGlow) cursorGlow.style.display = 'none';

  // 8. RWA Calculator
  const assetSelect = document.getElementById('calc-asset');
  const amountInput = document.getElementById('calc-amount');
  const tokensOutput = document.getElementById('calc-tokens');
  const yieldOutput = document.getElementById('calc-yield');

  const updateCalculator = () => {
    if (!assetSelect || !amountInput || !tokensOutput || !yieldOutput) return;

    const apy = Number(assetSelect.value || 0);
    const amount = Number(amountInput.value || 0);
    const safeAmount = Number.isFinite(amount) && amount > 0 ? amount : 0;
    const annualYield = (safeAmount * apy) / 100;

    tokensOutput.textContent = `${safeAmount.toLocaleString('en-US')} $ZYQ`;
    yieldOutput.textContent = `$${annualYield.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  };

  assetSelect?.addEventListener('change', updateCalculator);
  amountInput?.addEventListener('input', updateCalculator);
  updateCalculator();

  // 9. Live TX Feed
  const liveFeed = document.getElementById('live-tx-feed');
  if (liveFeed) {
    const feedItems = [
      { label: 'IDRY / USDC', value: '+$580K', tint: 'var(--cyan)' },
      { label: 'ZDRG / USDT', value: '+$410K', tint: 'var(--green)' },
      { label: 'Settlement', value: '+$1.2M', tint: 'var(--amber)' },
      { label: 'Treasury Vault', value: '+$2.7M', tint: 'var(--cyan)' }
    ];

    liveFeed.innerHTML = feedItems
      .map(({ label, value, tint }) => `
        <div class="feed-row">
          <span class="feed-meta">
            <span class="feed-dot" style="background:${tint}; box-shadow:0 0 10px ${tint};"></span>
            ${label}
          </span>
          <span class="feed-value">${value}</span>
        </div>
      `)
      .join('');
  }

  // 10. Protocol Tabs & Content Cards Switcher (IDRY & ZDRG)
  const tabs = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.protocol-content-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Hapus kelas 'active' dari semua tombol, lalu pasang ke yang diklik
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Ambil target kartu yang ingin ditampilkan
      const target = tab.getAttribute('data-target');

      // Sembunyikan semua kartu, lalu tampilkan kartu yang sesuai target
      panels.forEach(panel => {
        if (panel.id === target) {
          panel.style.display = 'block';
        } else {
          panel.style.display = 'none';
        }
      });
    });
  });

  // 11. Modals & Global Triggers
  const walletModal = document.getElementById('walletModal');
  walletModal?.addEventListener('click', (event) => {
    if (event.target === event.currentTarget) closeWalletModal();
  });

  document.querySelectorAll('.modal-close').forEach((button) => {
    button.addEventListener('click', closeWalletModal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeWalletModal();
      setMobileMenuState(false);
    }
  });

  window.openWalletModal = openWalletModal;
  window.closeWalletModal = closeWalletModal;
  window.connectWalletFake = connectWalletFake;
  window.showToast = showToast;
});