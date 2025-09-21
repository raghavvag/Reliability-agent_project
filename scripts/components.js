// ReliabilityAgent Component System
class ComponentSystem {
  constructor() {
    this.components = new Map();
    this.themes = {
      emerald: {
        primary: 'bg-emerald-300/80 border-black/20 text-emerald-900 hover:bg-emerald-300',
        secondary: 'bg-white/70 border-black/15 text-neutral-700 hover:bg-white',
        card: 'border-black/30 bg-white/70',
        cardEmerald: 'border-black/40 bg-emerald-50/80'
      }
    };
  }

  // Register a new component
  register(name, component) {
    this.components.set(name, component);
  }

  // Create a component instance
  create(name, props = {}) {
    const Component = this.components.get(name);
    return Component ? new Component(props) : null;
  }

  // Initialize lucide icons
  initIcons() {
    if (window.lucide && lucide.createIcons) {
      lucide.createIcons();
    }
  }
}

// Base Component class
class BaseComponent {
  constructor(props = {}) {
    this.props = props;
    this.element = null;
  }

  createElement(tagName, className = '', content = '') {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (content) element.innerHTML = content;
    return element;
  }

  render() {
    throw new Error('render() method must be implemented');
  }

  mount(parent) {
    if (!this.element) this.element = this.render();
    if (typeof parent === 'string') {
      parent = document.querySelector(parent);
    }
    if (parent) parent.appendChild(this.element);
    return this;
  }

  unmount() {
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
    return this;
  }
}

// Header Component
class Header extends BaseComponent {
  render() {
    const { 
      title = 'ReliabilityAgent', 
      showNav = true, 
      navItems = [],
      ctaText = 'Try it',
      onNavClick = () => {},
      onCtaClick = () => {},
      theme = 'light'
    } = this.props;

    const headerClass = theme === 'dark' 
      ? 'sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur'
      : 'sticky top-0 z-50 border-b border-black/10 bg-emerald-50/80 backdrop-blur';

    const header = this.createElement('header', headerClass);
    
    header.innerHTML = `
      <div class="mx-auto max-w-6xl px-4">
        <div class="flex items-center justify-between h-16">
          <!-- Brand -->
          <a href="#home" data-route="home" class="group inline-flex items-center gap-3">
            <span class="inline-flex items-center justify-center size-9 rounded-md border border-black/20 bg-emerald-200 shadow-sm">
              <i data-lucide="shield-check" class="size-4 text-emerald-800"></i>
            </span>
            <span class="text-base font-semibold tracking-tight">${title}</span>
          </a>

          ${showNav ? `
          <!-- Nav -->
          <nav class="hidden md:flex items-center gap-1" id="mainNav">
            ${navItems.map(item => `
              <a href="#${item.route}" data-route="${item.route}" 
                 class="px-3 py-2 rounded-md text-sm font-medium hover:bg-emerald-100 transition-colors">
                ${item.label}
              </a>
            `).join('')}
          </nav>
          ` : ''}

          <!-- CTA -->
          <div class="flex items-center gap-3">
            <button id="ctaBtn" class="inline-flex items-center gap-2 rounded-md border border-black/20 bg-emerald-300/70 px-3 py-2 text-sm font-medium shadow-sm hover:bg-emerald-300 transition-colors">
              <i data-lucide="zap" class="size-4"></i>
              ${ctaText}
            </button>
            <button id="mobileMenu" class="md:hidden inline-flex items-center justify-center size-9 rounded-md border border-black/15 bg-white/70 hover:bg-white transition">
              <i data-lucide="menu" class="size-5"></i>
            </button>
          </div>
        </div>
      </div>
    `;

    // Add event listeners
    const ctaBtn = header.querySelector('#ctaBtn');
    const mobileMenu = header.querySelector('#mobileMenu');
    const navLinks = header.querySelectorAll('[data-route]');

    if (ctaBtn) ctaBtn.addEventListener('click', onCtaClick);
    if (mobileMenu) mobileMenu.addEventListener('click', this.toggleMobileNav.bind(this));
    
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const route = link.getAttribute('data-route');
        onNavClick(route);
      });
    });

    return header;
  }

  toggleMobileNav() {
    // Implementation for mobile nav toggle
    console.log('Mobile nav toggled');
  }
}

// Card Component
class Card extends BaseComponent {
  render() {
    const { 
      title, 
      content, 
      icon, 
      variant = 'default',
      className = '',
      onClick = () => {}
    } = this.props;

    const baseClass = variant === 'emerald' 
      ? 'rounded-lg border-2 border-black/40 bg-emerald-50/80 p-6 shadow-sm hover:shadow transition'
      : 'rounded-lg border-2 border-black/30 bg-white/70 p-4 shadow-sm hover:shadow transition';

    const card = this.createElement('div', `${baseClass} ${className}`);
    
    card.innerHTML = `
      ${icon ? `
        <div class="size-12 rounded-md border border-black/20 bg-emerald-200 flex items-center justify-center">
          <i data-lucide="${icon}" class="size-6"></i>
        </div>
      ` : ''}
      ${title ? `<h3 class="mt-4 text-lg font-semibold tracking-tight">${title}</h3>` : ''}
      ${content ? `<p class="mt-1 text-sm text-zinc-700">${content}</p>` : ''}
    `;

    card.addEventListener('click', onClick);
    return card;
  }
}

// Button Component
class Button extends BaseComponent {
  render() {
    const { 
      text, 
      icon, 
      variant = 'primary',
      size = 'md',
      onClick = () => {},
      className = ''
    } = this.props;

    const variants = {
      primary: 'bg-emerald-300/80 border border-black/20 text-emerald-900 hover:bg-emerald-300 shadow-sm',
      secondary: 'bg-white/70 border border-black/15 text-neutral-700 hover:bg-white',
      ghost: 'border border-transparent hover:bg-emerald-100 text-neutral-700'
    };

    const sizes = {
      sm: 'px-2 py-1 text-xs',
      md: 'px-3 py-2 text-sm',
      lg: 'px-4 py-2.5 text-base'
    };

    const buttonClass = `inline-flex items-center gap-2 rounded-lg font-medium transition-colors ${variants[variant]} ${sizes[size]} ${className}`;
    
    const button = this.createElement('button', buttonClass);
    button.innerHTML = `
      ${icon ? `<i data-lucide="${icon}" class="size-4"></i>` : ''}
      ${text}
    `;

    button.addEventListener('click', onClick);
    return button;
  }
}

// Router for SPA navigation
class Router {
  constructor() {
    this.routes = new Map();
    this.currentRoute = null;
    this.init();
  }

  register(path, handler) {
    this.routes.set(path, handler);
  }

  navigate(path) {
    const handler = this.routes.get(path);
    if (handler) {
      if (this.currentRoute !== path) {
        this.currentRoute = path;
        handler();
        this.updateHash(path);
      }
    }
  }

  updateHash(path) {
    if (path) history.replaceState(null, '', '#' + path);
  }

  init() {
    // Handle initial load
    window.addEventListener('load', () => {
      const initialRoute = location.hash?.replace('#', '') || 'home';
      this.navigate(initialRoute);
    });

    // Handle hash changes
    window.addEventListener('hashchange', () => {
      const route = location.hash?.replace('#', '') || 'home';
      this.navigate(route);
    });
  }
}

// Initialize global component system
window.ComponentSystem = new ComponentSystem();
window.Router = new Router();

// Export components for registration
window.Components = {
  BaseComponent,
  Header,
  Card,
  Button
};