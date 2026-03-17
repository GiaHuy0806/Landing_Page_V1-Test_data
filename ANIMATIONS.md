# GNP English Academy - Animations & Effects

## Color Scheme
- **Primary Colors**: Orange (600-700) and Dark Blue (900-950)
- **Accent Colors**: Orange (300-500), Blue (50-100), Red
- **Neutral Colors**: White, Gray (100-700)

## Global Animations

### Fade Animations
- `animate-fade-in-up` - Elements fade in while sliding up (0.6s)
- `animate-fade-in` - Simple fade in effect (0.5s)

### Slide Animations
- `animate-slide-in-left` - Elements slide in from left (0.6s)
- `animate-slide-in-right` - Elements slide in from right (0.6s)

### Scale Animations
- `animate-scale-in` - Elements scale from 0.95 to 1 (0.5s)

### Continuous Animations
- `animate-pulse-glow` - Pulsing glow effect with orange/blue colors (3s infinite)
- `animate-float` - Floating motion (3s infinite, use `animationDelay` for offset)
- `animate-gradient-shift` - Gradient background shift (6s infinite)
- `animate-shimmer` - Shimmer effect for highlights (2s infinite)

## Component Animations

### Hero Section
- Background: Animated gradient + floating blur circles
- Title: Fade in up with staggered delays
- CTA Buttons: Gradient backgrounds with orange/blue glow shadows
- Image: Slide in from right with hover glow effect
- Features: Hover translate with scale icons

### Courses Section
- Section: Fade in up with decorative blur circles
- Course Cards: Scale in with staggered delays, hover scale effect
- Card Icons: Scale and color transition on hover
- Buttons: Gradient with shadow glow on hover

### Countdown Timer
- Background: Animated gradient + floating elements
- Timer Units: Pulse glow effect with hover scale (110%)
- Offers Box: Fade in with shadow glow on hover
- Offer Items: Hover translate and icon scale

### Benefits Section
- Background: Gradient with floating blur circles
- Benefit Cards: Border and shadow transition on hover with scale
- Icons: Gradient background with hover scale (110%)
- Text: Color transition on hover

### Registration Form
- Background: Animated gradient + floating elements
- Form Card: Border and shadow glow with backdrop blur
- Inputs: Border color transition, shadow on hover
- Badge: Scale in animation
- Submit Button: Gradient with shadow glow

### Footer
- Background: Gradient with floating blur circles
- Text: Color transitions on hover
- Links: Slide right with color change on hover
- Contact Icons: Scale and translate on hover

## Utility Classes

- `transition-smooth` - All properties transition in 300ms
- `hover-lift` - Combines scale, shadow, and transition
- `glow-orange` - Orange shadow glow
- `glow-blue` - Blue shadow glow

## Browser Compatibility
All animations use standard CSS and Tailwind utilities. Compatible with:
- Chrome/Edge 90+
- Firefox 87+
- Safari 14+
- Mobile browsers with GPU acceleration

## Performance Tips
- Animations use `transform` and `opacity` for 60fps performance
- Blur effects are GPU-accelerated
- Use `animationDelay` for staggered animations
- Remove animations on reduced-motion preference in production
