# 🏜️ Visit Moroccan Desert

A modern, multilingual single-page travel website built with **Angular 18** that showcases desert destinations in Morocco and allows visitors to book trips directly through a contact form.

---

## ✨ Features

- **Hero Section** – Full-screen cinematic background introducing the Moroccan desert experience.
- **Destinations** – Three curated desert packages with image sliders, prices, and expandable descriptions:
  - 🟡 **Merzouga** (Erg Chebbi dunes) – €150 / 2 Days 1 Night
  - 🟠 **Zagora** (Draa Valley oasis) – €120 / 2 Days 1 Night
  - 🔵 **Agafay** (Rocky desert near Marrakech) – €90 / 1 Day Trip
- **Contact / Booking Form** – Powered by [Web3Forms](https://web3forms.com) for serverless form submission.
- **Multilingual Support** – Full translations available in 🇬🇧 English, 🇫🇷 French, and 🇸🇦 Arabic (with RTL layout).
- **Responsive Design** – Optimized for desktop and mobile devices.
- **Smooth Animations** – Fade-in-up animations on scroll for all major sections.

---

## 🛠️ Tech Stack

| Technology | Version |
|---|---|
| [Angular](https://angular.dev) | 18.x |
| TypeScript | 5.5.x |
| SCSS | — |
| Angular CLI | 18.2.x |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [Angular CLI](https://angular.dev/tools/cli) – install globally with:
  ```bash
  npm install -g @angular/cli
  ```

### Installation

```bash
# Clone the repository
git clone https://github.com/omarzandag/visit_moroccan_desert.git
cd visit_moroccan_desert

# Install dependencies
npm install
```

### Development Server

```bash
npm start
# or
ng serve
```

Navigate to `http://localhost:4200/`. The app will automatically reload when you edit source files.

### Production Build

```bash
npm run build
```

Build artifacts are placed in the `dist/` directory.

### Running Unit Tests

```bash
npm test
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── header/          # Navigation bar with language switcher
│   │   ├── footer/          # Site footer
│   │   ├── pipes/
│   │   │   └── translate.pipe.ts   # Custom translation pipe
│   │   └── services/
│   │       └── translation.service.ts  # EN / FR / AR translations & RTL support
│   └── features/
│       ├── hero/            # Hero / landing section
│       ├── destinations/    # Desert packages grid with image sliders
│       └── contact/         # Booking inquiry form
├── styles.scss              # Global styles
└── index.html
public/
└── images/
    └── destinations/        # Hero background and destination photos
```

---

## 🌍 Multilingual Support

The app ships with a built-in translation service (no external i18n library required). Supported languages:

| Code | Language | Direction |
|------|----------|-----------|
| `EN` | English  | LTR       |
| `FR` | French   | LTR       |
| `AR` | Arabic   | RTL       |

Language can be switched from the navigation bar. The `TranslationService` uses Angular signals and automatically updates the page `dir` and `lang` attributes for full RTL support.

---

## 📸 Adding / Updating Images

Place your images in `public/images/destinations/` and reference them in `destinations.component.ts`. To download the current set of images, a helper script is included:

```bash
node download_images.js
```

---

## 📬 Contact Form

The booking form submits to [Web3Forms](https://web3forms.com). To use your own endpoint, replace the `access_key` value in `contact.component.html`:

```html
<input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE">
```

---

## 📄 License

This project is open-source. Feel free to use and adapt it for your own travel or tourism website.
