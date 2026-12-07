# Lemondrop Mods — Website Redesign

## 1. Objective

Redesign the existing Lemondrop Mods website to resemble a classic Tumblr-inspired Sims 4 creator blog.

The website should feel like an independent creator's personal corner of the internet, rather than a SaaS landing page, software dashboard, or generic AI-generated website.

The desired aesthetic is:
- Feminine, warm, and playful.
- Clean but personal.
- Inspired by classic Tumblr themes and Sims 4 custom content creator blogs.
- Intentionally designed without being overly polished or corporate.
- Easy to navigate and maintain as more mods and tools are published.

Before implementing changes, inspect the existing codebase, components, assets, routes, and styling conventions. Reuse existing infrastructure wherever appropriate.

## 2. Color Palette — Strawberry Lemonade

Use the following color palette consistently throughout the website:

| Color | Hex | Intended usage |
|---|---|---|
| Cream | `#FFF9F1` | Primary page background |
| Lemon yellow | `#FBE59A` | Thumbnail backgrounds and secondary accents |
| Strawberry pink | `#EAA4B7` | Navigation background and decorative accents |
| Muted rose | `#B65E79` | Links, secondary headings, and accents |
| Dark espresso | `#49383E` | Primary text and headings |

Define these colors as reusable CSS variables or theme tokens.

### Color rules

- Cream should be the dominant background color.
- Pink and yellow should complement the background rather than compete with each other.
- Dark espresso should replace the existing navy.
- Remove the existing bright cyan and green accents.
- Do not introduce additional accent colors unless necessary for functional states.
- Do not use gradients.
- Ensure text and interactive elements meet accessible contrast requirements. Use a darker variation of muted rose where necessary.

## 3. Overall Page Structure

Use a centered, constrained-width layout inspired by traditional personal blogs.

The desktop layout should follow this general structure:

```text
┌──────────────────────────────────────────────┐
│                                              │
│              🍋 lemondrop mods               │
│         mods & utilities for the sims 4      │
│                                              │
├──────────────────────────────────────────────┤
│     home  /  creations  /  updates  / about  │
├──────────────────────────────────────────────┤
│                                              │
│   SIDEBAR           MAIN CONTENT             │
│                                              │
│   Profile picture   Latest release           │
│                                              │
│   Sul sul! ♡        ┌─────────────────────┐  │
│                     │                     │  │
│   Introduction      │   Mod thumbnail     │  │
│                     │                     │  │
│   Social links      └─────────────────────┘  │
│                                              │
│   ───────────       Language Swap            │
│                     Description              │
│   Navigation        Open tool →              │
│                                              │
│   All creations     ───────────────────────  │
│   Gameplay mods                              │
│   Utilities         Future creations         │
│                                              │
├──────────────────────────────────────────────┤
│                  Footer                      │
└──────────────────────────────────────────────┘
```

### Layout specifications

- Maximum content width: approximately 1000–1100px.
- Center the entire layout horizontally.
- Sidebar width: approximately 230–260px.
- Main content should occupy the remaining width.
- Use a gap of approximately 32–48px between the sidebar and main content.
- Maintain comfortable spacing without excessive empty space.
- Avoid stretching content across the entire viewport.
- Do not wrap the entire page or individual sections in floating cards.

These dimensions are starting points and may be adjusted to fit the existing content.

## 4. Header

Replace the current dark navy branding card with a centered website header.

The header should contain:

- The existing lemon logo.
- The website name: **lemondrop mods**
- The subtitle: **mods & utilities for the sims 4**

Use lowercase typography for the branding to create a more casual, personal aesthetic.

The logo should complement the website name rather than dominate the header.

Do not create a large marketing-style hero section.

## 5. Navigation Bar

Place a horizontal navigation bar directly below the header.

### Visual styling

- Strawberry pink background (`#EAA4B7`).
- Dark espresso text (`#49383E`).
- Simple text-based navigation.
- Subtle separators between links.
- Minimal height and padding.
- Square or nearly square corners.
- Underline or subtle color change on hover.

Potential navigation items:

- Home
- Creations
- Updates
- About

Only include navigation items that have working destinations. Do not create placeholder pages or nonfunctional links solely to match the design reference.

Avoid pill-shaped navigation buttons, floating navigation containers, and excessive icons.

## 6. Creator Sidebar

Create a traditional blog-style sidebar on the left side of the page.

### Profile picture

- Preserve the existing pink-haired Sim profile picture.
- Do not replace or regenerate the image.
- Display it prominently near the top of the sidebar.
- Prefer a square image with minimal corner rounding.
- Remove the existing bright cyan outline.
- Do not add thick borders or colored offset shadows.

### Introduction

Use a small heading:

**Sul sul! ♡**

Follow it with a short, natural introduction:

"Welcome to Lemondrop Mods! I make mods and tools for The Sims 4."

Keep the introduction personal and concise. Do not add unnecessary lemon-related puns or generic marketing language.

### Social links

- Preserve the existing GitHub link.
- Display social links as simple text links.
- Additional social links should only be included if their actual URLs already exist.
- Avoid large circular icon buttons.

### Sidebar navigation

Below a subtle horizontal divider, include a small navigation section for browsing creations.

Potential categories:

- All creations
- Gameplay mods
- Utilities

Only display categories that are meaningful for the existing collection. Do not implement unnecessary filtering infrastructure or empty categories.

A subtle lemon-yellow background may be used for this section, but avoid making every sidebar element a separate card.

## 7. Main Content

The main content should resemble a creator's blog feed rather than a grid of software product cards.

### Section heading

Use a small heading such as:

**Latest release**

Use muted rose for the heading or its supporting accent.

### Creation entries

Each creation should follow this hierarchy:

1. Thumbnail or cover image.
2. Creation title.
3. Short description.
4. Primary action link.
5. Optional category or relevant metadata.
6. Subtle horizontal divider separating it from the next creation.

Do not place every creation inside a heavily bordered or rounded card.

Use spacing, typography, and horizontal dividers to establish hierarchy.

### Existing creation — Language Swap

Preserve the existing Language Swap tool and its functionality.

Suggested display content:

**Language Swap**

"Change your game's language directly in your browser. No uploads required."

**Open tool →**

Category: Utilities

Remove the existing "Live" badge and floating wrench icon. They make the creation resemble a software deployment rather than a Sims 4 creator's release.

### Thumbnail design

Restyle the existing Language Swap thumbnail to match the Strawberry Lemonade palette.

Suggested composition:

- Lemon-yellow background.
- Cream-colored central area.
- Dark espresso typography.
- Small muted rose branding text.
- Simple language-related typography, such as `Aa → Яя`.
- Minimal decoration.

Avoid generic vector illustrations, floating background circles, oversized icons, gradients, and unnecessary visual effects.

Future creation thumbnails should follow a consistent visual identity while allowing individual mods to have their own imagery.

Prefer authentic Sims 4 screenshots when appropriate.

## 8. Typography

Use the following font combination:

- **Fraunces:** Website branding, section headings, and creation titles.
- **DM Sans:** Body text, navigation, descriptions, and metadata.

Include appropriate fallback fonts.

### Suggested typography scale

| Element | Size |
|---|---|
| Website title | 36–44px |
| Creation title | 24–28px |
| Section heading | 18–22px |
| Sidebar heading | 18–20px |
| Body text | 15–16px |
| Navigation | 14–15px |
| Metadata | 12–13px |

Use typography to establish visual hierarchy rather than relying on colored containers.

Avoid excessive font weights, oversized headings, excessive uppercase text, and unnecessary letter spacing.

## 9. Borders, Shadows, and Shapes

Remove the existing neo-brutalist styling.

Specifically remove:

- Thick dark borders.
- Bright colored offset shadows.
- Large rounded card containers.
- Decorative floating icons.
- Excessive badges.
- Unnecessary circular buttons.

Instead, use:

- Thin, subtle dividers.
- Minimal corner rounding.
- Flat backgrounds.
- Natural spacing between elements.
- Simple text links.

Most elements should not require shadows.

## 10. Footer

Replace the existing large dark navy footer with a compact footer that blends into the cream page background.

Separate it from the main content with a thin pink divider.

Preserve:

- The existing GitHub link.
- The existing Electronic Arts and Maxis disclaimer.

Use smaller, readable typography and muted colors with sufficient contrast.

The footer should not visually dominate the page.

## 11. Responsive Design

The website must remain usable on desktop, tablet, and mobile.

On desktop:
- Use the two-column sidebar and content layout.

On mobile:
- Stack the sidebar and main content vertically.
- Keep the creator introduction compact so users can quickly reach the creations.
- Ensure thumbnails scale proportionally.
- Allow navigation to wrap naturally when necessary.
- Avoid horizontal scrolling.
- Maintain comfortable touch targets and readable text.

Do not simply shrink the desktop layout to fit smaller screens.

## 12. Avoid AI-Generated Design Patterns

Explicitly avoid the following:

- Generic SaaS landing page layouts.
- Oversized marketing hero sections.
- Bento grids.
- Glassmorphism.
- Gradients and glowing effects.
- Excessive rounded cards.
- Pill-shaped buttons and badges.
- Decorative floating shapes.
- Excessive icons.
- Unnecessary animations.
- Repetitive card-based sections.
- Excessive whitespace.
- Generic marketing copy.
- Forced lemon-themed puns.
- Fake statistics, testimonials, or announcements.
- Unnecessary calls to action.

Do not add visual elements simply to fill empty space. The website currently has a small collection of creations, and its layout should accommodate that naturally.

## 13. Functionality and Implementation Constraints

This is primarily a visual and structural redesign.

- Preserve all existing functionality.
- Preserve existing routes and working links.
- Preserve the Language Swap tool's behavior.
- Preserve existing privacy and data-handling behavior.
- Preserve the existing lemon logo and creator profile picture.
- Do not modify unrelated application logic.
- Do not introduce unnecessary dependencies.
- Do not migrate frameworks.
- Do not add backend services.
- Do not fabricate mod compatibility information, release dates, or version numbers.
- Reuse existing components where appropriate.
- Keep styling reusable and maintainable.
- Ensure future creations can be added without redesigning the homepage.

Maintain semantic HTML, keyboard navigation, accessible focus states, image alt text, and sufficient color contrast.

## 14. Implementation Process

1. Inspect the existing project structure and styling.
2. Identify the components and files that need modification.
3. Establish reusable color and typography tokens.
4. Restructure the homepage.
5. Restyle the header and navigation.
6. Redesign the creator sidebar.
7. Redesign the creation feed and Language Swap thumbnail.
8. Restyle the footer.
9. Implement responsive behavior.
10. Run existing tests, linting, and build checks.
11. Verify that existing functionality remains intact.

If browser preview capabilities are available, inspect the resulting website at desktop and mobile viewport sizes.

Do not make unrelated changes.

## 15. Acceptance Criteria

The redesign is complete when:

- The website resembles a personal Sims 4 creator blog.
- The Strawberry Lemonade palette is applied consistently.
- The existing creator identity and assets are preserved.
- The header is separate from the creator sidebar.
- The navigation is simple and functional.
- Creations are presented in a blog-style feed.
- The old cyan, green, and navy visual identity is removed from the homepage.
- Heavy borders and colored offset shadows are removed.
- The Language Swap tool remains fully functional.
- The website works on desktop and mobile.
- No unnecessary placeholder content or functionality has been introduced.
- Existing build and test checks pass.

After implementation, summarize the files changed, the design decisions made, the checks performed, and any remaining issues.

## Final Design Principle

Lemondrop Mods should look like a website lovingly maintained by an individual Sims 4 modder, not a company selling a software product.

Prioritize personality, simplicity, usability, and consistency over visual complexity.