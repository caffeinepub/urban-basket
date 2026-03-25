# Urban Basket

## Current State
App.tsx contains a monolithic single-page site. Products section (`ProductsSection`) shows all products by default (activeCategory = "All") with a scroll-based grid. CategoryChips bar lets users filter, but on load the full PRODUCTS array (16 items) is shown. There are 16 products total across 5 categories (4 Grocery, 3 Snacks, 4 Beverages, 3 Personal Care, 2 Household), which is too few.

## Requested Changes (Diff)

### Add
- Expand product data: 8–12 products per category (total ~50 products)
- Featured products list (6 hand-picked items shown on default/no-category-selected state)
- `FeaturedProductsSection` component shown when no category is active
- Smooth CSS fade/slide transition when switching categories (opacity + translateY animation)
- `null` initial `activeCategory` state to trigger featured view on load
- "Browse All [Category]" CTA when featured view is shown

### Modify
- `activeCategory` initial state: `"All"` → `null` (no selection on load)
- `CATEGORIES` array: remove `"All"` entry (replace with a "Browse All" or no-filter concept)
- `CategoryChips`: add support for `null` active (no chip highlighted), remove "All" chip, or change "All" to mean "clear selection"
- `ProductsSection`: when `activeCategory` is null, show nothing (or defer to FeaturedSection); when a category is selected show only that category's products
- Product grid transitions: add CSS keyframe animation for products entering/leaving on category switch
- PRODUCTS data array: expand to 8-12 items per category using realistic Indian packaged product names

### Remove
- Default "All" category display that shows all products on homepage load
- The "All" category chip (or repurpose it as a back/clear button)

## Implementation Plan
1. Expand PRODUCTS array to ~50 items (8-12 per category) with realistic names, prices, units; reuse existing image paths for new items (same category products can reuse similar image references)
2. Change activeCategory state to `string | null`, default `null`
3. On null state: show FeaturedProductsSection (6 featured items from PRODUCTS marked as featured, or first 6 from various categories)
4. CategoryChips: remove "All", highlight active, clicking active category again deselects (returns to featured view)
5. ProductsSection: filter by activeCategory, animate product grid in with a fade-slide transition on category change using a key prop to trigger remount/animation
6. Add CSS keyframe `categoryEnter` for product grid animation
7. Keep all other sections (Hero, HowItWorks, WhyChooseUs, CTA, Footer) unchanged
