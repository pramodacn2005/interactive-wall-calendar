# 📅 Interactive Wall Calendar (TUF Assessment)

An interactive, highly-responsive wall calendar built from the ground up using **Next.js**, **Tailwind CSS**, and **TypeScript**. 

This system moves beyond standard calendar designs by faithfully replicating the aesthetic of a physical wire-bound wall calendar, complete with a custom date-range selection mechanic and a state-persistent notes section.

## ✨ Core Features

* **Custom Date Range Selection:** Implements a uniquely deliberate selection system.
  * **Start Date:** Clicking initiates the range.
  * **Hover Preview:** Hovering over subsequent dates visually previews the highlighted range dynamically.
  * **End Date Lock-in:** Clicking on the end date finally confirms and locks the time span.
* **Persistent Monthly Notes:** Complete with a lined-paper aesthetic, the notes section automatically persists data to `localStorage`. Notes are scoped specifically by month—meaning what you write in April stays in April!
* **Dynamic Month Handling:** Utilizing `date-fns` to flawlessly handle leap years, variable month lengths, and padding for previous/next month calendar rollovers.
* **Responsive Wall Calendar Aesthetic:** 
  * Features a top metallic spiral binding effect and a diagonally-masked hero banner.
  * Scales perfectly from ultra-wide desktop monitors down to stacked layouts on mobile devices.

## 🛠️ Technology Stack
* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **Date Utilities:** `date-fns`
* **Icons:** `lucide-react`

## 🚀 How to Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/pramodacn2005/interactive-wall-calendar.git
   cd interactive-wall-calendar
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **View the calendar**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Key Project Structure

```text
src/
├── app/
│   ├── page.tsx               # Main entry point & Application State Coordinator
│   └── globals.css            # Global Tailwind bindings
├── components/
│   ├── WallCalendar.tsx       # Primary wrapper & layout engine
│   ├── CalendarHero.tsx       # Mountain picture, Month Navigation, & "Today" handler
│   ├── CalendarGrid.tsx       # Renders the date grid, handles hover logic & range highlighting 
│   └── NotesSection.tsx       # Lined notepad system with localStorage syncing
└── lib/
    └── utils.ts               # tailwind-merge (cn) styling utilities
```

## 🎥 Demonstration Highlights

- **Date Highlights**: The current "Real-world" day is boldly highlighted to keep the user oriented.
- **Fluid Navigation**: Switching months dynamically recalculates the exact grid boundaries necessary without page reloads.

---
*Built for the Take-U-Forward (TUF) Frontend Assessment.*
