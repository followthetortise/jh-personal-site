---
title: "You can git stash specific files"
publishDate: 2026-01-11
tags: ["git", "dev-tools"]
---

I always thought `git stash` was all-or-nothing. Turns out you can stash specific files:

```bash
git stash push -m "stash message" path/to/file.js
```

You can even stash multiple specific files:

```bash
git stash push -m "WIP: auth changes" src/auth.js src/utils/token.js
```

This is super useful when you're mid-feature but need to quickly switch context without stashing everything.
