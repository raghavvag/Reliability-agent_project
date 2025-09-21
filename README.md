# ReliabilityAgent Frontend

AI-powered on-call SRE platform with modern component-based architecture.

## 🚀 Quick Start

1. Open `index.html` in your browser
2. Navigate through sections using the top navigation
3. Click "Dashboard" to access the incident management interface
4. Use the "Back to Home" button in dashboard to return to marketing page

## 📁 Project Structure

```
reliability_agent_frontend/
├── index.html              # Main landing page (replaces home.html)
├── dashboard.html          # Incident management dashboard
├── components/             # Reusable UI components (future modular components)
├── styles/
│   └── main.css           # Design system and utility classes
├── scripts/
│   ├── components.js      # Component system and base classes
│   └── app.js            # Main application logic and routing
└── assets/               # Images, icons, and other static assets
```

## 🎨 Design System

### Color Palette
- **Primary**: Emerald green theme (`#a7f3d0`, `#6ee7b7`, etc.)
- **Neutral**: Gray scale (`#fafafa` to `#0a0a0a`)
- **Accent**: White overlays with transparency

### Components
- **Header**: Navigation with logo, menu items, and CTA
- **Cards**: Content containers with borders and hover effects
- **Buttons**: Primary, secondary, and ghost variants
- **Router**: SPA navigation between sections

### Key Features
- 📱 Fully responsive design
- 🎭 Consistent emerald color scheme
- 🧩 Modular component system
- 🔄 SPA routing between sections
- 🎯 Seamless home ↔ dashboard navigation

## 🔧 Component System

### Usage Example
```javascript
// Create a new card component
const card = ComponentSystem.create('Card', {
  title: 'My Card',
  content: 'Card description',
  icon: 'activity',
  variant: 'emerald',
  onClick: () => console.log('Card clicked')
});

// Mount to DOM
card.mount('#container');
```

### Available Components
- `Header` - Navigation header with logo and menu
- `Card` - Content card with icon, title, and description
- `Button` - Styled button with icon and text options

## 🧭 Navigation

### Routes
- `/` or `#home` - Marketing landing page
- `#preview` - Feature preview section
- `#docs` - Documentation section
- `#contribute` - Contribution guidelines
- `#try` - Sign-up/trial section
- `#dashboard` - Redirects to dashboard.html

### Dashboard Integration
- Home page links to `dashboard.html` via new tab
- Dashboard has "Back to Home" button
- Consistent branding and design between pages

## 🎯 Key Improvements

### From Original Design
✅ **Organized Structure**: Separated styles, scripts, and components
✅ **Component System**: Reusable UI components with props
✅ **SPA Routing**: Smooth navigation without page reloads
✅ **Better Navigation**: Clear connection between home and dashboard
✅ **Design Consistency**: Unified color scheme and spacing
✅ **Mobile Responsive**: Enhanced mobile navigation and layout

### Original Features Preserved
✅ All original styling and visual design
✅ Lucide icons throughout
✅ Tailwind CSS classes
✅ Interactive elements and hover effects
✅ Dashboard functionality and chart visualizations

## 🔮 Future Enhancements

### Potential Additions
- [ ] User authentication system
- [ ] Real-time incident updates
- [ ] Dark/light theme toggle
- [ ] Progressive Web App (PWA) features
- [ ] Advanced component library
- [ ] State management system
- [ ] API integration layer

## 💻 Development

### File Organization
- `index.html` - Entry point with component mounting points
- `scripts/components.js` - Base component classes and system
- `scripts/app.js` - Application initialization and routing
- `styles/main.css` - Design system variables and utilities

### Adding New Components
1. Create component class extending `BaseComponent`
2. Register with `ComponentSystem.register()`
3. Use `ComponentSystem.create()` to instantiate
4. Mount with `.mount(selector)`

### Styling Guidelines
- Use Tailwind utility classes for layout
- Custom CSS variables for brand colors
- Component-specific classes for reusable patterns
- Mobile-first responsive design approach

---

Built with ❤️ using modern web technologies and component-based architecture.