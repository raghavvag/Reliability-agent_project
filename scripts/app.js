// Main Application Logic for ReliabilityAgent
class ReliabilityAgentApp {
  constructor() {
    this.router = window.Router;
    this.componentSystem = window.ComponentSystem;
    this.sections = document.querySelectorAll('[data-section]');
    this.init();
  }

  init() {
    this.setupComponents();
    this.setupRouting();
    this.setupEventListeners();
    this.initializeIcons();
  }

  setupComponents() {
    // Register components
    this.componentSystem.register('Header', window.Components.Header);
    this.componentSystem.register('Card', window.Components.Card);
    this.componentSystem.register('Button', window.Components.Button);

    // Create and mount header
    const header = this.componentSystem.create('Header', {
      title: 'ReliabilityAgent',
      navItems: [
        { label: 'Home', route: 'home' },
        { label: 'Preview', route: 'preview' },
        { label: 'Docs', route: 'docs' },
        { label: 'Contribute', route: 'contribute' },
        { label: 'Dashboard', route: 'dashboard' }
      ],
      ctaText: 'Try it',
      onNavClick: (route) => this.navigate(route),
      onCtaClick: () => this.navigate('try')
    });
    header.mount('#header-mount');

    // Create hero buttons
    this.createHeroButtons();
    
    // Create problem cards
    this.createProblemCards();
    
    // Create capability cards
    this.createCapabilityCards();
  }

  createHeroButtons() {
    const heroButtonsContainer = document.getElementById('hero-buttons');
    if (heroButtonsContainer) {
      const tryButton = this.componentSystem.create('Button', {
        text: 'Try it out',
        icon: 'rocket',
        variant: 'primary',
        onClick: () => this.navigate('try')
      });

      const learnButton = this.componentSystem.create('Button', {
        text: 'Learn More',
        icon: 'book-open',
        variant: 'secondary',
        onClick: () => this.navigate('docs')
      });

      tryButton.mount(heroButtonsContainer);
      learnButton.mount(heroButtonsContainer);
    }
  }

  createProblemCards() {
    const problemCardsContainer = document.getElementById('problem-cards');
    if (problemCardsContainer) {
      const problems = [
        {
          title: 'Down Time',
          content: 'Predict, detect, and remediate outages faster with incident intelligence.',
          icon: 'activity'
        },
        {
          title: 'Alert Fatigue',
          content: 'Smart classification and suppression reduce noisy alerts.',
          icon: 'bell-ring'
        },
        {
          title: 'Knowledge Loss',
          content: 'Capture runbooks and context so fixes aren\'t rediscovered.',
          icon: 'brain'
        }
      ];

      problems.forEach(problem => {
        const card = this.componentSystem.create('Card', {
          ...problem,
          variant: 'emerald',
          onClick: () => this.navigate('preview')
        });
        card.mount(problemCardsContainer);
      });
    }
  }

  createCapabilityCards() {
    const capabilityCardsContainer = document.getElementById('capability-cards');
    if (capabilityCardsContainer) {
      const capabilities = [
        { icon: 'scan', text: 'Smart Classification & Anomaly Detection' },
        { icon: 'file-text', text: 'AI Powered Summaries & Root Cause Analysis' },
        { icon: 'archive', text: 'Memory of Past Incidents (Vector DB)' },
        { icon: 'user-check', text: 'Human-in-the-loop (Approval State)' },
        { icon: 'send', text: 'Automated Routing to Subscriber Teams' },
        { icon: 'more-horizontal', text: 'And Much More…' }
      ];

      capabilities.forEach(capability => {
        const capabilityCard = document.createElement('div');
        capabilityCard.className = 'rounded-lg border-2 border-black/40 bg-white p-4 flex items-center justify-between hover:shadow transition cursor-pointer';
        capabilityCard.innerHTML = `
          <div class="flex items-center gap-3">
            <span class="size-9 rounded-md border border-black/20 bg-emerald-100 flex items-center justify-center">
              <i data-lucide="${capability.icon}" class="size-5"></i>
            </span>
            <p class="text-sm font-medium">${capability.text}</p>
          </div>
        `;
        capabilityCard.addEventListener('click', () => this.navigate('preview'));
        capabilityCardsContainer.appendChild(capabilityCard);
      });
    }
  }

  setupRouting() {
    // Register routes
    this.router.register('home', () => this.showSection('home'));
    this.router.register('preview', () => this.showSection('preview'));
    this.router.register('docs', () => this.showSection('docs'));
    this.router.register('contribute', () => this.showSection('contribute'));
    this.router.register('try', () => this.showSection('try'));
    this.router.register('dashboard', () => this.handleDashboardRoute());
  }

  setupEventListeners() {
    // Dashboard load button
    const loadDashboardBtn = document.getElementById('loadDashboard');
    if (loadDashboardBtn) {
      loadDashboardBtn.addEventListener('click', () => {
        this.openDashboard();
      });
    }

    // Mobile navigation links
    const mobileNavLinks = document.querySelectorAll('#mobileNav [data-route]');
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const route = link.getAttribute('data-route');
        this.navigate(route);
        this.closeMobileNav();
      });
    });

    // Footer links
    const footerLinks = document.querySelectorAll('footer [data-route]');
    footerLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const route = link.getAttribute('data-route');
        this.navigate(route);
      });
    });
  }

  navigate(route) {
    this.router.navigate(route);
  }

  showSection(sectionId) {
    this.sections.forEach(section => {
      const isTarget = section.getAttribute('data-section') === sectionId;
      section.style.display = isTarget ? 'block' : 'none';
      
      if (isTarget) {
        section.classList.add('animate-fade-in');
      }
    });

    // Update active navigation states
    this.updateNavActiveStates(sectionId);
  }

  updateNavActiveStates(activeRoute) {
    const navLinks = document.querySelectorAll('[data-route]');
    navLinks.forEach(link => {
      const route = link.getAttribute('data-route');
      const isActive = route === activeRoute;
      
      // Update classes for navigation styling
      if (link.closest('nav')) {
        link.classList.toggle('bg-emerald-100', isActive);
        link.classList.toggle('text-zinc-900', isActive);
      }
    });
  }

  handleDashboardRoute() {
    // Show dashboard section initially
    this.showSection('dashboard');
    
    // Auto-redirect to dashboard.html after a brief moment
    setTimeout(() => {
      this.openDashboard();
    }, 1000);
  }

  openDashboard() {
    // Open dashboard in new tab/window or navigate to it
    window.open('./dashboard.html', '_blank');
    
    // Alternative: navigate in same window
    // window.location.href = './dashboard.html';
  }

  closeMobileNav() {
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav) {
      mobileNav.classList.add('hidden');
    }
  }

  initializeIcons() {
    // Initialize Lucide icons
    if (window.lucide && lucide.createIcons) {
      lucide.createIcons();
      
      // Re-initialize icons periodically for dynamic content
      setInterval(() => {
        lucide.createIcons();
      }, 1000);
    }
  }
}

// Enhanced mobile navigation toggle
function setupMobileNavigation() {
  const mobileMenuBtn = document.getElementById('mobileMenu');
  const mobileNav = document.getElementById('mobileNav');
  
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('hidden');
    });
    
    // Close mobile nav when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileMenuBtn.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.add('hidden');
      }
    });
  }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Create app instance
  window.app = new ReliabilityAgentApp();
  
  // Setup additional mobile navigation
  setupMobileNavigation();
  
  console.log('ReliabilityAgent app initialized!');
});

// Enhanced dashboard connection
window.connectToDashboard = function() {
  // This function can be called from anywhere to connect to dashboard
  if (window.app) {
    window.app.openDashboard();
  } else {
    window.open('./dashboard.html', '_blank');
  }
};

// Export for external use
window.ReliabilityAgentApp = ReliabilityAgentApp;