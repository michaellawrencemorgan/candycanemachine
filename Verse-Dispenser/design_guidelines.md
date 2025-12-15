# Candy Cane Blessing Machine Design Guidelines

## Design Approach
**Reference-Based: Vintage Arcade & Retro Signage**
Drawing inspiration from classic gumball machines, vintage carnival aesthetics, and retro neon signage. This is a playful, nostalgia-driven experience focused on delight and interaction.

## Core Design Principles
1. **Whimsical Nostalgia**: Channel vintage candy dispensers and carnival machines
2. **Bold Visual Hierarchy**: Machine dominates, verse display is secondary but prominent
3. **Festive Maximalism**: Embrace holiday exuberance with glowing effects and decorative elements
4. **Instant Gratification**: Clear, immediate feedback on every interaction

## Layout System

**Single-Page Centered Experience**
- Vertical centering: Machine and content centered both horizontally and vertically in viewport
- Full viewport height layout (min-h-screen with flex centering)
- Spacing units: Use Tailwind's 4, 8, 12, and 16 for consistent rhythm

**Component Hierarchy** (top to bottom):
1. "MERRY CHRISTMAS!" header (top)
2. Candy cane machine with animated sign
3. Bible verse display area (below machine)
4. Footer with simple attribution/info

## Typography

**Display Text** (Headers):
- Font: 'Fredoka One' or 'Bangers' via Google Fonts (playful, bold display fonts)
- "MERRY CHRISTMAS!": Extra large (text-6xl to text-8xl), bold, uppercase
- "CLICK HERE!" sign: Large (text-4xl to text-6xl), bold, uppercase, letter-spaced

**Body Text** (Bible Verses):
- Font: 'Merriweather' or 'Lora' (serif, readable for scripture)
- Verse text: Medium-large (text-xl to text-2xl), comfortable reading size
- Reference: Smaller (text-lg), semi-bold for chapter/verse citation

**Accent Font** (Optional details):
- Font: Same as display or 'Righteous' for secondary playful elements

## Component Library

### 1. Candy Cane Machine
**Machine Structure**:
- Large central element (400-500px width on desktop)
- Classic gumball machine silhouette: dome top, cylindrical body, dispensing chute
- Rendered using SVG or stylized div elements with rounded corners
- Glass dome effect using gradients and borders
- Chrome/metal accents for machine frame
- Dispensing slot at bottom

**Interactive Elements**:
- Entire machine is clickable (cursor-pointer)
- Candy canes visible inside the dome (rotating stack or scattered arrangement)
- Dispensing chute highlights on hover with subtle scale transform

### 2. "CLICK HERE!" Sign
**Sign Design**:
- Positioned above or integrated with machine
- Candy cane striped border or frame
- Large arrow pointing down to machine
- Glowing/pulsing effect using CSS animations (box-shadow pulse)
- Bright, eye-catching neon-style appearance

### 3. Bible Verse Display
**Verse Card**:
- Appears below machine after first click
- Card-style container with generous padding (p-8 to p-12)
- Elegant border treatment (rounded corners, subtle shadow)
- Maximum width for readability (max-w-2xl)
- Fade-in animation when new verse appears

**Verse Layout**:
- Verse text: Center-aligned or left-aligned depending on length
- Reference citation: Right-aligned or centered below verse
- Format: "Book Chapter:Verse" (e.g., "John 3:16")
- Divider or ornamental element separating verse from reference

### 4. Candy Cane Animation
**Dispensing Effect**:
- Animated candy cane drops from machine when clicked
- Falls from dome → through chute → exits screen
- Rotation during fall for dynamic movement
- Duration: 800-1200ms
- New candy cane appears in dome simultaneously

**Visual Treatment**:
- SVG candy cane icon (striped, hooked shape)
- Size: 60-80px during animation
- Transform: translateY + rotate for natural falling motion

### 5. Background & Atmosphere
**Scene Setting**:
- Subtle festive background pattern or texture
- Snowflakes falling animation (optional, light CSS animation)
- Radial gradient from center to edges for spotlight effect
- Holiday bokeh or light particles (very subtle)

### 6. Header Section
**"MERRY CHRISTMAS!" Banner**:
- Positioned at top of page
- Decorative flourishes or ornaments flanking text
- Holly, stars, or festive icons as accents
- Generous top padding (pt-8 to pt-12)

### 7. Footer
**Simple Attribution**:
- Small text (text-sm) at bottom
- "Bible verses from New King James Version"
- Minimal, unobtrusive styling
- Padding bottom (pb-4 to pb-6)

## Animations & Interactions

**Candy Cane Dispensing Sequence** (Primary Interaction):
1. Click machine → candy cane begins descent (transform: translateY)
2. Simultaneously: candy cane rotates 360deg
3. Old verse fades out (opacity: 0, duration: 300ms)
4. New verse fades in (opacity: 1, duration: 500ms, delay: 400ms)
5. Machine subtly shakes or bounces (transform: scale or translateY)

**Sign Pulsing Effect**:
- Continuous animation on "CLICK HERE!" sign
- Box-shadow pulse: 0 → 20px → 0 (2s cycle, infinite)
- Slight scale variation: 1 → 1.05 → 1

**Hover States**:
- Machine: Subtle scale increase (scale: 1.02), transform duration: 200ms
- Cursor change to pointer on interactive elements

**Loading State** (First Load):
- Machine appears with fade-in
- Sign appears with slide-down + fade
- Staggered entrance for visual interest

## Images

**Candy Cane Machine Illustration**:
- Create or source a vintage-style gumball/candy machine illustration
- Position: Center of viewport
- Treatment: Can be SVG illustration or stylized div construction
- Should feel three-dimensional with shading and highlights

**Candy Cane Icons**:
- Multiple candy cane graphics inside the machine dome
- Use during dispensing animation
- Source: Icon library or simple SVG paths

**Background Texture** (Optional):
- Subtle festive pattern or bokeh light effect
- Very low opacity to avoid distraction from main interaction

## Accessibility

- High contrast between text and backgrounds
- Focus states for keyboard navigation on machine
- ARIA label: "Click to receive a Bible verse blessing"
- Alt text for all decorative images
- Verse text should be readable at minimum WCAG AA standard

## Responsive Behavior

**Desktop (lg and up)**:
- Full machine size (400-500px)
- Generous spacing around all elements
- Verse card at comfortable reading width (max-w-2xl)

**Tablet (md)**:
- Slightly smaller machine (300-350px)
- Maintain vertical centering
- Reduce spacing slightly (p-6 instead of p-8)

**Mobile (base)**:
- Machine scales to 250-280px
- Stack elements vertically with comfortable spacing
- Text sizes reduce proportionally (text-4xl → text-3xl)
- Sign text may wrap or reduce size
- Verse card uses full width with padding (px-4)

## Key Success Metrics
- Machine should be impossible to miss
- Interaction should feel instantly rewarding
- Verse should feel like a gift being received
- User should want to click repeatedly
- Overall experience: joyful, festive, memorable