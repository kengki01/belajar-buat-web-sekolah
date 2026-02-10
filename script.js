// Tahun otomatis di footer
document.addEventListener('DOMContentLoaded', () => {
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Dark Mode Toggle
  const darkToggles = document.querySelectorAll('.dark-toggle');

  // Load saved theme
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark');
  }

  darkToggles.forEach(darkToggle => {
    darkToggle.addEventListener('click', () => {
      const isDark = document.documentElement.classList.contains('dark');
      if (isDark) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      }
    });
  });

  // Toggle nav mobile
  const navToggle = document.querySelector('.nav-toggle');
  const siteNavMobile = document.querySelector('.site-nav-mobile');
  if (navToggle && siteNavMobile) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      siteNavMobile.classList.toggle('hidden');
    });
  }

  // Tabs Akademik
  document.querySelectorAll('[data-tabs]').forEach(tabs => {
    const tabButtons = tabs.querySelectorAll('.tab');
    const panels = tabs.querySelectorAll('.tab-panel');
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        tabButtons.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
        panels.forEach(p => { p.classList.remove('active'); p.hidden = true; });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        const panel = tabs.querySelector('#' + target);
        if (panel) { panel.classList.add('active'); panel.hidden = false; }
      });
    });
  });

  // Accordion Kesiswaan
  document.querySelectorAll('[data-accordion] .accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      if (!item) return;
      const panel = item.querySelector('.accordion-panel');
      const isActive = !panel.classList.contains('hidden');
      
      // Close all panels
      item.parentElement?.querySelectorAll('.accordion-panel').forEach(p => p.classList.add('hidden'));
      
      // Toggle current panel
      if (isActive) {
        panel.classList.add('hidden');
      } else {
        panel.classList.remove('hidden');
      }
    });
  });

  // Gallery Lightbox
  const lightbox = document.querySelector('[data-lightbox]');
  if (lightbox) {
    const lbImg = lightbox.querySelector('img');
    const lbClose = lightbox.querySelector('button');
    document.querySelectorAll('[data-gallery] img').forEach(img => {
      img.addEventListener('click', () => {
        if (!lbImg) return;
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lightbox.classList.remove('hidden');
      });
    });
    const closeLightbox = () => { lightbox.classList.add('hidden'); };
    lbClose?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) closeLightbox(); });
  }

  // Hapus penutupan paksa saat scroll agar transisi terasa halus

  // Smooth scroll untuk tautan anchor internal
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#' || href.length === 1) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // tutup nav bila mobile
        if (siteNavMobile && !siteNavMobile.classList.contains('hidden')) {
          siteNavMobile.classList.add('hidden');
          navToggle?.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // Modal utilitas
  const toast = document.getElementById('toast');
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    setTimeout(() => { toast.classList.add('hidden'); }, 2500);
  }
  function openModal(id) {
    const modal = document.getElementById('modal-' + id);
    if (modal) modal.classList.remove('hidden');
  }
  function closeModal(modal) {
    if (modal) modal.classList.add('hidden');
  }
  document.querySelectorAll('[data-open-modal]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const id = el.getAttribute('data-open-modal');
      openModal(id);
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach(el => {
    el.addEventListener('click', () => closeModal(el.closest('[id^="modal-"]')));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelectorAll('[id^="modal-"]:not(.hidden)').forEach(m => closeModal(m));
  });

  // Validasi sederhana semua form layanan
  function handleFormSubmit(formId, successMsg) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!(form instanceof HTMLFormElement)) return;
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      // simulasi submit sukses
      showToast(successMsg);
      const modal = form.closest('[id^="modal-"]');
      closeModal(modal);
      form.reset();
    });
  }
  handleFormSubmit('form-ppdb', 'Pendaftaran PPDB berhasil dikirim.');
  handleFormSubmit('form-elearning', 'Login E‑Learning berhasil.');
  handleFormSubmit('form-nilai', 'Data nilai berhasil ditampilkan.');
  handleFormSubmit('form-presensi', 'Presensi berhasil dikirim.');

  // Photo Data - Static photos for website display
  // const photoData = {};

  // Load photos from JSON file or use default data
  function loadPhotoData() {
    // Try to load from photo-data.json file
    fetch('photo-data.json')
      .then(response => {
        if (response.ok) {
          return response.json();
        }
        throw new Error('File not found');
      })
      .then(data => {
        // Update website photos with loaded data
        updateWebsitePhotosWithData(data);
      })
      .catch(error => {
        console.log('Using default photo data:', error.message);
        // Use default data if file doesn't exist
        updateWebsitePhotosWithData(photoData);
      });
  }

  // Update website photos with specific data
  function updateWebsitePhotosWithData(data) {
    // Update main gallery photos (in galeri section)
    const mainGalleryContainer = document.querySelector('#galeri [data-gallery]');
    if (mainGalleryContainer && data.gallery) {
      mainGalleryContainer.innerHTML = '';
      data.gallery.forEach(photo => {
        const img = document.createElement('img');
        img.src = photo.src;
        img.alt = photo.alt;
        img.className = 'w-full h-32 object-cover rounded-lg cursor-pointer hover:scale-105 hover:shadow-lg transition-all duration-200';
        mainGalleryContainer.appendChild(img);
      });
    }

    // Update kesiswaan gallery photos (in kesiswaan section)
    const kesiswaanGalleryContainer = document.querySelector('#kesiswaan [data-gallery]');
    if (kesiswaanGalleryContainer && data.achievements) {
      kesiswaanGalleryContainer.innerHTML = '';
      data.achievements.forEach(photo => {
        const img = document.createElement('img');
        img.src = photo.src;
        img.alt = photo.alt;
        img.className = 'w-full h-32 object-cover rounded-lg cursor-pointer hover:scale-105 transition-transform duration-200';
        kesiswaanGalleryContainer.appendChild(img);
      });
    }
    
    // Update facilities photos
    data.facilities?.forEach((photo, index) => {
      const facilityImgs = document.querySelectorAll('#fasilitas img');
      if (facilityImgs[index]) {
        facilityImgs[index].src = photo.src;
        facilityImgs[index].alt = photo.alt;
      }
    });
    
    // Update achievements photos
    data.achievements?.forEach((photo, index) => {
      const achievementImgs = document.querySelectorAll('#kesiswaan img');
      if (achievementImgs[index]) {
        achievementImgs[index].src = photo.src;
        achievementImgs[index].alt = photo.alt;
      }
    });
    
    // Update main photos
    data.main?.forEach((photo, index) => {
      if (index === 0) {
        // Logo
        const logo = document.querySelector('header img[alt="Logo Sekolah"]');
        if (logo) {
          logo.src = photo.src;
          logo.alt = photo.alt;
        }
      } else if (index === 1) {
        // Main school photo
        const mainPhoto = document.querySelector('img[alt="Foto sekolah"]');
        if (mainPhoto) {
          mainPhoto.src = photo.src;
          mainPhoto.alt = photo.alt;
        }
      }
    });
  }

  // Initialize when page loads
  loadPhotoData();

  // Scroll transition effects
  function handleScrollTransitions() {
    const sections = document.querySelectorAll('section');
    const windowHeight = window.innerHeight;

    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
      const sectionBottom = section.getBoundingClientRect().bottom;

      // Trigger when section is in viewport
      if (sectionTop < windowHeight * 0.8 && sectionBottom > 0) {
        section.classList.add('active');
      }
    });
  }

  // Add scroll event listener
  window.addEventListener('scroll', handleScrollTransitions);

  // Trigger on page load
  handleScrollTransitions();
});


