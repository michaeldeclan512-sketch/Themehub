# Design Guidelines: NFT Whitelist Landing Page

## Design Approach
**Reference-Based Approach**: Inspired by chog.xyz aesthetic - playful, modern NFT landing page with vibrant gradients and centered, engaging layout. Focus on conversion-oriented design with clear call-to-action hierarchy.

## Core Design Elements

### A. Color Palette
**Primary Gradient Background**: 
- Start: #6C63FF (Vibrant Purple)
- End: #8E44AD (Deep Purple)
- Direction: Top to bottom or diagonal for depth

**Supporting Colors**:
- Buttons: White (#FFFFFF) with purple text for primary actions
- Text: White (#FFFFFF) for all content on gradient
- Success state: Bright green (#10B981) for confirmation messages
- Error state: Red (#EF4444) for error messages

### B. Typography
**Font Family**: Use modern sans-serif from Google Fonts
- Primary: Inter or Poppins for clean, web3-friendly aesthetic
- Weights: 600 (semibold) for headlines, 400 (regular) for body text

**Type Scale**:
- Headline: text-4xl md:text-5xl lg:text-6xl, font-semibold
- Subheadline: text-lg md:text-xl, regular weight, slightly transparent (opacity-90)
- Button text: text-base md:text-lg, font-medium
- Form labels: text-sm, uppercase, tracking-wide
- Footer: text-sm, opacity-70

### C. Layout System
**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 24
- Component spacing: p-6, p-8
- Section gaps: space-y-8, space-y-12
- Button padding: px-8 py-3 to px-12 py-4

**Container Structure**:
- Centered vertical layout with min-h-screen
- Max-width container: max-w-2xl for content
- Responsive padding: px-4 md:px-8

### D. Component Library

**Mascot Section**:
- Centered illustration/SVG placeholder at top
- Size: w-32 h-32 md:w-48 md:h-48
- Margin bottom: mb-8 md:mb-12

**Social Action Buttons** (Twitter, Discord):
- Style: White background, purple text, rounded-full
- Size: px-8 py-3, full width on mobile, auto width on desktop
- Hover: Scale effect (hover:scale-105), slight shadow increase
- Layout: Stacked on mobile, horizontal row on desktop with gap-4

**Wallet Submission Form**:
- Input field: White background, rounded-lg, px-4 py-3
- Placeholder text: Purple-tinted gray
- Submit button: Solid purple (#6C63FF), white text, rounded-lg
- Form layout: Stacked input + button on mobile, inline on desktop
- Focus states: Ring-2 ring-purple-400

**Success/Error Messages**:
- Position: Below form, centered
- Style: Rounded-lg, px-4 py-2
- Success: Green background with white text
- Error: Red background with white text

**Footer**:
- Position: Absolute bottom or mt-auto
- Text: Small, centered, white with reduced opacity (opacity-70)

### E. Responsive Behavior
**Mobile (< 768px)**:
- Single column, full-width buttons
- Larger touch targets (min 44px height)
- Stacked form elements

**Desktop (≥ 768px)**:
- Centered content with generous margins
- Horizontal button layout
- Inline form (input + button side-by-side)

### F. Interaction Design
**Button Hover Effects**:
- Transform: scale(1.05)
- Transition: all 200ms ease
- Subtle shadow elevation

**Form Interaction**:
- Clear focus indicators with purple ring
- Disabled state during submission
- Smooth transition for success/error messages (fade in)

**Animation**: Minimal, tasteful
- Page elements: Subtle fade-in on load
- Success message: Slide-in from bottom

## Images
**Mascot/Hero Illustration**:
- Use playful NFT-themed character or abstract geometric art
- Centered at top of page, above headline
- SVG format for crisp rendering at any size
- Style: Matches purple theme, friendly and approachable

## Implementation Notes
- Use gradient via Tailwind: `bg-gradient-to-br from-[#6C63FF] to-[#8E44AD]`
- All interactive elements should have cursor-pointer
- Ensure WCAG AA contrast for white text on purple gradient
- Test wallet address validation UX (format checking)
- Mobile-first responsive approach throughout