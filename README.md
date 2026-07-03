# Bongani Ntshumayelo — SOC Portfolio

## Structure
```
/index.html
/css/style.css
/js/script.js
/assets/images/
/assets/icons/
/assets/sounds/
/assets/resume/resume.pdf   <- add your real resume here
```

## Before you deploy — 3 things to fill in

1. **Resume**: Drop your real CV at `assets/resume/resume.pdf`. The Resume
   section, Download CV buttons, and the terminal's `cat resume` command
   all point to this file. Until it's there, the viewer shows a fallback
   message instead of breaking.

2. **LinkedIn URL**: In `index.html`, search for `id="linkedin-link"` and
   `id="contact-linkedin"` — both currently have a placeholder `href="#"`.
   Replace with your actual profile URL.

3. **Email**: Search for `contact@example.com` in `index.html` and swap in
   your real address (also update the `mailto:` link).

## Contact form
The form currently shows a status message on submit but doesn't send
anywhere — there's no backend. To make it functional, wire it to a service
like Formspree, EmailJS, or your own endpoint, and update the `submit`
handler in `js/script.js` (`initContactForm`).

## Secret feature — Analyst Mode
- Click the `[BN]` logo 5 times, or
- Enter the Konami code (↑ ↑ ↓ ↓ ← → ← → b a)

Both open a fullscreen terminal. Type `help` for the command list.

## Sounds
The brief allows optional terminal sounds — none are wired up by default
(no placeholder audio was generated). Drop `.mp3`/`.wav` files into
`assets/sounds/` and hook them into the boot sequence in `js/script.js`
if you want that layer.

## Deploying
This is static HTML/CSS/JS — no build step. Drag the folder into Netlify,
GitHub Pages, or Vercel, or open `index.html` directly in a browser to
preview locally.
