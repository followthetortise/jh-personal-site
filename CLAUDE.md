# Jason Humboldt — Personal Site

## Overview
Minimal dark-themed personal homebase. Intellectual, curious, human, playful.

## Tech Stack
- **Framework:** Astro (static site)
- **Styling:** Tailwind CSS
- **Hosting:** Vercel or Netlify
- **Content:** Markdown files
- **Book covers:** Open Library API

## Color Palette

| Role | Hex |
|------|-----|
| Background | `#1a1a1a` |
| Text | `#e0e0e0` |
| Primary accent (gold) | `#e5a91a` |
| Secondary accent (teal) | `#26c6da` |
| Tertiary (green) | `#4caf50` |
| Warning (coral) | `#ff6b6b` |

## Pages (V1)

1. **Home** — Photo, short bio, "Currently in: [Location]", social links, currently reading, latest posts
2. **Writing** — Blog posts with date + title list, tag filters later
3. **Books** — Cover grid, category filters, links to my notes/reviews
4. **Now** — What I'm focused on currently (à la Derek Sivers)
5. **About** — Longer bio, interests, contact

## Homepage Structure

```
[Nav: Home / Writing / Books / Now / About]

[Photo - cutout/sticker style]

Hi, I'm Jason.
[One-liner tagline]

📍 Currently in: [City, Country]

[Social icons: YouTube, X, Instagram, etc.]

---

📚 Currently Reading
[Book cover] [Title] [progress bar]

---

✏️ Latest Writing
• [Post title] — [date]
• [Post title] — [date]

---

[Minimal newsletter signup]
```

## Books Section

- Cover images in grid (Open Library API: `https://covers.openlibrary.org/b/isbn/{ISBN}-M.jpg`)
- Category filter pills (Fiction, Business, Philosophy, etc.)
- Status: Reading / Read / Want to Read
- Click cover → my notes/review page
- Progress bar for currently reading

## Blog Post Formatting

- Gold blockquotes (left border, italic)
- Green inline highlights for key phrases
- Teal links
- "Key Takeaways" boxes with colored bullets
- Coral callout boxes for warnings/notes
- Changelog at bottom (date + update note)
- Metadata: created date, updated date, reading time

## Design Notes

- Dark mode by default
- Clean sans-serif typography
- Cutout/sticker style photo (no background)
- Minimal, not over-designed
- Personality through small details, not clutter

## Later Features (V2+)

- Dark/light/party mode toggle
- Now page archive
- TIL / micro-posts section
- Easter eggs (Konami code, whale animation, moon phase)
- Photo hover effect (smile widens)
- Projects showcase
- Frictionless posting via form/API

## Reference Sites

- martinrue.com (closest match — dark, books, now page)
- shloked.com (reading list, tag filters)
- laurieherault.com (blog formatting, colors)
- jvns.ca (TIL section, zine style)

---

*Build iteratively. Start with homepage, then add pages one by one.*
