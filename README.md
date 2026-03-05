<p align="center">
  <img src="public/timere-logo.png" alt="Timere Logo" width="120" />
</p>

<h1 align="center">Timere</h1>

<p align="center">
  <strong>A beautiful, customizable fullscreen time display built with Vite</strong>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#screenshots">Screenshots</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#settings">Settings</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#license">License</a>
</p>

---

## ✨ Features

- ⏰ **Fullscreen Clock** — Large, responsive `HH:MM:SS` display that scales to fill any screen
- 📅 **Date Display** — Shows full date with weekday below the clock
- 🌍 **Timezone Support** — Select from all IANA timezones with a searchable dropdown
- 🔤 **Google Fonts** — Choose from 30+ curated fonts loaded dynamically from Google Fonts
- 🎨 **Custom Font Color** — Pick any color with a native color picker
- 📏 **Adjustable Font Size** — Slider control from 4vw to 30vw
- 🌐 **Multi-language** — Supports 12 locales including Thai, English, Japanese, Chinese, Korean, and more
- 🕐 **12/24h Format** — Toggle between 12-hour and 24-hour time format
- 🖼️ **Background Image** — Upload any image as the background with drag-and-drop support
- 🌙 **Dark Mode** — Toggle between light and dark themes
- 🖥️ **Fullscreen Mode** — One-click fullscreen toggle for distraction-free viewing
- 🔄 **Reset Settings** — Restore all settings to defaults with one click
- 💾 **Persistent Settings** — All preferences are saved to `localStorage`

## 📸 Screenshots

### Light Theme (Default)

![Light Theme](docs/screenshot-light.png)

### Dark Theme

![Dark Theme](docs/screenshot-dark.png)

### Settings Panel

![Settings Panel](docs/screenshot-settings.png)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/kimookpong/timere.git
cd timere

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` directory, ready to deploy to any static hosting.

## ⚙️ Settings

Click the **gear icon** (⚙️) in the top-right corner to open the settings panel:

| Setting | Description |
|---------|-------------|
| 🌍 **Timezone** | Search and select from all IANA timezones |
| 🔤 **Font** | Choose from 30+ Google Fonts |
| 🎨 **Font Color** | Pick any color using the color picker |
| 📏 **Font Size** | Adjust clock size with a slider (4–30vw) |
| 🌐 **Language/Format** | Select locale and toggle 12/24h format |
| 🖼️ **Background** | Upload an image or drag-and-drop |
| 🌙 **Dark Mode** | Toggle between light and dark themes |
| 🔄 **Reset** | Restore all settings to defaults |

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| Vanilla JavaScript | Application logic |
| CSS3 | Styling with custom properties & glassmorphism |
| [Google Fonts](https://fonts.google.com/) | Dynamic font loading |
| [Intl API](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl) | Timezone, date, and number formatting |

## 📁 Project Structure

```
timere/
├── public/
│   └── timere-logo.png      # App logo / favicon
├── src/
│   ├── main.js               # Application logic
│   └── style.css             # Styles & design system
├── docs/
│   ├── screenshot-light.png  # Light theme screenshot
│   ├── screenshot-dark.png   # Dark theme screenshot
│   └── screenshot-settings.png
├── index.html                # Main HTML
├── package.json
└── README.md
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Kimookpong** — [@kimookpong](https://github.com/kimookpong)

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/kimookpong">Kimookpong</a>
</p>
