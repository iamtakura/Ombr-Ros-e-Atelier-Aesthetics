/* ==========================================================================
   Ombré Rosée Atelier Aesthetics - Interactive Controller & Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize core features
  initStickyHeader();
  initMobileMenu();
  initRosePetals(30); // Generate 30 floating rose petals
  initTabNavigation();
  initAccordion();
  initScrollObserver();
  initSmoothScrollLinks();
});

/* ==========================================================================
   Sticky Header Controller
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector('.main-header');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  // Throttle scroll events for performance
  let scrollTimeout;
  window.addEventListener('scroll', () => {
    if (!scrollTimeout) {
      scrollTimeout = setTimeout(() => {
        handleScroll();
        scrollTimeout = null;
      }, 50);
    }
  });
  
  // Initial call in case user loads page scrolled down
  handleScroll();
}

/* ==========================================================================
   Mobile Menu Drawer Toggle
   ========================================================================== */
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-link, .nav-cta');
  
  if (!menuToggle || !navLinks) return;
  
  const toggleMenu = () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    // Lock scrolling on body when mobile nav is open
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  };
  
  menuToggle.addEventListener('click', toggleMenu);
  
  // Close menu when clicking on any navigation link
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
}

/* ==========================================================================
   Floating Rose Petals Generator (CSS Animation Driven)
   ========================================================================== */
function initRosePetals(count) {
  const container = document.querySelector('.petal-container');
  if (!container) return;
  
  // Clear any existing petals to prevent duplication on multiple runs
  container.innerHTML = '';
  
  for (let i = 0; i < count; i++) {
    const petal = document.createElement('div');
    petal.classList.add('petal');
    
    // Randomize dimensions (between 12px and 28px) for depth of field
    const size = Math.random() * 16 + 12;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    
    // Randomize horizontal start positions across viewport width (0% to 100%)
    petal.style.left = `${Math.random() * 100}%`;
    
    // Randomize entry delays to space out floating loops (0s to 12s)
    petal.style.animationDelay = `${Math.random() * 12}s`;
    
    // Randomize floating animation speeds (between 8s and 18s)
    petal.style.animationDuration = `${Math.random() * 10 + 8}s`;
    
    // Randomize starting opacity
    petal.style.opacity = Math.random() * 0.4 + 0.5;
    
    // Set a random translation offset path using custom transform properties
    const horizontalWindSpeed = Math.random() * 150 - 75; // -75px to +75px drift
    petal.style.transform = `translateX(${horizontalWindSpeed}px)`;
    
    container.appendChild(petal);
  }
}

/* ==========================================================================
   Tab Navigation Controller (Services Section)
   ========================================================================== */
function initTabNavigation() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  
  if (!tabButtons.length || !tabPanels.length) return;
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetCategory = button.getAttribute('data-tab');
      
      // Remove active states from all buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      // Add active state to clicked button
      button.classList.add('active');
      
      // Transition out panels and fade-in matching active panel
      tabPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.id === `${targetCategory}-panel`) {
          panel.classList.add('active');
        }
      });
    });
  });
}

/* ==========================================================================
   Accordion Component (Policies Section with smooth scrollHeight slide)
   ========================================================================== */
function initAccordion() {
  const accordionItems = document.querySelectorAll('.accordion-item');
  
  if (!accordionItems.length) return;
  
  accordionItems.forEach(item => {
    const trigger = item.querySelector('.accordion-trigger');
    const panel = item.querySelector('.accordion-panel');
    
    if (!trigger || !panel) return;
    
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      
      const isActive = item.classList.contains('active');
      
      // Close all other open accordion panels (premium singular-reveal behavior)
      accordionItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          const otherPanel = otherItem.querySelector('.accordion-panel');
          if (otherPanel) {
            otherPanel.style.maxHeight = '0';
          }
        }
      });
      
      // Toggle current panel active state
      if (isActive) {
        item.classList.remove('active');
        panel.style.maxHeight = '0';
      } else {
        item.classList.add('active');
        // Set height to full scroll height to trigger smooth CSS animation
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });
}

/* ==========================================================================
   Scroll-Triggered Reveals (IntersectionObserver System)
   ========================================================================== */
function initScrollObserver() {
  // Select standard reveals and stagger lists
  const revealElements = document.querySelectorAll('.reveal, .stagger-reveal');
  
  if (!revealElements.length) return;
  
  const observerOptions = {
    root: null, // Viewport
    threshold: 0.1, // Trigger when 10% visible
    rootMargin: '0px 0px -50px 0px' // Margins around viewport to start triggers slightly early
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once active, we don't need to observe it anymore (keep animations loaded)
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  revealElements.forEach(element => {
    observer.observe(element);
  });
}

/* ==========================================================================
   Smooth Scrolling Navigation Link Helper
   ========================================================================== */
function initSmoothScrollLinks() {
  const scrollElements = document.querySelectorAll('a[href^="#"]');
  
  scrollElements.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        e.preventDefault();
        
        // Calculate offset height of header
        const headerHeight = document.querySelector('.main-header').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
