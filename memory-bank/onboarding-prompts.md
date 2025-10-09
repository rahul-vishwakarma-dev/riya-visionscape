# Scope Onboarding Prompts

## 🎯 Purpose

These prompts enable developers to quickly onboard to specific scopes of the Riya Visionscape project. Each prompt provides focused context and relevant information for working on a particular aspect of the project.

## 📱 Frontend Development Onboarding

### **Prompt**: `frontend-onboarding`

```
I'm working on the Frontend scope of Riya Visionscape. Please provide me with:

1. **Current Frontend Architecture**:
   - React 18.3.1 + TypeScript 5.8.3 + Vite 5.4.19
   - Component-based architecture with atomic design
   - shadcn/ui + Tailwind CSS for styling
   - Framer Motion for animations
   - React Router for navigation

2. **Key Components Structure**:
   - src/components/Header.tsx - Navigation with mobile menu
   - src/components/Hero.tsx - Landing section with typewriter effect
   - src/components/About.tsx - About section with profile image
   - src/components/Skills.tsx - Skills showcase with categories
   - src/components/Experience.tsx - Work experience timeline
   - src/components/Projects.tsx - Portfolio projects grid
   - src/components/Achievements.tsx - Achievements with counters
   - src/components/Contact.tsx - Contact form and social links

3. **Key Patterns**:
   - Glass morphism design with backdrop blur
   - Gradient text and glow effects
   - Responsive design with mobile-first approach
   - Smooth animations and micro-interactions
   - Theme management with next-themes
   - Form handling with React Hook Form

4. **Development Commands**:
   - npm run dev - Start development server
   - npm run build - Build for production
   - npm run preview - Preview production build
   - npm run lint - Lint code

5. **Current State**: All components implemented and functional
6. **Next Steps**: Performance optimization, accessibility improvements, testing

Please help me understand the current frontend implementation and suggest improvements or new features.
```

---

## 🎨 Design System Onboarding

### **Prompt**: `design-system-onboarding`

```
I'm working on the Design System scope of Riya Visionscape. Please provide me with:

1. **Current Design System**:
   - HSL-based color system with CSS variables
   - Tailwind CSS utility-first approach
   - shadcn/ui component library
   - Glass morphism design pattern
   - Responsive typography scale

2. **Color System**:
   - Primary: hsl(189 97% 60%) - Cyan
   - Secondary: hsl(271 81% 65%) - Purple
   - Dynamic light/dark theme support
   - Gradient system for text and backgrounds
   - Glow effects for interactive elements

3. **Typography System**:
   - Responsive font sizes
   - Consistent font weights
   - Optimized line heights
   - System fonts with fallbacks

4. **Component Patterns**:
   - Glass cards with backdrop blur
   - Gradient text effects
   - Glow borders and shadows
   - Smooth animations and transitions
   - Responsive grid layouts

5. **Key Files**:
   - src/index.css - Global styles and CSS variables
   - tailwind.config.ts - Tailwind configuration
   - components.json - shadcn/ui configuration
   - src/components/ui/ - Reusable UI components

6. **Current State**: Design system fully implemented
7. **Next Steps**: Component variants, design tokens, accessibility improvements

Please help me understand the current design system and suggest enhancements or new patterns.
```

---

## ⚙️ Configuration Onboarding

### **Prompt**: `configuration-onboarding`

```
I'm working on the Configuration scope of Riya Visionscape. Please provide me with:

1. **Current Build System**:
   - Vite 5.4.19 for fast development and builds
   - TypeScript 5.8.3 for type safety
   - ESLint 9.32.0 for code quality
   - PostCSS 8.5.6 for CSS processing
   - Autoprefixer for vendor prefixes

2. **Key Configuration Files**:
   - package.json - Dependencies and scripts
   - vite.config.ts - Vite configuration with React SWC
   - tsconfig.json - TypeScript configuration
   - eslint.config.js - ESLint configuration
   - tailwind.config.ts - Tailwind CSS configuration
   - components.json - shadcn/ui configuration

3. **Development Environment**:
   - Hot module replacement
   - TypeScript compilation
   - ESLint code quality checks
   - PostCSS processing
   - Asset optimization

4. **Build Process**:
   - Development server on port 8080
   - Production build optimization
   - Tree shaking and code splitting
   - Asset optimization and minification

5. **Current State**: All configurations working properly
6. **Next Steps**: Performance optimization, additional tooling

Please help me understand the current configuration and suggest improvements or new tools.
```

---

## 🚀 Deployment Onboarding

### **Prompt**: `deployment-onboarding`

```
I'm working on the Deployment scope of Riya Visionscape. Please provide me with:

1. **Current Deployment Setup**:
   - Lovable Platform for hosting
   - Automatic deployment from GitHub
   - CDN distribution worldwide
   - SSL/TLS automatic HTTPS
   - Custom domain support

2. **Build Process**:
   - Vite production build
   - Static site generation
   - Asset optimization
   - Code splitting and tree shaking
   - Performance optimization

3. **Deployment Pipeline**:
   - Code push to GitHub
   - Automatic build trigger
   - Quality checks (ESLint, TypeScript)
   - Deploy to Lovable platform
   - CDN update and distribution

4. **Performance Optimization**:
   - Bundle size optimization
   - Image optimization
   - CSS and JS minification
   - Gzip compression
   - Browser caching

5. **Current State**: Deployment working smoothly
6. **Next Steps**: Performance monitoring, analytics integration

Please help me understand the current deployment setup and suggest improvements or new features.
```

---

## 📊 Content Onboarding

### **Prompt**: `content-onboarding`

```
I'm working on the Content scope of Riya Visionscape. Please provide me with:

1. **Current Content Structure**:
   - Personal portfolio information
   - Professional experience timeline
   - Skills and technologies showcase
   - Project portfolio with descriptions
   - Achievements and certifications
   - Contact information and social links

2. **Content Management**:
   - Static content in React components
   - TypeScript interfaces for data modeling
   - Image optimization and lazy loading
   - SEO meta tags and descriptions
   - Accessibility compliance

3. **Key Content Files**:
   - src/components/About.tsx - Personal information
   - src/components/Experience.tsx - Work experience
   - src/components/Skills.tsx - Technical skills
   - src/components/Projects.tsx - Project portfolio
   - src/components/Achievements.tsx - Achievements
   - src/components/Contact.tsx - Contact information

4. **Content Types**:
   - Personal profile information
   - Professional experience data
   - Project descriptions and tech stacks
   - Skills categorization
   - Achievement metrics
   - Social media links

5. **Current State**: All content implemented and displayed
6. **Next Steps**: Content updates, SEO optimization, accessibility improvements

Please help me understand the current content structure and suggest improvements or new content.
```

---

## 🔧 Development Tools Onboarding

### **Prompt**: `dev-tools-onboarding`

```
I'm working on the Development Tools scope of Riya Visionscape. Please provide me with:

1. **Current Development Tools**:
   - ESLint 9.32.0 for code linting
   - TypeScript 5.8.3 for type checking
   - Vite 5.4.19 for development server
   - React DevTools for debugging
   - Browser DevTools for performance
   - Git for version control

2. **Code Quality Tools**:
   - ESLint configuration with TypeScript
   - React Hooks linting rules
   - React Refresh for hot reloading
   - TypeScript strict mode
   - Prettier for code formatting (planned)

3. **Development Workflow**:
   - Local development with HMR
   - Real-time type checking
   - Automatic code linting
   - Hot module replacement
   - Error overlay and debugging

4. **Debugging Tools**:
   - React DevTools extension
   - Browser DevTools
   - Vite DevTools
   - TypeScript compiler
   - ESLint output

5. **Current State**: Development tools working properly
6. **Next Steps**: Additional tooling, testing setup, CI/CD

Please help me understand the current development tools and suggest improvements or new tools.
```

---

## 🔍 Integration Onboarding

### **Prompt**: `integration-onboarding`

```
I'm working on the Integration scope of Riya Visionscape. Please provide me with:

1. **Current Integrations**:
   - Contact form with React Hook Form
   - Toast notifications with Sonner
   - Social media links
   - Email contact functionality
   - Theme management with next-themes

2. **Third-Party Services**:
   - Lovable Platform for hosting
   - CDN for asset delivery
   - SSL/TLS for security
   - Custom domain support
   - Analytics (planned)

3. **API Integrations**:
   - Contact form handling (client-side)
   - Social media platform links
   - Email service integration (planned)
   - Analytics API (planned)
   - Performance monitoring (planned)

4. **Key Integration Files**:
   - src/components/Contact.tsx - Contact form
   - src/hooks/use-toast.ts - Toast notifications
   - src/lib/utils.ts - Utility functions
   - package.json - External dependencies

5. **Current State**: Basic integrations working
6. **Next Steps**: Enhanced form handling, analytics, monitoring

Please help me understand the current integrations and suggest improvements or new integrations.
```

---

## 📱 Mobile Onboarding

### **Prompt**: `mobile-onboarding`

```
I'm working on the Mobile scope of Riya Visionscape. Please provide me with:

1. **Current Mobile Implementation**:
   - Mobile-first responsive design
   - Touch-friendly interfaces
   - Mobile navigation with hamburger menu
   - Responsive breakpoints
   - Mobile-optimized layouts

2. **Responsive Design**:
   - Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1400px)
   - CSS Grid and Flexbox layouts
   - Responsive typography
   - Mobile-optimized images
   - Touch event handling

3. **Mobile Features**:
   - Hamburger menu navigation
   - Bottom navigation bar
   - Touch-friendly buttons
   - Swipe gestures (planned)
   - Mobile-specific animations

4. **Key Mobile Files**:
   - src/components/Header.tsx - Mobile navigation
   - src/hooks/use-mobile.tsx - Mobile detection
   - tailwind.config.ts - Responsive breakpoints
   - src/index.css - Mobile styles

5. **Current State**: Mobile design implemented
6. **Next Steps**: PWA features, mobile performance optimization

Please help me understand the current mobile implementation and suggest improvements or new features.
```

---

## 🔍 Testing Onboarding

### **Prompt**: `testing-onboarding`

```
I'm working on the Testing scope of Riya Visionscape. Please provide me with:

1. **Current Testing Status**:
   - No testing framework implemented yet
   - Manual testing in development
   - Browser testing for compatibility
   - Performance testing with Lighthouse
   - Accessibility testing (planned)

2. **Planned Testing Strategy**:
   - Unit tests with Jest and React Testing Library
   - Integration tests for components
   - End-to-end tests with Cypress
   - Performance tests with Lighthouse
   - Accessibility tests with axe-core

3. **Testing Areas**:
   - Component functionality
   - User interactions
   - Form validation
   - Navigation and routing
   - Responsive design
   - Performance metrics

4. **Key Testing Files** (to be created):
   - src/__tests__/ - Test files
   - src/components/__tests__/ - Component tests
   - cypress/ - E2E tests
   - jest.config.js - Jest configuration

5. **Current State**: Testing framework needs to be implemented
6. **Next Steps**: Set up testing framework, write tests, CI/CD integration

Please help me understand the current testing status and suggest a testing strategy.
```

---

## 📚 Documentation Onboarding

### **Prompt**: `documentation-onboarding`

```
I'm working on the Documentation scope of Riya Visionscape. Please provide me with:

1. **Current Documentation**:
   - README.md - Project overview
   - memory-bank/ - Comprehensive documentation
   - Architecture documentation
   - Scope categorization
   - Onboarding prompts

2. **Documentation Structure**:
   - Project overview and setup
   - Architecture and design patterns
   - Component documentation
   - API documentation
   - Deployment guides
   - Maintenance procedures

3. **Documentation Types**:
   - Code documentation with TypeScript
   - Component prop documentation
   - Function documentation with JSDoc
   - Architecture diagrams
   - User guides
   - API documentation

4. **Key Documentation Files**:
   - README.md - Project overview
   - memory-bank/README.md - Memory bank overview
   - memory-bank/architecture.md - System architecture
   - memory-bank/scope-categorization.md - Scope details
   - memory-bank/onboarding-prompts.md - Onboarding guides

5. **Current State**: Comprehensive documentation available
6. **Next Steps**: Component documentation, API docs, user guides

Please help me understand the current documentation and suggest improvements or new documentation.
```

---

## 🎯 Usage Instructions

### How to Use These Prompts

1. **Copy the relevant prompt** for your scope
2. **Paste it into your AI assistant** (Cursor, ChatGPT, etc.)
3. **Receive focused context** about your specific scope
4. **Start working** with the provided information
5. **Ask follow-up questions** as needed

### Customization

These prompts can be customized based on:
- Specific tasks or features
- Current project state
- Team preferences
- Technology updates
- New requirements

### Maintenance

The prompts should be updated when:
- New features are added
- Technologies change
- Architecture evolves
- New patterns emerge
- Documentation updates

---

*These onboarding prompts enable efficient context switching and focused development on specific aspects of the Riya Visionscape project.*

