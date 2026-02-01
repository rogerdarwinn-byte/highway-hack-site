## Project Summary
Landing page for "Highway Hack Instrutor Ivo", a study method for the Portuguese IMT driving theory exam (Código de Estrada). The site uses a conversion-focused design with social proof notifications, testimonials, and a carousel of student reviews. All Stripe integrations have been removed in favor of Digistore24.

## Tech Stack
- Next.js 15 (App Router)
- Tailwind CSS & Custom Inline CSS
- FontAwesome (icons)
- Facebook Pixel integration
- Digistore24 (Integrated via direct link)

## Architecture
- `src/app/page.tsx`: Core landing page with all logic, styles, and sections.
- `src/app/layout.tsx`: Root layout with metadata, Facebook Pixel, and Orchids Visual Edits integration.

## User Preferences
- Language: Portuguese.
- Theme: Dark with gold/green accents.
- Checkout: Digistore24 (managed via `CHECKOUT_URL` in `page.tsx`).
- Domain: `highwayhack-instrutorivo.store`.

## Project Guidelines
- No Stripe dependencies (removed for performance and simplicity).
- Visual Edits enabled (Turbopack loader and Messenger component).
- Optimized for mobile autoplay and conversion.

## Common Patterns
- Inline CSS in `page.tsx` for zero-CLS and fast loading.
- Native JS logic for carousels and FAQs.
