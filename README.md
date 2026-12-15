# Mike Anthony B. Pacres — Personal E-Portfolio

A personal portfolio website built with **HTML**, **CSS**, and **JavaScript**. All of the content (name, skills, projects, and so on) is stored in one file, `data/portfolio.json`, and the page builds itself from that file.

> **Want to change something on the site?** Edit `data/portfolio.json`. You don't need to touch the HTML or JavaScript.

---

## Table of Contents

1. [Features](#features)
2. [Projects Shown on the Site](#projects-shown-on-the-site)
3. [Project Structure](#project-structure)
4. [How to Run It on Your Computer](#how-to-run-it-on-your-computer)
5. [How to Edit Your Content](#how-to-edit-your-content)
6. [Troubleshooting](#troubleshooting)
7. [Author & Links](#author--links)

---

## Features

| Feature | What it does |
| --- | --- |
| **Content from JSON** | Fills the hero, about, skills, projects, education, contact, and footer sections using `data/portfolio.json`. |
| **Project search & filter** | Search projects by keyword, or filter by technology (`All`, `HTML`, `CSS`, `JavaScript`, `JSON`). |
| **Dark & light mode** | Switch between two themes. Your choice is remembered using `localStorage`. |
| **Mobile menu** | A Menu button replaces the links on small screens. |
| **Active section highlight** | The nav link of the section you are viewing is underlined as you scroll. |
| **Back to top button** | Appears after you scroll down. |
| **Copy email** | One click copies the email address and shows a small "Email copied!" message. |
| **Loading & error messages** | Shows "Loading..." while the data loads, and an error with a **Retry** button if `data/portfolio.json` can't be loaded. |

---

## Projects Shown on the Site

These come from the `projects` list in `portfolio.json`:

- **Calculator**: a clean, easy-to-use calculator for everyday arithmetic, with clear input and reset controls.
- **Student Records Management Using JavaScript**: a beginner-friendly app to add, view, search, and manage student information.
- **Personal E-portfolio**: this website, loaded from JSON data to showcase my background, skills, projects, education, and contact links.

---

## Project Structure

```
portfolio/
├── index.html           ← Page layout (the empty "boxes" for each section)
├── css/
│   └── style.css        ← Colors, layout, spacing, and mobile styles
├── js/
│   └── script.js        ← Loads the JSON, builds each section, runs the buttons
├── data/
│   └── portfolio.json   ← ALL of your content lives here
└── images/
    ├── profile.jpg      ← Your profile photo
    ├── project1.jpg     ← Screenshot of Calculator
    ├── project2.jpg     ← Screenshot of Student Records Management
    └── project3.jpg     ← Screenshot of Personal E-portfolio
```

**How the files work together:**

1. `index.html` loads the page with empty sections.
2. `script.js` reads `portfolio.json`.
3. `script.js` fills the empty sections with your content.
4. `style.css` makes everything look good.

---

## How to Run It on Your Computer

`script.js` uses `fetch()` to read `data/portfolio.json`. Browsers block this if you just double-click `index.html` (a `file://` address), so you need to open the site through a small local server. Pick **one** of these options:

### Option 1: VS Code (easiest)

1. Install the **Live Server** extension.
2. Open the project folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server** (or click **Go Live** at the bottom right).

### Option 2: Python

1. Open a terminal in the project folder.
2. Run:
   ```bash
   python -m http.server
   ```
3. Open the address it shows, usually `http://localhost:8000`.

### Option 3: Node.js

1. Open a terminal in the project folder.
2. Run:
   ```bash
   npx serve
   ```
3. Open the address it shows.

---

## How to Edit Your Content

Open `data/portfolio.json` and change the text between the quotation marks.

| To change... | Edit this part of `portfolio.json` |
| --- | --- |
| Name, title, tagline, about text, interests | `personalInfo` |
| Skill categories and skills | `skills` |
| Projects (title, description, technologies, image, link) | `projects` |
| Schools and years | `education` |
| Email, Facebook, GitHub | `socialLinks` |
| Footer and copyright | `footer` |

**Tips:**

- Keep the commas and quotation marks exactly as they are. A missing comma will stop the page from loading.
- To add a project, copy one `{ ... }` block inside `projects`, paste it after a comma, and change the text.
- New technologies in a project's `technologies` list automatically get their own filter button.
- A project's `"link": "#"` means "no link yet", so no "View project" link will be shown.

---

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The page says "Unable to load portfolio data" | Run the site with a local server (see above) instead of opening the file directly. |
| The page is blank or stuck on "Loading..." | Check `portfolio.json` for a missing comma or quotation mark. Paste it into a JSON validator to find the error. |
| A picture doesn't show | Check that the file name in `portfolio.json` matches the file in `images/` exactly (including `.jpg`). |
| My changes don't appear | Refresh the page (`Ctrl + F5`, or `Cmd + Shift + R` on Mac). |

---

## Author & Links

- **Name:** Mike Anthony B. Pacres
- **School:** Caraga State University (BSIT)
- **Email:** mikepacres2007@gmail.com
- **Repository:** https://github.com/mikepacres/pacres-mikeanthony-portfolio.git