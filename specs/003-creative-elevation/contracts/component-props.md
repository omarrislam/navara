# Contract: Component Props Interface

**Feature**: 003-creative-elevation  
**Date**: 2026-04-18  
**Type**: UI Component API contracts — defines the public prop interface for all new components

---

## LogosMarquee

**File**: `src/components/ui/LogosMarquee.jsx`  
**Purpose**: Infinite scrolling client logo strip with pause-on-hover.

```js
LogosMarquee.propTypes = {
  logos: PropTypes.arrayOf(PropTypes.shape({
    id:       PropTypes.number.isRequired,
    name:     PropTypes.string.isRequired,   // used as alt text
    image:    PropTypes.string,              // base64 or URL; null shows shimmer skeleton for that slot
    type:     PropTypes.oneOf(['client', 'partner']),
    url:      PropTypes.string,              // optional link wrap
    order:    PropTypes.number,
  })),
}

LogosMarquee.defaultProps = {
  logos: [],  // empty array triggers full shimmer skeleton mode
}
```

**Behavior contract**:
- If `logos.length === 0`: render 6 shimmer skeleton boxes in a non-scrolling layout
- If `logos.length > 0`: duplicate the array and render infinite CSS marquee
- Always respects `prefers-reduced-motion` (via CSS `@media`)

---

## CaseStudyCard

**File**: `src/components/ui/CaseStudyCard.jsx`  
**Purpose**: Image card with gradient overlay for the homepage proof section.

```js
CaseStudyCard.propTypes = {
  clientName:  PropTypes.string.isRequired,
  industry:    PropTypes.string.isRequired,
  challenge:   PropTypes.string,
  outcome:     PropTypes.string.isRequired,  // shown in overlay
  imageUrl:    PropTypes.string,             // null = placeholder mode
  accentColor: PropTypes.string,             // hex, defaults to '#FB6107'
  animationDelay: PropTypes.number,
}

CaseStudyCard.defaultProps = {
  imageUrl:    null,
  accentColor: '#FB6107',
  animationDelay: 0,
}
```

**Behavior contract**:
- `imageUrl` null → dark navy premium placeholder with icon, no dashed borders
- `imageUrl` set → `aspect-[4/3]` card, `object-cover`, dark gradient overlay from bottom
- `outcome` always shown in `accentColor` at bottom of overlay
- Hover: image scales to 1.03, overlay opacity increases to 0.95

---

## VideoTestimonialCard

**File**: `src/components/ui/VideoTestimonialCard.jsx`  
**Purpose**: Video testimonial card with thumbnail, play button, and client metadata.

```js
VideoTestimonialCard.propTypes = {
  clientName:    PropTypes.string.isRequired,
  clientTitle:   PropTypes.string.isRequired,  // role: CEO, Founder, etc.
  clientCompany: PropTypes.string.isRequired,
  videoUrl:      PropTypes.string,             // null = placeholder mode
  thumbnailUrl:  PropTypes.string,             // null = auto-derive from videoUrl or camera icon
  quote:         PropTypes.string,             // short excerpt shown below video
  rating:        PropTypes.number,             // 1–5 stars
  animationDelay: PropTypes.number,
  onPlay:        PropTypes.func,               // optional callback on play click
}

VideoTestimonialCard.defaultProps = {
  videoUrl:      null,
  thumbnailUrl:  null,
  quote:         '',
  rating:        5,
  animationDelay: 0,
  onPlay:        undefined,
}
```

**Behavior contract**:
- `videoUrl` null → camera icon placeholder, 5 orange stars, skeleton name/title lines
- `videoUrl` set → render thumbnail (auto or manual) + play button overlay
- Click play → fire `onPlay(videoUrl)` if provided, otherwise open `VideoLightbox` internally
- Thumbnail auto-derive: YouTube URL → `img.youtube.com/vi/{id}/maxresdefault.jpg`; other → camera icon

---

## VideoLightbox

**File**: `src/components/ui/VideoLightbox.jsx`  
**Purpose**: Fullscreen modal video player with focus trap and multiple close methods.

```js
VideoLightbox.propTypes = {
  videoUrl:  PropTypes.string.isRequired,
  isOpen:    PropTypes.bool.isRequired,
  onClose:   PropTypes.func.isRequired,
  clientName: PropTypes.string,           // used for aria-label
}
```

**Behavior contract**:
- `isOpen` false → renders nothing (AnimatePresence exit animation)
- `isOpen` true → fullscreen overlay, centered video player
- YouTube/Vimeo URL → `<iframe>` with `?autoplay=1`
- Direct URL → `<video autoplay controls>`
- Close triggers: ESC key, X button click, backdrop click outside video
- Focus trapped inside modal while open
- `role="dialog"`, `aria-modal="true"`, `aria-label="Video testimonial from {clientName}"`

---

## RevealText

**File**: `src/components/animations/RevealText.jsx`  
**Purpose**: Clip-path mask text reveal animation on viewport entry.

```js
RevealText.propTypes = {
  as:        PropTypes.string,    // HTML element: 'h1', 'h2', 'p', etc.
  children:  PropTypes.node.isRequired,
  className: PropTypes.string,
  delay:     PropTypes.number,    // seconds
}

RevealText.defaultProps = {
  as:    'div',
  delay: 0,
}
```

---

## MagneticHover

**File**: `src/components/animations/MagneticHover.jsx`  
**Purpose**: Magnetic cursor pull effect on wrapped child. Desktop/mouse only.

```js
MagneticHover.propTypes = {
  children:  PropTypes.node.isRequired,
  strength:  PropTypes.number,    // 0–1 multiplier on cursor delta, default 0.2
}

MagneticHover.defaultProps = {
  strength: 0.2,
}
```

**Behavior contract**: No-op on touch devices (`pointer: coarse`). No-op when `prefers-reduced-motion` is active.

---

## CountUp

**File**: `src/components/animations/CountUp.jsx`  
**Purpose**: Animated counter that counts from 0 to target on viewport entry.

```js
CountUp.propTypes = {
  numericValue: PropTypes.number.isRequired,  // target number
  suffix:       PropTypes.string,             // '+', '%', etc.
  duration:     PropTypes.number,             // animation seconds, default 2
  className:    PropTypes.string,
}

CountUp.defaultProps = {
  suffix:   '',
  duration: 2,
}
```

---

## ParallaxSection

**File**: `src/components/animations/ParallaxSection.jsx`  
**Purpose**: Vertical parallax scroll offset on children.

```js
ParallaxSection.propTypes = {
  children: PropTypes.node.isRequired,
  offset:   PropTypes.number,   // 0–1 fraction of scroll distance, default 0.2
}

ParallaxSection.defaultProps = {
  offset: 0.2,
}
```

**Behavior contract**: No-op when `prefers-reduced-motion` is active. No-op on mobile (≤767px) to prevent performance issues.

---

## SectionDivider

**File**: `src/components/layout/SectionDivider.jsx`  
**Purpose**: SVG shape divider between sections.

```js
SectionDivider.propTypes = {
  variant:   PropTypes.oneOf(['diagonal', 'wave', 'curve']),
  fillColor: PropTypes.string,   // Tailwind class or CSS color, default 'fill-white'
  flipX:     PropTypes.bool,     // mirror horizontally
  flipY:     PropTypes.bool,     // mirror vertically (useful for bottom dividers)
}

SectionDivider.defaultProps = {
  variant:   'curve',
  fillColor: 'fill-white',
  flipX:     false,
  flipY:     false,
}
```
