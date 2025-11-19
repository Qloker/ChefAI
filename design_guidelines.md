# Design Guidelines: AI Recipe Generator

## Design Approach

**Reference-Based Strategy**: Draw inspiration from modern recipe platforms (Tasty, Yummly) combined with contemporary AI chat interfaces (ChatGPT, Claude). The design balances visual appetite appeal with functional clarity, emphasizing food imagery while maintaining clean, scannable layouts for recipe data.

**Core Principles**:
- Food-first visual hierarchy with generous image displays
- Conversational, approachable chat interface
- Clear information architecture for complex recipe data
- Seamless transition between chat creation and library browsing

---

## Typography

**Font Stack**:
- **Primary**: 'Inter' or 'Plus Jakarta Sans' (clean, modern, excellent readability)
- **Accent**: 'Playfair Display' or 'Merriweather' for recipe titles (adds sophistication)

**Type Scale**:
- Hero/Recipe Title: text-4xl to text-5xl, font-bold (accent font)
- Section Headers: text-2xl to text-3xl, font-semibold
- Body/Instructions: text-base to text-lg, leading-relaxed
- Metadata (time, servings): text-sm, font-medium
- Chat messages: text-base, leading-normal
- Tags: text-xs to text-sm, font-medium, uppercase tracking-wide

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Tight spacing (ingredients lists): space-y-2, gap-2
- Standard spacing (recipe sections): space-y-6, gap-6
- Generous spacing (between major sections): space-y-12 to space-y-20

**Grid System**:
- Recipe cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Chat + Preview: lg:grid-cols-2 (50/50 split on desktop, stacked mobile)
- Ingredient columns: grid-cols-2 gap-4 (for long lists)

**Container Widths**:
- Chat interface: max-w-4xl
- Recipe library: max-w-7xl
- Recipe detail view: max-w-5xl
- Text content: max-w-prose

---

## Component Library

### Navigation
- Fixed top navigation with logo, language toggle, "My Recipes" and "Favorites" links
- Mobile: Hamburger menu with slide-out drawer
- Sticky position on scroll with subtle shadow

### Chat Interface (Primary Input)
- Full-width chat container with message thread
- User messages: Aligned right, rounded-2xl bubble, max-w-2xl
- System/AI responses: Aligned left, rounded-2xl bubble, max-w-2xl
- Input area: Fixed bottom with file upload button (image icon), text input, send button
- Image preview thumbnails within chat messages when uploaded
- Loading states: Animated typing indicator (three bouncing dots)
- Chat message spacing: space-y-4

### Recipe Cards (Library View)
- Aspect ratio 4:3 image at top with rounded-t-2xl
- Overlay gradient on hover with "View Recipe" button
- Content area: p-6 with recipe title, brief description (truncated), time/servings icons
- Tags: Horizontal scroll flex-wrap gap-2 with small pill badges
- "Add to Favorites" heart icon (top-right corner of image, absolute positioning)
- Card shadow: shadow-md hover:shadow-xl transition

### Recipe Detail View
- Large hero image: Full-width, aspect-video or h-96 with object-cover
- Title overlay on image with text-shadow for legibility
- Two-column layout (desktop): Left - ingredients with checkboxes, Right - numbered steps
- Metadata bar below hero: Time, servings, difficulty badges in a flex row gap-4
- Tags section: Horizontal flex-wrap gap-2
- "Add to Favorites" and "Share" action buttons

### Filters & Search
- Sticky filter bar with search input, tag buttons (multi-select), sort dropdown
- Active filters shown as dismissible pills
- Filter drawer (mobile): Slide-in from left with close button

### Forms (Auth Mock)
- Centered card layout max-w-md with shadow-xl
- Input fields: Full-width with focus:ring-2, rounded-lg, p-4
- Submit button: w-full, rounded-lg, py-3, font-semibold

### Tags/Badges
- Rounded-full px-4 py-1.5
- Subtle border, hover state with slight scale transform
- Icon + text for dietary tags (leaf for vegan, etc.)

### Empty States
- Centered illustrations or icons with helpful text
- "Start chatting to create your first recipe" for empty library
- "No favorites yet" with suggestion to browse

---

## Images

**Hero Section**: None (chat-first interface)

**Recipe Images**:
- Primary source: AI-generated via DALL-E (1024x1024)
- User-uploaded images: Displayed in recipe detail
- Library cards: Cropped to 4:3 aspect ratio, object-cover
- Detail view: Full-width hero, maintain aspect ratio
- Fallback: Tasteful gradient placeholder with recipe name overlay

**Image Locations**:
- Chat messages: Inline thumbnails when user uploads
- Library grid: Top of each recipe card
- Recipe detail: Large hero image at top
- Ingredients: Optional small icons (optional, use sparingly)

**Image Treatment**:
- Rounded corners (rounded-xl for cards, rounded-2xl for detail hero)
- Subtle shadow or border for definition
- Lazy loading for performance

---

## Animations

**Minimal Approach**:
- Chat message fade-in: Smooth entry for new messages
- Card hover: Scale-105 transform on recipe cards
- Button states: Default hover/active transitions
- Filter toggle: Smooth height collapse/expand
- No elaborate scroll-driven or complex animations

---

## Responsive Behavior

**Breakpoints**:
- Mobile (base): Single column, stacked chat, full-width cards
- Tablet (md): 2-column recipe grid, side-by-side chat preview
- Desktop (lg): 3-column recipe grid, enhanced spacing

**Mobile Optimizations**:
- Bottom-fixed chat input with safe-area-inset
- Touch-friendly tap targets (min h-12)
- Swipeable recipe cards (optional enhancement)
- Collapsible filter sections

---

## Key UX Patterns

**Chat Flow**: User enters request → AI typing indicator → Recipe preview appears → "Save Recipe" or "Try Again" options

**Library Flow**: Browse grid → Click card → Full recipe detail → Add to favorites or return to library

**Localization**: Language toggle in header switches all UI text and converts measurement units (metric/imperial)