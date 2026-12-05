# 🌟 Personal Portfolio

> My personal portfolio website: who I am, what I do and the projects I have built.

**Live site:** https://ahmedashraf792002.github.io/Personal-Portfolio/

## Overview

A static, single-page portfolio for Ahmed Ashraf, AI Engineer and Data Scientist (Agentic AI, Generative AI, RAG and LLM applications). It is hosted on GitHub Pages and needs no build step or backend.

## Sections

- **Hero:** name, role and a typing animation over an animated neural-network canvas background.
- **About:** short introduction and education.
- **Expertise:** skills and tools.
- **Experience:** internships and training.
- **Projects:** filterable by category: Machine Learning, Deep Learning, Computer Vision, NLP, AutoEncoders, GANs, Generative AI, Data Analysis and the graduation project. Each card links to its repository.
- **Light and dark theme** toggle (remembered in the browser).

## Tech stack

HTML, CSS and vanilla JavaScript (canvas particle animation, theme toggle with `localStorage`). No frameworks.

## Project structure

```text
index.html      page content
css/style.css   styles and themes
js/script.js    animations, project filters, theme toggle
assets/         images and favicon
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

---

Made by Ahmed Ashraf.
