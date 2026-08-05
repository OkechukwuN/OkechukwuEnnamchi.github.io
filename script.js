document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     THEME TOGGLE SYSTEM
     ========================================================================== */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
  const currentTheme = localStorage.getItem('portfolio-theme') || 'dark';

  if (currentTheme === 'light') {
    document.body.setAttribute('data-theme', 'light');
    if (themeIcon) {
      themeIcon.className = 'fas fa-sun';
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isDark = document.body.getAttribute('data-theme') !== 'light';
      if (isDark) {
        document.body.setAttribute('data-theme', 'light');
        localStorage.setItem('portfolio-theme', 'light');
        if (themeIcon) themeIcon.className = 'fas fa-sun';
      } else {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('portfolio-theme', 'dark');
        if (themeIcon) themeIcon.className = 'fas fa-moon';
      }
    });
  }

  /* ==========================================================================
     NAVBAR & SCROLL HANDLING
     ========================================================================== */
  const navbar = document.querySelector('.navbar');
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Scrolled class for header backdrop
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }

    // Active nav link highlight
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile drawer toggle
  const navToggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggleBtn && navMenu) {
    navToggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = navToggleBtn.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'fas fa-times';
      } else {
        icon.className = 'fas fa-bars';
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = navToggleBtn.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      });
    });
  }

  /* ==========================================================================
     FILTERABLE TABS (SKILLS & PROJECTS)
     ========================================================================== */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const filterableItems = document.querySelectorAll('[data-category]');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      filterableItems.forEach(item => {
        const categories = item.getAttribute('data-category').split(' ');
        if (filterValue === 'all' || categories.includes(filterValue)) {
          item.style.display = '';
          item.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* ==========================================================================
     STATS COUNTER ANIMATION
     ========================================================================== */
  const statNumbers = document.querySelectorAll('.stat-number');
  let animatedStats = false;

  function runStatsAnimation() {
    const statsSection = document.querySelector('.stats-bar');
    if (!statsSection) return;

    const sectionPos = statsSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3;

    if (sectionPos < screenPos && !animatedStats) {
      animatedStats = true;
      statNumbers.forEach(stat => {
        const target = +stat.getAttribute('data-target');
        const prefix = stat.getAttribute('data-prefix') || '';
        const suffix = stat.getAttribute('data-suffix') || '';
        let count = 0;
        const speed = target / 50;

        const updateCount = () => {
          count += speed;
          if (count < target) {
            stat.innerText = prefix + Math.ceil(count).toLocaleString() + suffix;
            setTimeout(updateCount, 25);
          } else {
            stat.innerText = prefix + target.toLocaleString() + suffix;
          }
        };
        updateCount();
      });
    }
  }

  window.addEventListener('scroll', runStatsAnimation);

  /* ==========================================================================
     MODAL DIALOG FOR PROJECT DETAILS
     ========================================================================== */
  const modalOverlay = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close');
  const viewDetailBtns = document.querySelectorAll('.view-detail-btn');

  const projectDetails = {
    'project-1': {
      title: 'Financial Statement Modeling & GAAP/IFRS Analysis',
      content: `
        <p><strong>Institution:</strong> Dhillon School of Business, University of Lethbridge</p>
        <br>
        <p>Advanced financial reporting project applying Canadian GAAP and IFRS criteria to real-world corporate data models in Microsoft Excel.</p>
        <br>
        <ul style="padding-left: 1.2rem; color: var(--text-secondary);">
          <li>Modeled complex balance sheets, income statements, and cash flow forecasts under time pressure.</li>
          <li>Utilized CPA Canada Handbook (Knotia) to document authoritative accounting judgments for revenue recognition, impairment, and leases.</li>
          <li>Prepared executive-ready variance reports and financial ratio dashboards.</li>
        </ul>
      `
    },
    'project-2': {
      title: 'Tableau Prep & Desktop Analytics Showcase',
      content: `
        <p><strong>Key Tools:</strong> Tableau Prep, Tableau Desktop, Excel, SQL</p>
        <br>
        <p>Comprehensive data transformation and analytics project modeling business transactions, inventory audit trends, and operational costs.</p>
        <br>
        <ul style="padding-left: 1.2rem; color: var(--text-secondary);">
          <li>Architected ETL/ELT pipelines to clean and transform multi-source financial dataset.</li>
          <li>Created dynamic executive dashboards highlighting cost-saving opportunities and inventory discrepancy alerts.</li>
          <li>Demonstrated data storytelling to communicate technical financial metrics to non-technical stakeholders.</li>
        </ul>
      `
    },
    'project-3': {
      title: 'Accounting Information Systems (AIS) & BPMN Design',
      content: `
        <p><strong>Methodologies:</strong> Business Process Model and Notation (BPMN), UML, Microsoft Access, SQL</p>
        <br>
        <p>Designed and documented scalable internal accounting control frameworks and transactional databases.</p>
        <br>
        <ul style="padding-left: 1.2rem; color: var(--text-secondary);">
          <li>Mapped end-to-end procure-to-pay and order-to-cash process workflows.</li>
          <li>Structured relational database schemas in Microsoft Access with SQL queries for automated audit logging.</li>
          <li>Enforced segregation of duties and automated control points within accounting workflows.</li>
        </ul>
      `
    }
  };

  viewDetailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      const details = projectDetails[projectId];
      if (details) {
        modalTitle.innerText = details.title;
        modalBody.innerHTML = details.content;
        modalOverlay.classList.add('active');
      }
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });
  }

  /* ==========================================================================
     CONTACT FORM HANDLING
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !message) {
        formStatus.innerHTML = `<span style="color: #ef4444;"><i class="fas fa-exclamation-circle"></i> Please fill in all fields.</span>`;
        return;
      }

      formStatus.innerHTML = `<span style="color: var(--accent-emerald);"><i class="fas fa-paper-plane"></i> Thank you ${name}! Your message has been sent successfully. Emmanuel will get back to you shortly.</span>`;
      contactForm.reset();
    });
  }
});
