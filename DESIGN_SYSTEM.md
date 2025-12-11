# Design System Documentation

## Overview

This design system provides a comprehensive set of UI components, theming, and animation utilities for building consistent, premium affiliate marketing experiences.

## Core Principles

- **Responsive First**: All components are mobile-friendly and responsive
- **Dark Mode Support**: Automatic dark mode based on user preferences
- **Performance Optimized**: Uses next/image and font subsets for fast loading
- **Accessible**: Built with semantic HTML and ARIA labels
- **Animated**: Smooth transitions using Framer Motion and CSS keyframes

## Theme System

### CSS Variables

All colors and styling are controlled through CSS variables defined in `app/globals.css`:

#### Light Mode
- `--background`: Main background color
- `--foreground`: Main text color
- `--primary`: Primary brand color
- `--secondary`: Secondary color for less prominent elements
- `--muted`: Muted backgrounds
- `--border`: Border color
- `--card`: Card background
- Success, warning, and error states

#### Dark Mode
All variables automatically adjust when the user's system is set to dark mode.

### Typography

The system uses Geist Sans and Geist Mono fonts with optimized subsets:
- Headings: Bold weights with tight tracking
- Body text: Regular weight with comfortable line-height
- Monospace: For code and technical content

## UI Components

### Button

Multi-variant button component with hover and focus states.

```tsx
import { Button } from '@/components/ui';

<Button variant="primary" size="lg">Click me</Button>
```

**Variants**: `primary`, `secondary`, `outline`, `ghost`
**Sizes**: `sm`, `md`, `lg`

### Card

Flexible card component with optional hover effects.

```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui';

<Card hover>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content here</CardContent>
</Card>
```

### Badge

Small labeled component for status indicators and tags.

```tsx
import { Badge } from '@/components/ui';

<Badge variant="success">Active</Badge>
```

**Variants**: `primary`, `secondary`, `success`, `warning`, `error`, `outline`

### Stat

Display numerical statistics with labels and trends.

```tsx
import { Stat } from '@/components/ui';

<Stat value="10K+" label="Users" trend="up" />
```

### SectionHeading

Consistent heading component for page sections.

```tsx
import { SectionHeading } from '@/components/ui';

<SectionHeading
  badge="Features"
  title="Our Amazing Features"
  subtitle="Everything you need to succeed"
  align="center"
/>
```

## Layout Components

### Navbar
Fixed navigation bar with mobile menu and responsive breakpoints.

### Hero
Hero section with gradient text, CTAs, and animated entrance.

### Features
Grid layout for feature cards with icons and descriptions.

### Stats
Statistics section with numerical highlights.

### Testimonials
Customer testimonial cards in a responsive grid.

### CTA
Call-to-action section with gradient background.

### Footer
Multi-column footer with links and social icons.

## Animation System

### Framer Motion Variants

Pre-built animation variants in `lib/motion-variants.ts`:

- `fadeIn`: Simple fade-in effect
- `fadeInUp`: Fade in with upward motion
- `fadeInDown`: Fade in with downward motion
- `scaleIn`: Scale and fade in
- `slideInLeft`: Slide in from left
- `slideInRight`: Slide in from right
- `staggerContainer`: Container for staggered children
- `staggerItem`: Individual staggered item

### CSS Keyframes

CSS-based animations for better performance:

```tsx
<div className="animate-fade-in-up">Content</div>
```

Available classes:
- `animate-fade-in`
- `animate-fade-in-up`
- `animate-fade-in-down`
- `animate-scale-in`
- `animate-slide-in-left`
- `animate-slide-in-right`

## Responsive Breakpoints

Using Tailwind's default breakpoints:

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## Color System

### Primary Colors
- Primary Blue: Used for CTAs and important actions
- Accent: Gradient variant of primary

### Semantic Colors
- Success (Green): Positive actions and confirmations
- Warning (Amber): Warnings and cautions
- Error (Red): Errors and destructive actions

### Neutral Colors
- Background: Page background
- Foreground: Primary text
- Muted: Secondary elements
- Border: Dividers and borders

## Best Practices

1. **Always use semantic HTML**: Use proper heading levels, nav elements, etc.
2. **Test in both light and dark mode**: Check all components in both themes
3. **Use next/image for images**: Optimize all images with Next.js Image component
4. **Keep animations subtle**: Don't overdo motion effects
5. **Mobile-first approach**: Design for mobile and enhance for desktop
6. **Use spacing tokens**: Consistent spacing with Tailwind's spacing scale
7. **Maintain contrast ratios**: Ensure text is readable against backgrounds

## Performance Optimization

- Font subsets are loaded only for Latin characters
- Images should use next/image with appropriate sizes
- Animations use GPU-accelerated properties (transform, opacity)
- CSS variables minimize style recalculation
- Components are tree-shakeable and code-split automatically

## Accessibility

- All interactive elements have focus states
- Buttons have proper ARIA labels
- Color contrast meets WCAG AA standards
- Keyboard navigation is fully supported
- Screen reader friendly markup

## Future Enhancements

- Additional component variants
- More animation presets
- Extended color palette
- Form components
- Data visualization components
- Modal and dialog components
