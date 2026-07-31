# Happy Girlfriend's Day | For Agbeke ❤️

> A premium, cinematic, single-page interactive web experience crafted with love — for **Wuraola Agbeke Eniola Titi**.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-38bdf8?style=for-the-badge&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-latest-pink?style=for-the-badge)

---

## ✨ About

This is a handcrafted, emotion-first web experience built as a Girlfriend's Day surprise. It takes Agbeke through 8 interactive scenes — each designed to feel polished, funny, and deeply personal.

The experience lasts **3–5 minutes** and features:
- Apple Keynote–inspired transitions
- Real videos of Agbeke
- Interactive easter eggs
- Fireworks, confetti, and typewriter love letters
- Ambient lo-fi piano music

---

## 🎬 Scenes Overview

| Scene | Title | Description |
|-------|-------|-------------|
| 1 | System Alert | Fake OS alert — identity scan reveals Agbeke with a video reveal |
| 2 | Relationship License Agreement | A legal-style checklist she must accept |
| 3 | Love.exe Installation | Installs love with a progress bar + confetti |
| 4 | CAPTCHA Verification | Select "My Future Wife ❤️" from a grid of her real videos |
| 5 | Do You Love Me? | The "NO" button runs away, shrinks, rotates, and eventually disappears |
| 6 | Pop Quiz | "Who is the cutest boyfriend?" — all answers are Qudus |
| 7 | Relationship Dashboard | Developer analytics dashboard of their relationship stats |
| 8 | Final Love Letter | Typewriter love letter + fireworks + confetti celebration |

---

## 🥚 Easter Eggs

- **Shake your phone** → Hearts rain from the top of the screen with a sparkle sound (20s cooldown)
- **Hidden footer hotspot** → Tap the invisible area at the very bottom → Unlock a **FREE FOOD** coupon redeemable on the next date night 🍕

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| [Next.js 16](https://nextjs.org/) | React framework with App Router |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | 60fps animations & scene transitions |
| [canvas-confetti](https://www.npmjs.com/package/canvas-confetti) | Confetti & fireworks |
| [Lucide React](https://lucide.dev/) | Icon library |
| Web Audio API | Synthesized romantic lo-fi background music |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/oaktix/agbeke.git
cd agbeke

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
agbeke/
├── app/
│   ├── layout.tsx          # Root layout with metadata & fonts
│   ├── page.tsx            # Main SPA — scene state management
│   └── globals.css         # Global styles, glassmorphism, animations
├── components/
│   ├── AudioController.tsx # Background music & sparkle sound effects
│   ├── EasterEggs.tsx      # Shake detection & hidden coupon modal
│   ├── SceneContainer.tsx  # Framer Motion scene transition wrapper
│   └── scenes/
│       ├── Scene1SystemAlert.tsx
│       ├── Scene2LicenseAgreement.tsx
│       ├── Scene3Installation.tsx
│       ├── Scene4Captcha.tsx
│       ├── Scene5LoveQuestion.tsx
│       ├── Scene6Quiz.tsx
│       ├── Scene7Dashboard.tsx
│       └── Scene8FinalLetter.tsx
└── public/
    └── *.mp4               # Agbeke's videos used throughout the experience
```

---

## 🎨 Design Philosophy

- **Dark mode first** — deep `#050505` background
- **Glassmorphism** — frosted glass panels with pink/rose borders
- **Apple Keynote transitions** — 600ms cubic-bezier easing on every scene
- **Micro-animations** — hover scales, pulse glows, floating particles
- **Mobile-first** — optimised for all screen sizes from 375px to 1920px+

---

## ❤️ Made With Love

```
Made with ❤️ by Qudus Oyedeji
Version: Us Forever v1.0
```

*This project was built in a single session as a surprise for the most beautiful person — Happy Girlfriend's Day, Agbeke.* 🌸
