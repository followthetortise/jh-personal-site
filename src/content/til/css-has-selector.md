---
title: "CSS :has() is a game changer"
publishDate: 2026-01-12
tags: ["css", "frontend"]
---

The `:has()` selector lets you style a parent based on its children. This was impossible in CSS before!

```css
/* Style a card differently if it contains an image */
.card:has(img) {
  padding: 0;
}

/* Style a form label when its input is focused */
label:has(+ input:focus) {
  color: blue;
}
```

Browser support is finally solid across all major browsers. No more JavaScript for these patterns!
