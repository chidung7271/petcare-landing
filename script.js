// PetCare UX/UI Landing Page — Interactive Scripts

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Toggle (Light / Dark)
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('petcare_landing_theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  themeToggle?.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';
    if (nextTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('petcare_landing_theme', nextTheme);
  });

  // 2. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileMenuBtn?.addEventListener('click', () => {
    if (!mobileDrawer) return;
    mobileDrawer.hidden = !mobileDrawer.hidden;
  });

  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.hidden = true;
    });
  });

  // 3. Interactive Hero Phone Screen Switcher
  const SCREEN_DATA = {
    profile: {
      src: './assets/screen-pet-profile.png',
      alt: 'Giao diện Hồ Sơ Thú Cưng trên PetCare',
      topTitle: 'Safety-First UX',
      topDesc: 'Gọi SOS luôn ghim trên Header',
      bottomTitle: 'Thumb-Zone Navigation',
      bottomDesc: 'Thao tác 1 tay mượt mà trên mobile'
    },
    emergency: {
      src: './assets/screen-emergency.png',
      alt: 'Giao diện Trung tâm Cấp cứu SOS trên PetCare',
      topTitle: 'High-Contrast SOS',
      topDesc: 'Màu đỏ cảnh báo phản xạ nhanh',
      bottomTitle: 'Checklist từng bước',
      bottomDesc: 'Giảm tải tâm lý khi khẩn cấp'
    },
    ai: {
      src: './assets/screen-ai.png',
      alt: 'Giao diện Trợ lý AI Thú Y trên PetCare',
      topTitle: 'Prompt Chips UX',
      topDesc: 'Chọn nhanh triệu chứng không cần gõ',
      bottomTitle: 'Tư vấn tiếng Việt 24/7',
      bottomDesc: 'Hiển thị rõ lưu ý tham khảo y tế'
    },
    locations: {
      src: './assets/screen-locations.png',
      alt: 'Giao diện Tìm Cơ Sở Thú Y GPS trên PetCare',
      topTitle: 'Action-First Cards',
      topDesc: '2 nút lớn: Gọi ngay & Chỉ đường',
      bottomTitle: 'Badge Mở cửa 24/7',
      bottomDesc: 'Quét mắt nhận diện trạng thái ngay'
    },
    lostpet: {
      src: './assets/screen-lostpet.png',
      alt: 'Giao diện Tìm Thú Cưng Thất Lạc trên PetCare',
      topTitle: 'Poster QR Tự Động',
      topDesc: 'Đóng gói đủ thông tin trong 1 ảnh',
      bottomTitle: 'Thẻ tin trực quan',
      bottomDesc: 'Nổi bật ảnh, vị trí & số liên hệ'
    }
  };

  const screenTabs = document.querySelectorAll('.screen-tab');
  const heroPhoneScreen = document.getElementById('heroPhoneScreen');
  const floatingTopTitle = document.getElementById('floatingTopTitle');
  const floatingTopDesc = document.getElementById('floatingTopDesc');
  const floatingBottomTitle = document.getElementById('floatingBottomTitle');
  const floatingBottomDesc = document.getElementById('floatingBottomDesc');

  screenTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-screen');
      const data = key ? SCREEN_DATA[key] : null;
      if (!data || !heroPhoneScreen) return;

      screenTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      heroPhoneScreen.style.opacity = '0.35';
      setTimeout(() => {
        heroPhoneScreen.setAttribute('src', data.src);
        heroPhoneScreen.setAttribute('alt', data.alt);
        heroPhoneScreen.style.opacity = '1';
      }, 130);

      if (floatingTopTitle) floatingTopTitle.textContent = data.topTitle;
      if (floatingTopDesc) floatingTopDesc.textContent = data.topDesc;
      if (floatingBottomTitle) floatingBottomTitle.textContent = data.bottomTitle;
      if (floatingBottomDesc) floatingBottomDesc.textContent = data.bottomDesc;
    });
  });

  // 4. Showcase Gallery Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const screenCards = document.querySelectorAll('.screen-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      screenCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  // 5. Lightbox Modal for App Screenshots
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  screenCards.forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      const title = card.querySelector('h4')?.textContent || '';
      const desc = card.querySelector('p')?.textContent || '';
      if (!img || !lightboxModal || !lightboxImg || !lightboxCaption) return;

      lightboxImg.setAttribute('src', img.getAttribute('src') || '');
      lightboxImg.setAttribute('alt', img.getAttribute('alt') || '');
      lightboxCaption.textContent = `${title} — ${desc}`;
      lightboxModal.hidden = false;
    });
  });

  const closeLightbox = () => {
    if (lightboxModal) lightboxModal.hidden = true;
  };

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // 6. Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
    // Fallback ensures full-page importers (e.g. html.to.design) see all sections at opacity: 1
    setTimeout(() => {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }, 800);
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 7. Copy Color Hex Swatches in Design System
  const copyToast = document.getElementById('copyToast');
  let toastTimer = null;
  document.querySelectorAll('.swatch-item').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const hex = btn.getAttribute('data-hex');
      if (!hex) return;
      try {
        await navigator.clipboard.writeText(hex);
      } catch {
        // ignore clipboard fallback
      }
      if (copyToast) {
        copyToast.textContent = `Đã sao chép mã màu ${hex}`;
        copyToast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          copyToast.hidden = true;
        }, 2000);
      }
    });
  });
});
