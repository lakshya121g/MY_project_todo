just wanted to do this project for personal work thanks to ai it took only 23 min chek if it is good
# Web of Dev

A cozy, distraction-free project to-do web app designed for breaking big projects into clickable pill tasks, deeply nested checklists, progress tracking, animated completion stickers, and AI-assisted task creation.

---

## Features & Functions

### 1. Pill-Shaped Project Board
- **Main Project Pills**: Every big task or project appears as a rounded pill card showing its title, priority level, completed step count, and completion percentage.
- **Individual Progress Bars**: Each project pill has its own live progress bar that updates automatically as you check off nested sub-tasks.
- **Quick Search & Filters**: Filter project pills by **All**, **Active**, **High Priority**, or **Completed**, or search by title/description.
- **Circular Side Delete Button**: Delete any project pill directly from the circular button beside it, with an instant **Undo** toast.

### 2. Isolated Single-Task Focus Page
- **Zero-Distraction View**: Clicking any project pill opens a dedicated page that displays **only** that project and its checklists—no other projects appear on the screen.
- **Deeply Nested Sub-Tasks**: Break any sub-task into smaller nested child steps across multiple levels, with expand/collapse controls.
- **Priority Levels**: Assign and cycle **High**, **Medium**, or **Low** priorities on main projects and individual sub-tasks.
- **Inline Editing**: Click any project title, note, or sub-task to edit it directly in place.
- **Sub-Task Filters**: Filter checklist items inside a project by All, Remaining, High, Medium, Low, or Completed.

### 3. Custom Animated Completion Stickers
- **10 Animated Cozy Stickers**: Steaming Chai, Warm Campfire, Midnight Moon, Sleepy Cat, Lo-Fi Vinyl, Night Sprout, Paper Lantern, Golden Seal, Stardust Comet, and Open Journal.
- **Reward System**: Every completed sub-task stamps a mini animated sticker, and reaching **100%** on a project unlocks its centerpiece animated sticker.
- **Sticker Picker & Shelf**: Pick a custom reward sticker for each project and view all unlocked designs in the **Stickers** tab.

### 4. Prompt & Paste Studio (AI Task Importer)
- **Ready-to-Copy Prompt Builder**: Enter a project goal to generate a structured prompt you can copy into any AI tool.
- **Multi-Format Paste Parser**: Paste AI-generated outlines (Markdown headers, nested bullets, checklists, numbered lists, or JSON) to preview and auto-create all project pills and nested sub-tasks in one click.
- **Built-In AI Helpers**: Generate a formatted project breakdown directly from your goal or tidy messy pasted notes into clean nested tasks.

### 5. Dual Theme & Cozy Atmosphere
- **Midnight Black & White Cream Themes**: Switch seamlessly between a deep Midnight Black theme and a soft White Cream theme.
- **Minimal Blinking Background Cat**: A subtle, animated blinking cat sits in the background and switches between cream-white (in dark mode) and charcoal-gray (in cream mode).
- **Capybara Brand Mark**: Minimalist capybara mascot paired with the **Web of Dev** header.

### 6. Saved History & Local Persistence
- **Automatic Local Saving**: Projects, nested checklists, theme preference, and activity history are automatically saved in browser `localStorage`.
- **Activity History & Restore**: Track created, imported, completed, and deleted projects in the **History** tab—and restore any deleted project pill with one click.

---

## Tech Stack

### Frontend
- **React 19** — Component-based UI architecture
- **TypeScript** — Type-safe data models, recursive checklist trees, and format parser
- **Tailwind CSS v4** — Utility styling with CSS variables for Midnight Black and White Cream themes
- **Motion (`motion/react`)** — Spring sticker animations, smooth transitions, and progress bar fills
- **Lucide React** — Minimal UI icons
- **Custom Inline SVG & CSS Keyframes** — Animated stickers, capybara icon, and blinking background cat
- **Google Fonts** — *Fraunces*, *Plus Jakarta Sans*, and *JetBrains Mono*

### Backend & Tooling
- **Vite** — Fast frontend bundler and dev middleware
- **Node.js & Express** — Backend server for API routes and serving the app
- **Google GenAI SDK (`@google/genai`)** — Server-side AI task generation and note formatting endpoints
- **Browser `localStorage`** — Local persistence for tasks, theme preference, and restorable activity history

---

## Run Locally

```bash
npm install
npm run dev
