<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2de2ff,50:7c5cff,100:d946ef&height=230&section=header&text=Rakhibul%20Ahmed&fontSize=54&fontColor=ffffff&fontAlignY=36&animation=fadeIn&desc=Portfolio%20%E2%80%A2%20Programmer%20%E2%80%A2%20Web%20Designer&descSize=18&descAlignY=58" alt="Rakhibul Ahmed portfolio banner" width="100%">

<a href="https://github.com/imrakhibul/me">
  <img src="https://readme-typing-svg.demolab.com?font=Sora&weight=600&size=22&duration=3000&pause=900&color=2DE2FF&center=true&vCenter=true&width=520&height=40&lines=Programmer;Web+Designer;Developer;Available+for+freelancing" alt="Typing animation of roles">
</a>

<br>

![HTML5](https://img.shields.io/badge/HTML5-0b0820?style=for-the-badge&logo=html5&logoColor=2de2ff)
![CSS3](https://img.shields.io/badge/CSS3-0b0820?style=for-the-badge&logo=css3&logoColor=7c5cff)
![JavaScript](https://img.shields.io/badge/JavaScript-0b0820?style=for-the-badge&logo=javascript&logoColor=d946ef)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-0b0820?style=for-the-badge&logo=github&logoColor=ff5c8a)
![Dependencies](https://img.shields.io/badge/dependencies-zero-0b0820?style=for-the-badge&labelColor=0b0820&color=2de2ff)

**A dark, futuristic single-page portfolio with a living particle field, glowing gradients and smooth motion.**
Built with plain HTML, CSS and JavaScript. No frameworks, no build step.

[**Live site**](https://imrakhibul.github.io/me/) &nbsp;·&nbsp; [**Features**](#-features) &nbsp;·&nbsp; [**Run locally**](#-run-it-locally) &nbsp;·&nbsp; [**Deploy**](#-deploy-to-github-pages) &nbsp;·&nbsp; [**Customise**](#-make-it-yours) &nbsp;·&nbsp; [**Contact**](#-get-in-touch)

</div>

<br>

<!-- Add a screenshot or a short screen recording of your site here:
<p align="center"><img src="preview.png" alt="Portfolio preview" width="860"></p>
-->

## ✨ Features

| | |
|---|---|
| 🌌 **Interactive particle network** | A canvas constellation that reaches toward your cursor, with a soft glow that follows the mouse. |
| ⚡ **Boot sequence intro** | A short loading screen before the page powers on. |
| 🔤 **Scramble and glitch headline** | Your name decodes itself on load and glitches on hover. |
| ⌨️ **Typed roles** | Rotating titles (programmer, web designer, developer, freelancer) with a blinking caret. |
| 🪐 **Orbiting avatar** | Your photo inside counter-rotating gradient rings, floating chips and a 3D tilt. |
| 🃏 **Spotlight cards** | Glass cards that tilt in 3D, light up under the cursor and trace a spinning gradient border on hover. |
| 🧲 **Magnetic buttons** | Buttons that lean toward the pointer, with a light-sweep shine. |
| 🎞️ **Scroll effects** | Progress bar, blur-in section reveals, active-section nav highlighting and an endless stack marquee. |
| 📱 **Responsive** | Layout adapts from large desktops to small phones. |
| ♿ **Accessible** | Visible keyboard focus, semantic HTML and `prefers-reduced-motion` support that switches off animation. |

## 🛠️ Tech

- **HTML5**, **CSS3** (custom properties, `@property`, grid, `mask`, `backdrop-filter`) and **vanilla JavaScript** (Canvas API, IntersectionObserver)
- **Fonts:** [Syne](https://fonts.google.com/specimen/Syne) for headings and [Sora](https://fonts.google.com/specimen/Sora) for body text, loaded from Google Fonts
- No Bootstrap, jQuery or build tools

## 🎨 Palette

| Token | Colour | Hex |
|---|---|---|
| `--bg` | ![](https://img.shields.io/badge/-%20%20%20%20%20-05030f?style=flat-square) | `#05030f` |
| `--c1` cyan | ![](https://img.shields.io/badge/-%20%20%20%20%20-2de2ff?style=flat-square) | `#2de2ff` |
| `--c2` violet | ![](https://img.shields.io/badge/-%20%20%20%20%20-7c5cff?style=flat-square) | `#7c5cff` |
| `--c3` orchid | ![](https://img.shields.io/badge/-%20%20%20%20%20-d946ef?style=flat-square) | `#d946ef` |
| `--c4` rose | ![](https://img.shields.io/badge/-%20%20%20%20%20-ff5c8a?style=flat-square) | `#ff5c8a` |

## 📁 Project structure

```text
.
├── index.html          # Page markup and content
├── styles.css          # Design tokens, layout, animations
├── script.js           # Particles, scramble, typing, tilt, reveals
├── logo-img.png        # Profile photo
├── workplace.gif       # "Develop" card image
├── web-design.png      # "Design" card image
├── freelance-work.png  # "Freelance" card image
├── web-icon.ico        # Favicon
└── README.md
```

## 🚀 Run it locally

No install needed.

```bash
git clone https://github.com/imrakhibul/me.git
cd me
```

Then open `index.html` in your browser. For a local server with live reload, use any static server:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## 🌍 Deploy to GitHub Pages

1. Make sure `index.html` sits in the **root** of the repository.
2. Push to GitHub.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
5. Save. Your site goes live at `https://<username>.github.io/<repository>/` in a minute or two.

## 🧩 Make it yours

| What to change | Where |
|---|---|
| Name, page title, description | `index.html`: `<title>`, `<meta name="description">`, and the `<h1 id="name">` (update its `data-text` too) |
| Typed roles | `script.js`: the `roles` array |
| About text and images | `index.html`: the `.cards` section |
| Tech stack pills | `index.html`: the `<span>` items inside `#stack` |
| Email address | `index.html`: both `mailto:` links |
| Social links | `index.html`: the `.socials` block |
| Colours | `styles.css`: the `:root` block (`--c1` to `--c4`) |
| Fonts | The Google Fonts `<link>` in `index.html`, and `font` rules in `styles.css` |

## 🌐 Browser support

Works in current versions of Chrome, Edge, Safari and Firefox. The spinning gradient borders and rings rely on CSS `@property`; browsers without it fall back to static borders and everything else still works.

## 📬 Get in touch

I'm available for freelance projects. If you have something in mind, or just want to say hey:

<p>
  <a href="mailto:rakhibul677@yahoo.com"><img src="https://img.shields.io/badge/Email-0b0820?style=for-the-badge&logo=maildotru&logoColor=2de2ff" alt="Email"></a>
  <a href="https://www.github.com/imrakhibul/"><img src="https://img.shields.io/badge/GitHub-0b0820?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"></a>
  <a href="https://www.linkedin.com/in/imrakhibul/"><img src="https://img.shields.io/badge/LinkedIn-0b0820?style=for-the-badge&logo=linkedin&logoColor=7c5cff" alt="LinkedIn"></a>
  <a href="https://www.instagram.com/im_rakhibul_/"><img src="https://img.shields.io/badge/Instagram-0b0820?style=for-the-badge&logo=instagram&logoColor=d946ef" alt="Instagram"></a>
  <a href="https://www.twitter.com/im_rakhibul/"><img src="https://img.shields.io/badge/Twitter-0b0820?style=for-the-badge&logo=twitter&logoColor=2de2ff" alt="Twitter"></a>
  <a href="https://www.facebook.com/im.rakhibul/"><img src="https://img.shields.io/badge/Facebook-0b0820?style=for-the-badge&logo=facebook&logoColor=ff5c8a" alt="Facebook"></a>
</p>

## 📄 License

© 2026 Rakhibul Ahmed. All rights reserved. If you'd like to reuse parts of this design or code, please get in touch first.

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:d946ef,50:7c5cff,100:2de2ff&height=120&section=footer" alt="" width="100%">

<sub>Designed and developed by <a href="https://github.com/imrakhibul/">Rakhibul Ahmed</a></sub>

</div>
