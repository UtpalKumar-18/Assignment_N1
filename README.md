# N. Nanditha — Portfolio Website (Programming Assignment 1)

A premium, professional, responsive **multi-page personal portfolio website** for
**N. Nanditha**, Computer Science and Engineering student (3rd Year, 5th Semester, CGPA 9.31),
Bengaluru, Karnataka, India.

Built as a **traditional HTML project** — no frameworks, no build step.

---

## ✨ Project Description

A 4-page static website with a consistent midnight-blue + royal-blue theme:

| Page | File | Contents |
|------|------|----------|
| Home | `index.html` | Split-screen hero with photo, About Me, Academic Highlights, Technical Expertise, Education Timeline, Certifications, Explore cards, Final CTA |
| Resume | `resume.html` | Professional two-column resume with a **Print / Download (A4 PDF)** button |
| Bio-data | `biodata.html` | Personal details, academic details, hobbies, languages — in elegant icon cards |
| Contact | `contact.html` | Email (`mailto:`), Phone (`tel:`), Location, LinkedIn & GitHub cards |

All four pages share **one stylesheet** (`css/style.css`) and **one script** (`js/script.js`).

## 🛠 Technologies Used

- **HTML5** — semantic structure on all 4 pages
- **CSS3** — custom properties, gradients, grid/flexbox, animations, responsive breakpoints, `@media print` A4 stylesheet
- **JavaScript (vanilla)** — IntersectionObserver scroll reveals, count-up animation, parallax, event handling
- **jQuery 3.7.1 (CDN)** — DOM ready, mobile menu toggle, active-nav highlighting, smooth scrolling, back-to-top, `window.print()`
- **Font Awesome 6 (CDN)** — icons
- **Google Fonts** — Poppins + Playfair Display
- **Docker + nginx (alpine)** — production deployment on Render

> No React / Angular / Vue / TypeScript / Vite / Next.js — plain HTML/CSS/JS/jQuery only.

## 📁 Folder Structure

```
nanditha-portfolio/
│
├── index.html          # Home
├── resume.html         # Resume (printable A4)
├── biodata.html        # Bio-data
├── contact.html        # Contact
│
├── css/
│   └── style.css       # shared stylesheet (all pages)
│
├── js/
│   └── script.js       # shared jQuery + vanilla JS (all pages)
│
├── images/
│   └── profile.jpg     # original photograph of N. Nanditha (used on Home hero + Resume header)
│
├── Dockerfile          # nginx:alpine image, port 10000
├── nginx.conf          # server config listening on 10000
├── .dockerignore
└── README.md
```

## 🖼 The Photograph

> ⚠️ **Action required:** `images/profile.jpg` must contain the **original uploaded photograph** of N. Nanditha.
> If the file is empty/placeholder, save the attached original photo with exactly this name and path:
> `images/profile.jpg` — no code changes are needed afterwards (all pages reference this path and the
> Dockerfile copies `images/` automatically). Never substitute a stock or AI-generated image.
Every page references it with the relative path `images/profile.jpg`:

- Home hero (right side, large circular frame with royal-blue border + glow)
- Resume header (small circular version)

The `Dockerfile` copies the whole `images/` folder into the container, so the photo
works both locally and after Render deployment with no extra steps.

## 💻 Run Locally (VS Code Live Server)

1. Open the project folder in **VS Code**.
2. Install the **Live Server** extension (ritwickdey.LiveServer).
3. Right-click `index.html` → **"Open with Live Server"**.
4. The site opens at `http://127.0.0.1:5500/index.html` (or `http://localhost:5500`).
5. Navigate between **Home / Resume / Bio-data / Contact** using the navbar.

### Alternative: any static server

```bash
# Python 3
python -m http.server 8080
# then open http://localhost:8080

# or Node
npx serve .
```

## 🐳 Docker — Build & Run

```bash
# Build the image
docker build -t nanditha-portfolio .

# Run the container, mapping port 10000
docker run -p 10000:10000 nanditha-portfolio
```

Open: **http://localhost:10000**

Verify all four pages load with styling, scripts and the photo:

- http://localhost:10000/index.html
- http://localhost:10000/resume.html
- http://localhost:10000/biodata.html
- http://localhost:10000/contact.html

Stop the container with `Ctrl+C` (or `docker stop <container-id>`).

## 🚀 Deploy on Render (Docker Web Service)

1. **Create a GitHub repository** (e.g. `nanditha-portfolio`) and upload the **complete project folder**
   (all 4 HTML files, `css/`, `js/`, `images/` with `profile.jpg`, `Dockerfile`, `nginx.conf`,
   `.dockerignore`, `README.md`) — commit and push.
2. Go to **https://render.com** → sign in → **New +** → **Web Service**.
3. **Connect your GitHub repository** (authorize Render, select the repo).
4. Configure the service:
   - **Name:** `nanditha-portfolio`
   - **Region:** choose closest to you
   - **Runtime:** **Docker**
   - **Dockerfile path:** `./Dockerfile` (default)
   - **Port:** Render injects `PORT` (default **10000**) — our nginx listens on 10000 ✅
5. Click **Create Web Service** / **Deploy**.
6. Wait for the build to finish — Render runs `docker build` automatically (no separate
   frontend build command is required; it's a pure static site).
7. Open the generated **Render URL** (e.g. `https://nanditha-portfolio.onrender.com`).
8. Verify all four pages, the photo, CSS, JS and the print button.

> Note: on Render's free tier the service sleeps after inactivity — the first request
> may take a few seconds to wake up.

## 🖨 Resume — Print / Save as PDF

On `resume.html`, click **PRINT / DOWNLOAD RESUME**. The page uses a dedicated
`@media print` stylesheet (in `css/style.css`):

- navigation, footer, buttons and decorations are hidden
- white background with dark, readable text
- `@page { size: A4; margin: 12mm; }` for professional A4 margins
- sections are kept from breaking across pages
- in the browser's print dialog choose **"Save as PDF"** to download the resume.

## ✏️ Editable Placeholders

The following are intentionally left editable (marked with dashed underlines and
`<!-- EDIT: ... -->` comments in the HTML) — replace them with real information
when available; nothing personal was invented:

- College name (BE institution) — `[Your College Name]`
- AWS certification/learning detail — only add a **verified** title
- Resume "Projects" section — add real projects (title, description, technologies)
- Resume "Additional Information" — add real strengths/achievements

## 📧 Contact Details Used

- Email: nandithasingh72@gmail.com (`mailto:` link)
- Phone: +91 7892934472 (`tel:` link)
- Location: Bengaluru, Karnataka, India
- LinkedIn: https://www.linkedin.com/in/nanditha-singh-0a8a33320/
- GitHub: https://github.com/nandithasingh22

## 📜 License

Personal/educational project — Programming Assignment 1.
