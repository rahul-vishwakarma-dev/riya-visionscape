# Development Guide

## 🚀 Getting Started

### Prerequisites
- **Node.js**: Version 18+ (recommended: latest LTS)
- **npm**: Version 8+ (comes with Node.js)
- **Git**: For version control
- **Code Editor**: VS Code (recommended) with extensions

### Required VS Code Extensions
- **ES7+ React/Redux/React-Native snippets**
- **TypeScript Importer**
- **Tailwind CSS IntelliSense**
- **Prettier - Code formatter**
- **ESLint**
- **Auto Rename Tag**
- **Bracket Pair Colorizer**

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd riya-visionscape

# Install dependencies
npm install

# Start development server
npm run dev
```

### Development Server
- **URL**: http://localhost:8080
- **Hot Reload**: Enabled
- **TypeScript**: Real-time type checking
- **ESLint**: Real-time code quality checks

---

## 🏗️ Project Structure

### Directory Organization
```
riya-visionscape/
├── src/                    # Source code
│   ├── components/         # React components
│   │   ├── ui/            # shadcn/ui components
│   │   └── *.tsx          # Feature components
│   ├── pages/             # Page components
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utility functions
│   ├── assets/            # Static assets
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # App entry point
│   └── index.css          # Global styles
├── public/                 # Public assets
├── memory-bank/           # Documentation
├── package.json           # Dependencies
├── vite.config.ts         # Vite configuration
├── tailwind.config.ts     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── components.json        # shadcn/ui configuration
```

### File Naming Conventions
- **Components**: PascalCase (e.g., `Header.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useMobile.tsx`)
- **Utilities**: camelCase (e.g., `utils.ts`)
- **Assets**: kebab-case (e.g., `hero-bg.jpg`)
- **Configuration**: kebab-case (e.g., `vite.config.ts`)

---

## 🎨 Development Patterns

### Component Development
```typescript
// Component structure
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface ComponentProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export const Component = ({ title, description, children }: ComponentProps) => {
  const [state, setState] = useState<boolean>(false);

  useEffect(() => {
    // Side effects
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass-card p-6 rounded-xl"
    >
      <h2 className="text-2xl font-bold gradient-text">{title}</h2>
      {description && (
        <p className="text-muted-foreground mt-2">{description}</p>
      )}
      {children}
    </motion.div>
  );
};
```

### Styling Patterns
```typescript
// CSS Classes
const styles = {
  // Glass morphism
  glassCard: "glass-card p-6 rounded-xl",
  
  // Gradient text
  gradientText: "gradient-text",
  
  // Glow effects
  glowBorder: "glow-border-primary",
  
  // Responsive design
  responsiveGrid: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
  
  // Animations
  fadeIn: "animate-fade-in",
  slideIn: "animate-slide-in-right"
};
```

### State Management
```typescript
// Local state
const [isOpen, setIsOpen] = useState<boolean>(false);

// Form state
const { register, handleSubmit, formState: { errors } } = useForm();

// Theme state
const { theme, setTheme } = useTheme();

// Toast notifications
const { toast } = useToast();
```

---

## 🎯 Component Guidelines

### Component Structure
1. **Imports**: External libraries first, then internal
2. **Types**: TypeScript interfaces and types
3. **Component**: Main component function
4. **Hooks**: useState, useEffect, custom hooks
5. **Handlers**: Event handlers and functions
6. **Render**: JSX return statement

### Props Interface
```typescript
interface ComponentProps {
  // Required props
  title: string;
  data: DataType[];
  
  // Optional props
  description?: string;
  className?: string;
  children?: React.ReactNode;
  
  // Event handlers
  onSubmit?: (data: FormData) => void;
  onClose?: () => void;
}
```

### Component Best Practices
- **Single Responsibility**: One component, one purpose
- **Composition**: Build complex components from simple ones
- **Reusability**: Make components reusable across the app
- **Accessibility**: Include ARIA attributes and keyboard navigation
- **Performance**: Use React.memo for expensive components

---

## 🎨 Styling Guidelines

### Tailwind CSS Usage
```typescript
// Utility classes
className="flex items-center justify-between p-4 bg-background border border-border rounded-lg"

// Responsive design
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"

// Dark mode support
className="bg-background text-foreground dark:bg-card dark:text-card-foreground"

// Custom utilities
className="glass-card gradient-text glow-border-primary"
```

### CSS Variables
```css
/* Color system */
--primary: 189 97% 60%;
--secondary: 271 81% 65%;
--background: 0 0% 100%;
--foreground: 223 47% 8%;

/* Gradients */
--gradient-primary: linear-gradient(135deg, hsl(189 97% 60%), hsl(271 81% 65%));

/* Shadows */
--glow-primary: 0 0 30px hsl(189 97% 60% / 0.4);
```

### Design System Usage
- **Colors**: Use semantic color names (primary, secondary, muted)
- **Spacing**: Use consistent spacing scale (4, 8, 12, 16, 24, 32)
- **Typography**: Use responsive font sizes and weights
- **Borders**: Use consistent border radius and colors
- **Shadows**: Use layered shadow system

---

## 🎭 Animation Guidelines

### Framer Motion Usage
```typescript
// Basic animations
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>

// Scroll-triggered animations
const ref = useRef(null);
const isInView = useInView(ref, { once: true });

<motion.div
  ref={ref}
  initial={{ opacity: 0 }}
  animate={isInView ? { opacity: 1 } : {}}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>

// Hover animations
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Interactive Content
</motion.div>
```

### Animation Best Practices
- **Performance**: Use transform and opacity for smooth animations
- **Accessibility**: Respect user's motion preferences
- **Timing**: Use consistent timing functions
- **Purpose**: Animations should enhance UX, not distract
- **Mobile**: Optimize animations for mobile devices

---

## 📱 Responsive Design

### Breakpoint System
```typescript
// Tailwind breakpoints
const breakpoints = {
  sm: '640px',   // Small devices
  md: '768px',   // Medium devices
  lg: '1024px',  // Large devices
  xl: '1280px',  // Extra large devices
  '2xl': '1400px' // 2X large devices
};
```

### Responsive Patterns
```typescript
// Mobile-first approach
className="text-sm md:text-base lg:text-lg"

// Responsive grids
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

// Responsive spacing
className="p-4 md:p-6 lg:p-8"

// Responsive visibility
className="hidden md:block lg:flex"
```

### Mobile Considerations
- **Touch Targets**: Minimum 44px touch targets
- **Navigation**: Mobile-friendly navigation patterns
- **Performance**: Optimize for mobile performance
- **Content**: Prioritize mobile content
- **Testing**: Test on real devices

---

## 🔧 Development Tools

### Code Quality
```bash
# Lint code
npm run lint

# Type check
npx tsc --noEmit

# Format code (when Prettier is configured)
npx prettier --write .
```

### Development Workflow
1. **Create Feature Branch**: `git checkout -b feature/feature-name`
2. **Develop Feature**: Write code with tests
3. **Test Locally**: `npm run dev` and test functionality
4. **Lint Code**: `npm run lint` and fix issues
5. **Commit Changes**: `git commit -m "feat: add feature"`
6. **Push Branch**: `git push origin feature/feature-name`
7. **Create PR**: Create pull request for review

### Debugging
- **React DevTools**: Component inspection
- **Browser DevTools**: Performance and network analysis
- **Vite DevTools**: Build analysis
- **TypeScript**: Compile-time error checking
- **ESLint**: Code quality issues

---

## 🧪 Testing Guidelines

### Testing Strategy (To Be Implemented)
```typescript
// Component testing
import { render, screen } from '@testing-library/react';
import { Component } from './Component';

test('renders component correctly', () => {
  render(<Component title="Test" />);
  expect(screen.getByText('Test')).toBeInTheDocument();
});

// Integration testing
test('form submission works', async () => {
  render(<ContactForm />);
  // Test form submission
});

// E2E testing
test('user can navigate through site', () => {
  cy.visit('/');
  cy.get('[data-testid="hero"]').should('be.visible');
  cy.get('[data-testid="about"]').click();
  cy.url().should('include', '#about');
});
```

### Testing Best Practices
- **Unit Tests**: Test individual components
- **Integration Tests**: Test component interactions
- **E2E Tests**: Test user workflows
- **Accessibility Tests**: Test screen reader compatibility
- **Performance Tests**: Test loading and rendering performance

---

## 🚀 Performance Optimization

### Code Splitting
```typescript
// Lazy loading components
const LazyComponent = lazy(() => import('./LazyComponent'));

// Route-based splitting
const routes = [
  {
    path: '/',
    component: lazy(() => import('./pages/Index'))
  }
];
```

### Performance Best Practices
- **Bundle Size**: Keep bundle size under 500KB
- **Images**: Optimize and lazy load images
- **Fonts**: Use system fonts when possible
- **Animations**: Use GPU-accelerated animations
- **Caching**: Implement proper caching strategies

### Performance Monitoring
- **Lighthouse**: Regular performance audits
- **Web Vitals**: Monitor Core Web Vitals
- **Bundle Analyzer**: Analyze bundle composition
- **Performance Profiler**: Monitor runtime performance

---

## 🔒 Security Guidelines

### Frontend Security
- **Input Validation**: Validate all user inputs
- **XSS Prevention**: Use React's built-in XSS protection
- **Content Security Policy**: Configure CSP headers
- **Dependencies**: Regularly update dependencies
- **Secrets**: Never commit secrets to repository

### Security Best Practices
- **HTTPS**: Always use HTTPS in production
- **Headers**: Implement security headers
- **Validation**: Client and server-side validation
- **Sanitization**: Sanitize user inputs
- **Updates**: Keep dependencies updated

---

## 📚 Documentation Guidelines

### Code Documentation
```typescript
/**
 * Component for displaying user profile information
 * @param props - Component props
 * @param props.user - User data object
 * @param props.onEdit - Callback function for edit action
 * @returns JSX element
 */
export const UserProfile = ({ user, onEdit }: UserProfileProps) => {
  // Component implementation
};
```

### README Updates
- **Setup Instructions**: Clear installation steps
- **Development Guide**: Development workflow
- **API Documentation**: Component and function docs
- **Deployment Guide**: Production deployment steps
- **Contributing Guide**: How to contribute

---

## 🎯 Best Practices Summary

### Code Quality
- **TypeScript**: Use TypeScript for type safety
- **ESLint**: Follow ESLint rules
- **Consistent Style**: Follow established patterns
- **Comments**: Document complex logic
- **Testing**: Write tests for critical functionality

### Performance
- **Optimize Images**: Compress and optimize images
- **Lazy Loading**: Load content on demand
- **Code Splitting**: Split code by routes
- **Caching**: Implement proper caching
- **Monitoring**: Monitor performance metrics

### Accessibility
- **Semantic HTML**: Use proper HTML elements
- **ARIA Attributes**: Include accessibility attributes
- **Keyboard Navigation**: Support keyboard navigation
- **Screen Readers**: Test with screen readers
- **Color Contrast**: Ensure proper color contrast

### User Experience
- **Responsive Design**: Design for all screen sizes
- **Loading States**: Show loading indicators
- **Error Handling**: Handle errors gracefully
- **Feedback**: Provide user feedback
- **Performance**: Optimize for fast loading

---

*This development guide provides comprehensive instructions for developing and maintaining the Riya Visionscape project.*

