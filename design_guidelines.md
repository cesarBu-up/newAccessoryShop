# Design Guidelines: Accessories E-Shop

## Design Approach
**Reference-Based:** Drawing inspiration from Shopify and Etsy's refined product showcase patterns, combined with modern minimalist e-commerce aesthetics. Focus on product photography as the hero, clean typography, and generous whitespace to let accessories shine.

## Typography System
- **Headings:** Inter or Montserrat (500-700 weight)
  - Hero/H1: text-5xl to text-6xl
  - Section titles: text-3xl to text-4xl
  - Product names: text-xl font-medium
- **Body:** System font stack (text-base to text-lg)
- **Pricing:** Display in larger, bold text (text-2xl font-bold)
- **Buttons/CTAs:** text-sm to text-base, uppercase tracking-wide

## Layout & Spacing System
**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 md:py-24
- Card padding: p-4 to p-6
- Grid gaps: gap-6 to gap-8
- Container: max-w-7xl mx-auto px-4

## Page Structure

### Homepage
1. **Hero Section** (70vh)
   - Full-width lifestyle image featuring accessories in use
   - Centered overlay with blurred background button (CTA: "Shop Collection")
   - Headline + subheadline announcing brand/collection

2. **Featured Categories** (4-column grid on desktop, 2 on tablet, 1 on mobile)
   - Category cards with image + title overlay
   - Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-4

3. **Best Sellers Section**
   - Product grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
   - Product cards: Image (square aspect ratio), Name, Price, Quick add button
   - Hover: subtle scale transform

4. **Collection Showcase** (2-column split)
   - Large lifestyle image on left
   - Content on right: Headline, description, CTA button

5. **Social Proof**
   - 3-column testimonial grid
   - Customer photo, quote, name

6. **Newsletter + Footer**
   - Newsletter signup with email input + submit button
   - Footer navigation (4-column): Shop, Support, Company, Legal
   - Social icons + payment badges

### Product Listing Page
- Filter sidebar (left, 20% width, sticky)
- Product grid (right, 80% width, 3-column on desktop)
- Sort dropdown (top right)
- Breadcrumb navigation
- Applied filters as removable pills

### Product Detail Page
- 2-column layout (60/40 split)
- Left: Image gallery (large main image + thumbnail strip)
- Right: Product name, price, description, size/color selector (if applicable), quantity selector, add to cart button (prominent), trust badges below

### Shopping Cart (Slide-over panel)
- Fixed right-side drawer
- Cart items list with thumbnail, name, quantity controls, remove button
- Sticky footer: Subtotal + Checkout button

## Component Library

**Product Card**
- 1:1 aspect ratio image container
- Overlay "Quick View" on hover
- Product name (truncate-1)
- Price display
- Add to cart icon button (bottom right corner)

**Navigation Bar**
- Sticky header with logo (left), category links (center), search/cart/account icons (right)
- Transparent on hero, solid background on scroll

**Buttons**
- Primary CTA: Rounded (rounded-md), generous padding (px-8 py-3)
- Secondary: Outlined variant
- Blurred backgrounds for buttons on images

**Form Inputs**
- Rounded borders (rounded-lg)
- Visible focus states with ring
- Floating labels for text inputs

**Filters**
- Checkbox lists with custom styled checkboxes
- Accordion sections for filter categories
- Range slider for price filtering

## Images
- **Hero Image:** Wide lifestyle shot of styled accessories (jewelry, bags, watches in natural setting) - 1920x900px minimum
- **Category Images:** 800x800px lifestyle or flat-lay shots per category
- **Product Images:** 1000x1000px white or lifestyle backgrounds, multiple angles
- **Collection Showcase:** 1200x800px editorial-style lifestyle photography
- **Testimonial Photos:** 150x150px customer headshots

## Interactions
- Smooth page transitions
- Cart drawer slides in from right
- Product quick view modal
- Image zoom on product detail hover
- Minimal scroll-triggered animations (fade-in for sections only)

## Accessibility
- Consistent focus indicators across all interactive elements
- ARIA labels for icon buttons
- Keyboard navigation support for filters and cart
- Alt text for all product images