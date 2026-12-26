# Pranisha Shrestha - Portfolio

My personal portfolio website. I'm a Computer Engineering student at Khwopa College of Engineering, building my skills in software, networking and cybersecurity.

The site brings together my projects, technical skills, education and training in one place. It also has a contact form that sends messages straight to my inbox.

## Sections

- **Hero**: a short introduction with my portrait and a downloadable CV
- **About**: who I am, what I'm interested in, and a few quick stats
- **Selected work**: projects, each linking to its source code or live site
- **Toolkit**: skills grouped into networks and systems, software development, and cybersecurity
- **Education and training**: timelines of my academic background, trainings and fellowships
- **Contact**: email (with one-click copy), LinkedIn, GitHub and a contact form

## Built with

- **React 19**: component-based UI
- **Vite 7**: development server and production build
- **Tailwind CSS v4**: utility-first styling, with a custom theme defined in CSS
- **FormSubmit**: delivers contact form messages by email, with no backend needed
- **Google Fonts**: Newsreader (serif) and DM Sans (sans-serif)

## Features

- Responsive layout for desktop, tablet and mobile, with a collapsible menu on small screens
- Fade-in animations as sections scroll into view, and the active section highlighted in the menu
- Animated illustrations on each project card, drawn with CSS
- A contact form that checks every field in the browser and has a hidden honeypot field to catch spam bots
- Animations turn off for visitors who have reduced motion enabled
- All site content kept in one file (`src/data.js`), separate from the layout code

## Project structure

```
├── index.html            # HTML entry: page title, meta tags, fonts
├── public/               # static files: CV, portrait, favicon
└── src/
    ├── main.jsx          # React entry point
    ├── App.jsx           # assembles the page sections
    ├── data.js           # all site content: profile, projects, skills, timeline
    ├── index.css         # Tailwind import and theme (colours, fonts, animations)
    └── components/       # one component per section, plus shared UI and icons
```

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
```

## Contact

- Email: pranisha.shrestha14@gmail.com
- LinkedIn: [linkedin.com/in/pranisha-shrestha15](https://www.linkedin.com/in/pranisha-shrestha15/)
- GitHub: [github.com/Pranisha05](https://github.com/Pranisha05)
