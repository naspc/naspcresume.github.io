# Site redesign checklist

Source of truth: `NassirPCresume.pdf`, `NassirPCCoverLetter.pdf`, `Portfolio Concepts-selection.pdf`.

## Content
- [x] Hero: name, one-line pitch, photo (polaroid card)
- [x] Download buttons: Resume PDF and Cover Letter PDF (both files in `assets/`)
- [x] GitHub (https://github.com/naspc) and LinkedIn links next to the download buttons
- [x] Brief cover letter excerpts next to the buttons/photo ("Dear hiring team")
- [x] Experience, cleaned up and less crowded, updated to resume:
  - [x] WRTH, Lead Full Stack Engineer, 04/2026 - Present, Remote
  - [x] Transcribbit, Full Stack & QA Engineer, 07/2024 - 11/2025, Corvallis
  - [x] Panasonic, Software Engineer I, 01/2023 - 12/2023, Beaverton (MECOP)
- [x] Projects, each with a one-line description:
  - [x] Azer: The Path of Salvation (Unity / C#, public repo)
  - [x] CheapShark / SteamSaver deals app (Kotlin / Android, private repo)
  - [x] Habit Tracker (Python / CustomTkinter, private repo)
  - [x] WRTH Auction mention: full stack work, became part of the WRTH tech stack, links to https://auction.wrth.it
  - [x] Thai Chili Restaurant site (from resume)
- [x] Education: OSU BS Computer Science 06/2026, GPA 3.8, Dean's List 2024 & 2025, clubs
- [x] Skills section filled out and expanded (languages, frontend, backend, cloud/tools, practices)
- [x] Contact: email CTA, GitHub, LinkedIn

## Look and feel
- [x] Retro style from the concept PDF (cream, thick outlines, hard offset shadows, arcade copy)
- [x] WRTH brand colors (ink #161817, gold #d1af6b, red #b13c33, gold tint #f5f0e6)
- [x] Colorway switcher (WRTH retro, Arcade, Classic teal from the old site, Vault dark)
- [x] Clean hover animation on every interactive element
- [x] Scroll reveal, hero entrance, card tilt/flip, marquee; no scroll listeners, transform/opacity only
- [x] `prefers-reduced-motion` respected
- [x] Responsive: mobile, tablet, desktop
- [x] No em-dashes in visible copy

## Quality
- [x] Every link returns 200 (LinkedIn blocks bots, check by hand)
- [x] Private repos are labeled, not linked to a 404
- [x] No console errors
- [x] Old template files (Bootstrap vendor, SCSS, gulp, old images/PDFs) removed
- [x] Nothing outside this repo touched
