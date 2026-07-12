# ⏱️ Pomodoro Timer

A modern, responsive Pomodoro timer built with React, TypeScript, and Tailwind CSS. This project helps you stay focused by implementing the standard Pomodoro technique, tracking work intervals and break durations automatically.

## 🚀 Features

- **25-Minute Work Sessions**: Core focus time to get things done.
- **5-Minute Short Breaks**: Quick intervals to rest and recharge.
- **15-Minute Long Breaks**: Triggered automatically after every 4 completed work sessions.
- **Manual Navigation**: Quick-toggle tabs at the top to switch modes instantly.
- **Fully Responsive**: Clean, minimalist UI styled with Tailwind CSS.
- **Type Safe**: Developed using TypeScript for robust code structure.
- **Fast Build**: Built on top of Vite for near-instant hot-reloading.

## 🕹️ Controls & Navigation

The application features an intuitive layout designed for easy control:

- **Top Navigation Bar:** Tabs that let you manually switch between **Focus Time**, **Short Break**, and **Long Break** at any time.
- **Bottom Control Bar:** Three dedicated buttons to manage the timer state:
  - **Start**: Begins counting down.
  - **Pause**: Halts the countdown temporarily without losing your progress.
  - **Restart**: Resets the current timer back to its default duration.

## 🛠️ Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS

## 📋 How It Works (The Core Cycle)

1. **Work:** 25 minutes.
2. **Short Break:** 5 minutes.
3. *Repeat the work and short break cycle 4 times.*
4. **Long Break:** 15 minutes.
5. *The cycle resets.*

## ⚙️ Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/allanmsantana/pomodoro-tailwind-ts.git
   cd pomodoro-tailwind-ts
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Start the development server:**
   ```bash
   pnpm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

