# mtang4.github.io

My personal website, a single static page built with HTML, CSS and a bit of JavaScript. It's hosted on GitHub Pages.

## Structure

```
├── index.html       # Page content: header, hero, About, Experience, Projects, Education, Contact
├── css/styles.css   # All styling; colors, font sizes and spacing live in :root
├── js/script.js     # Typing animation, scroll reveal, light/dark switch
└── images/          # Profile photo
```

## Running locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Editing

- **Bio and contact:** Edit the `#about` and `#contact` sections of `index.html`.
- **Projects, experience, education:** Each entry is one `<li class="project">` in `.project-list`. Copy a row to add more.
- **Typing roles:** Edit the `roles` array at the top of `js/script.js`.
