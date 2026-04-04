<div align="center">

# 🏜️ Visit Moroccan Desert

**An immersive travel web application to explore and book authentic Moroccan desert experiences.**

[![Angular](https://img.shields.io/badge/Angular-18-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![SCSS](https://img.shields.io/badge/SCSS-Styled-CC6699?style=for-the-badge&logo=sass&logoColor=white)](https://sass-lang.com)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

</div>

---

## ✨ Overview

**Visit Moroccan Desert** is a modern, multilingual single-page application (SPA) built with **Angular 18**. It showcases breathtaking Moroccan desert destinations — Merzouga, Zagora, and Agafay — allowing visitors to explore packages and submit trip inquiries directly through the site.

The application features a sleek **glassmorphism UI**, smooth **CSS animations**, and full **RTL (Right-to-Left) support** for Arabic.

---

## 🖼️ Features

| Feature | Description |
|---|---|
| 🌄 **Hero Section** | Full-screen background with animated headline and call-to-action buttons |
| 🗺️ **Destinations** | Interactive cards for Merzouga, Zagora & Agafay with image sliders, pricing, and expandable descriptions |
| 📬 **Contact Form** | Booking inquiry form powered by [Web3Forms](https://web3forms.com) |
| 🌍 **Multilingual** | Full i18n support in **English**, **French**, and **Arabic** (with RTL layout) |
| 🎨 **Glassmorphism UI** | Modern glass-effect cards and header with backdrop blur |
| 📱 **Responsive Design** | Fully responsive layout with a mobile hamburger menu |
| ⚡ **Animations** | Smooth `fade-in-up` entrance animations on all key sections |

---

## 🏕️ Destinations

| Destination | Duration | Price |
|---|---|---|
| 🐪 **Merzouga** — Erg Chebbi golden dunes & luxury desert camp | 2 Days / 1 Night | €150 / person |
| 🌴 **Zagora** — Draa Valley oasis, ancient kasbahs & peaceful landscapes | 2 Days / 1 Night | €120 / person |
| 🌅 **Agafay** — Rocky lunar desert near Marrakech, quad biking & sunset dinners | 1 Day Trip | €90 / person |

---

## 🌐 Multilingual Support

The app supports three languages, switchable at any time from the navigation bar:

- 🇬🇧 **English**
- 🇫🇷 **French**
- 🇸🇦 **Arabic** *(with automatic RTL layout)*

All UI text — navigation, hero copy, destination descriptions, and form labels — is fully translated.

---

## 🏗️ Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── header/          # Navigation bar with language switcher
│   │   ├── footer/          # Site footer
│   │   ├── pipes/           # Custom translate pipe
│   │   └── services/
│   │       └── translation.service.ts  # i18n service (EN / FR / AR)
│   └── features/
│       ├── hero/            # Hero banner section
│       ├── destinations/    # Destination cards with image slider
│       └── contact/         # Booking inquiry form
├── styles.scss              # Global styles & design tokens
└── index.html
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (v18 or later)
- [Angular CLI](https://angular.dev/tools/cli) v18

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

### Running the Development Server

```bash
npm start
# or
ng serve
```

Navigate to **http://localhost:4200/**. The app reloads automatically on file changes.

### Building for Production

```bash
ng build
```

Build artifacts are output to the `dist/` directory.

### Running Unit Tests

```bash
ng test
```

Executes unit tests via [Karma](https://karma-runner.github.io).

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Angular](https://angular.dev) | 18 | SPA framework |
| [TypeScript](https://www.typescriptlang.org) | 5.5 | Type-safe JavaScript |
| [RxJS](https://rxjs.dev) | 7.8 | Reactive programming |
| [SCSS](https://sass-lang.com) | — | Styling & glassmorphism |
| [Web3Forms](https://web3forms.com) | — | Contact form backend |
| [Angular Signals](https://angular.dev/guide/signals) | — | Reactive state management |

---

## 📄 License

This project is licensed under the **MIT License**.

---

<div align="center">

Made with ❤️ for the Moroccan Desert 🏜️

</div>
