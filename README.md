# TaskFlow — React To-Do Application

A complete, modern and responsive **React + Vite To-Do application** built for the
**SDM Technology Full Stack Internship — React Fundamentals** task.

🔗 **Live Demo:** [https://sdm-react-fundamentals-taskflow.vercel.app](https://sdm-react-fundamentals-taskflow.vercel.app)

TaskFlow converts a traditional HTML/CSS/JavaScript to-do list into a component-driven
React application that demonstrates components, props, `useState`, `useEffect`,
event handling, reusability, derived state and browser LocalStorage persistence.

---

## ✨ Features

| Feature | Description |
| --- | --- |
| **Header** | Brand logo, title, short description, current date and live total task badge. |
| **Add Task** | Text input + Add button, `Enter` key support, empty-task validation and automatic input clearing. |
| **Task List** | Shows task title, status badge and creation timestamp, with a friendly illustrated empty state. |
| **Task Item** | Toggle completed/active, inline edit (Save / Cancel, `Enter` / `Esc`), delete, clear completed-task styling and hover effects. |
| **Filter Tabs** | All Tasks, Active Tasks and Completed Tasks with live counts. |
| **Task Statistics** | Total, Completed and Pending counters plus an animated completion progress bar. |
| **LocalStorage** | Tasks are loaded on startup and saved automatically after every change. |
| **Responsive UI** | Premium productivity dashboard with a two-column desktop layout and a single-column mobile layout. |

---

## 🛠️ Technologies Used

- **React 18** (functional components, Hooks)
- **Vite 5** (fast dev server and production bundler)
- **JavaScript ES6+** (modules, arrow functions, destructuring, optional chaining)
- **HTML5** (semantic markup, ARIA attributes)
- **CSS3** (custom properties, Flexbox, Grid, transitions, keyframe animations, media queries)
- **Browser LocalStorage** (client-side persistence — no backend or paid APIs)

---

## 🚀 Installation & Running

### Prerequisites
- Node.js 18+ and npm

### 1. Install dependencies
```bash
cd react-todo-app
npm install
```

### 2. Start the development server
```bash
npm run dev
```
Open the local URL printed by Vite (by default `http://localhost:5173`).

### 3. Build for production
```bash
npm run build
```
The optimized, deployment-ready files are generated in `dist/`.

### 4. Preview the production build
```bash
npm run preview
```

---

## 📁 Project Structure

```text
react-todo-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Brand, description and total task badge
│   │   ├── AddTask.jsx      # New task form (own input state + validation)
│   │   ├── TaskList.jsx     # Filtered list, toolbar and empty states
│   │   ├── TaskItem.jsx     # Single task: toggle, inline edit, delete
│   │   ├── FilterTabs.jsx   # All / Active / Completed segmented control
│   │   └── TaskStats.jsx    # Live counters and progress bar
│   ├── App.jsx              # Main state, handlers, filters & LocalStorage effect
│   ├── App.css              # Component layout, theme and responsive rules
│   ├── index.css            # Design tokens, reset and base typography
│   └── main.jsx             # React entry point
├── screenshots/
│   ├── desktop.png          # Desktop dashboard screenshot
│   └── mobile.png           # Mobile single-column screenshot
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

---

## 🧩 React Component Architecture

All UI is built from small, reusable functional components. `App.jsx` is the single
source of truth for the tasks collection and the active filter; child components
receive data through **props** and notify the parent through callback props.

```text
App
 ├── Header          ← totalTasks, completedTasks
 ├── AddTask         ← onAdd
 ├── FilterTabs      ← currentFilter, onFilterChange, counts
 ├── TaskList        ← tasks, filter, onToggle, onEdit, onDelete,
 │    │                onClearCompleted, completedCount
 │    └── TaskItem   ← task, onToggle, onEdit, onDelete
 └── TaskStats       ← stats
```

### Component responsibilities

- **`App.jsx`** — owns `tasks` and `filter` state, defines `addTask`, `toggleTask`,
  `editTask`, `deleteTask` and `clearCompleted`, derives statistics and filtered
  tasks with `useMemo`, and synchronizes LocalStorage with `useEffect`.
- **`Header.jsx`** — presentational component showing the brand and live task total.
- **`AddTask.jsx`** — controlled form; manages `text` and `error` locally with
  `useState`, prevents blank submissions and clears the field after adding.
- **`TaskList.jsx`** — maps filtered tasks to `TaskItem` components and renders
  a context-aware empty state when there is nothing to show.
- **`TaskItem.jsx`** — renders one task and manages only its inline-edit UI state
  (`isEditing`, `draft`, `editError`); delegates all data changes to parent handlers.
- **`FilterTabs.jsx`** — reusable segmented control driven by `currentFilter` and
  `onFilterChange`, displaying counts for each status.
- **`TaskStats.jsx`** — purely presentational statistics card with a progress bar.

---

## 🔄 Props and State

### Props
Props flow **downward** from `App` to children, while event handlers flow **upward**
as callbacks:

```jsx
<AddTask onAdd={addTask} />
<TaskItem task={task} onToggle={toggleTask} onEdit={editTask} onDelete={deleteTask} />
```

`TaskItem` never mutates a task directly — it calls `onToggle(task.id)` or
`onEdit(task.id, newText)`, and `App` creates a new `tasks` array immutably with
`map` / `filter` / spread syntax. React then re-renders affected components.

### `useState`
- `App.jsx`:
  - `tasks` — array of `{ id, text, completed, createdAt }`, initialized lazily from LocalStorage.
  - `filter` — `'all' | 'active' | 'completed'`, defaults to `'all'`.
- `AddTask.jsx`: `text` and `error` for the input field.
- `TaskItem.jsx`: `isEditing`, `draft` and `editError` for inline editing.

### `useEffect`
A single `useEffect` in `App.jsx` watches the `tasks` state:

```jsx
useEffect(() => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}, [tasks]);
```

It runs on mount and after **every** add, edit, delete, toggle or clear-completed
operation, so saved data always matches the UI.

### `useMemo`
`stats` and `filteredTasks` are derived values computed with `useMemo` from `tasks`
(and `filter` for the list), avoiding unnecessary recalculation on unrelated renders.

---

## 💾 LocalStorage Functionality

- **Storage key:** `taskflow.react.todo.tasks`
- **On startup:** `loadTasks()` reads the key, parses the JSON and validates each
  record (falls back to `[]` if storage is empty or corrupted).
- **On every change:** the `useEffect` serializes the `tasks` array back to JSON.
- **Result:** refreshing or reopening the browser preserves all tasks, their
  completion status, edit text and creation timestamps.

No backend server, database or external API is used — everything runs locally in
the browser.

---

## ✅ Testing Checklist

Verified manually in the browser on both desktop and mobile viewports:

1. Adding a new task (button and `Enter` key; empty input is rejected).
2. Editing an existing task (Save, Cancel, `Enter`, `Esc`; empty edit rejected).
3. Deleting an individual task and clearing completed tasks.
4. Completing and uncompleting tasks.
5. Filtering **All Tasks**, **Active Tasks** and **Completed Tasks** with correct counts.
6. Statistics (Total, Completed, Pending, progress %) updating automatically.
7. Tasks persisting after a full browser refresh via LocalStorage.
8. Responsive layout on desktop and mobile viewports with no console errors.

---

## 📸 Screenshots

### Desktop Dashboard
![Desktop view](screenshots/desktop.png)

### Mobile View
![Mobile view](screenshots/mobile.png)

---

## 🌐 Deployment

Run `npm run build` and deploy the generated `dist/` folder to any static host
(Vercel, Netlify, GitHub Pages or Cloudflare Pages). Because the app uses only
client-side state and LocalStorage, no server configuration is required.
