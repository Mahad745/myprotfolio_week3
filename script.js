/**
 * Portfolio Interactivity Rules & Logic
 * Handles theme toggling, responsive navigation, projects filtering,
 * scroll-triggered skill animations, and contact form validation.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive modules
  initThemeToggle();
  initMobileNavigation();
  initProjectsFilter();
  initSkillsScrollAnimation();
  initContactFormValidation();
});

/**
 * 1. Theme Toggle Functionality
 * Switches theme visual state between light and dark modes.
 */
const initThemeToggle = () => {
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('theme', nextTheme);
    });
  }
};

/**
 * 2. Mobile Navigation Toggle (Hamburger Menu)
 * Manages accessibility and slide visibility of the main navigation dropdown.
 */
const initMobileNavigation = () => {
  const navToggleBtn = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');

  if (navToggleBtn && primaryNav) {
    const toggleNav = () => {
      const isOpen = navToggleBtn.getAttribute('aria-expanded') === 'true';
      navToggleBtn.setAttribute('aria-expanded', !isOpen);
      navToggleBtn.classList.toggle('is-active');
      primaryNav.classList.toggle('is-active');
    };

    navToggleBtn.addEventListener('click', toggleNav);

    // Auto-close menu when link is clicked for seamless scrolling
    const navLinks = primaryNav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (primaryNav.classList.contains('is-active')) {
          navToggleBtn.setAttribute('aria-expanded', 'false');
          navToggleBtn.classList.remove('is-active');
          primaryNav.classList.remove('is-active');
        }
      });
    });
  }
};

/**
 * 3. Projects Category Filtering
 * Displays only cards matching selected button filter.
 */
const initProjectsFilter = () => {
  const filterBtns = document.querySelectorAll('.js-filter-btn');
  const projectCards = document.querySelectorAll('.js-project-card');

  if (filterBtns.length > 0 && projectCards.length > 0) {
    const filterProjects = (category) => {
      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    };

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle visual active class state
        filterBtns.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        // Apply visual category filter
        const selectedFilter = btn.getAttribute('data-filter');
        filterProjects(selectedFilter);
      });
    });
  }
};

/**
 * 4. Skills Meter Scroll Animation
 * Animates skill percentage meters from 0% using IntersectionObserver API.
 */
const initSkillsScrollAnimation = () => {
  const skillsWrapper = document.querySelector('.js-skills-wrapper');

  if (skillsWrapper) {
    const observerOptions = {
      root: null, // Browser viewport
      threshold: 0.15 // Trigger when 15% of section is visible
    };

    const observerCallback = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillsWrapper.classList.add('is-visible');
          observer.unobserve(entry.target); // Unobserve to trigger animation only once
        }
      });
    };

    const skillsObserver = new IntersectionObserver(observerCallback, observerOptions);
    skillsObserver.observe(skillsWrapper);
  }
};

/**
 * 5. Contact Form Client-side Validation
 * Prevents submission of invalid entries and renders visual feedback messages.
 */
const initContactFormValidation = () => {
  const contactForm = document.querySelector('.js-contact-form');
  const nameInput = document.querySelector('.js-input-name');
  const emailInput = document.querySelector('.js-input-email');
  const messageInput = document.querySelector('.js-input-message');

  // Input validator helper to insert/clear error messages securely
  const validateField = (field, validationFn, errorMessage) => {
    const fieldParent = field.parentElement;
    
    // Clean up existing error messages
    const existingError = fieldParent.querySelector('.error-msg');
    if (existingError) {
      existingError.remove();
    }
    field.classList.remove('is-invalid');

    // Run validator rule
    const value = field.value.trim();
    if (!validationFn(value)) {
      field.classList.add('is-invalid');
      
      const errorSpan = document.createElement('span');
      errorSpan.className = 'error-msg';
      errorSpan.textContent = errorMessage; // Secure content assignment (no innerHTML)
      fieldParent.appendChild(errorSpan);
      return false;
    }
    return true;
  };

  if (contactForm && nameInput && emailInput && messageInput) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault(); // Stop standard page reload

      // Form validation rules
      const isNameValid = validateField(nameInput, (val) => val.length > 0, 'Name cannot be left empty.');
      const isEmailValid = validateField(
        emailInput,
        (val) => {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailRegex.test(val);
        },
        'Please provide a valid email address.'
      );
      const isMessageValid = validateField(messageInput, (val) => val.length > 0, 'Message cannot be left empty.');

      // If all elements are valid, display success banner and reset values
      if (isNameValid && isEmailValid && isMessageValid) {
        // Clear any old success banners
        const oldBanner = contactForm.querySelector('.form-success-banner');
        if (oldBanner) {
          oldBanner.remove();
        }

        // Render success notification securely
        const successBanner = document.createElement('div');
        successBanner.className = 'form-success-banner';
        successBanner.textContent = 'Message sent successfully!';
        contactForm.insertBefore(successBanner, contactForm.firstChild);

        // Reset the input values
        contactForm.reset();

        // Dismiss the banner after 5 seconds
        setTimeout(() => {
          successBanner.remove();
        }, 5000);
      }
    });
  }
};
