# Cosmic Portal Todo

A visually stunning, interactive task management app with a mesmerizing cosmic particle system that responds to your cursor movements.

![Cosmic Portal Todo](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/React-18.3-blue)
![Vite](https://img.shields.io/badge/Vite-6.0-purple)

## Features

### Interactive Starfield
- **120+ animated stars** that pulse and twinkle in deep space
- **Constellation formation** - stars connect with luminous lines when near each other
- **Mouse physics** - stars gently attract toward your cursor creating a magnetic field effect
- Real-time particle physics with damping and wrap-around

### Premium UI
- **Glass morphism** design with backdrop blur
- **Animated gradient border** (8s cycle) creating a living portal ring
- **Shimmer effects** on buttons
- **Staggered animations** - tasks cascade in with satisfying delays

### Task Management
- Add, edit, complete, and delete tasks
- Filter by All / Active / Completed
- **Persistent storage** - tasks saved to localStorage
- Smooth delete animations with blur + scale effects

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YAMOUSTO/cosmic-portal-todo.git
cd cosmic-portal-todo

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| Vite | Build Tool |
| Canvas API | Particle System |
| CSS3 | Animations & Effects |

## Project Structure

```
src/
├── components/
│   ├── CosmicParticles.jsx   # Starfield canvas
│   ├── TaskFilter.jsx       # Filter component
│   ├── TaskInput.jsx        # Task input form
│   ├── TaskItem.jsx         # Individual task
│   └── TaskList.jsx         # Task list
├── App.jsx                  # Main app
├── cosmic-styles.css        # Cosmic theme
└── main.jsx                # Entry point
```

## License

MIT License © 2024 YAMOUSTO