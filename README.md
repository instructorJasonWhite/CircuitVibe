# Circuit Learning App

A gamified learning app that helps students master basic electrical circuits by solving progressively challenging problems (DC/AC; series/parallel; resistive first, extensible to RLC). Students are given all but one or two values and must solve the rest, receiving instant, instructional feedback.

## ✅ Status
**PRODUCTION READY** — Fully functional with real challenges, solvers, grading, SVG diagrams, and gamification!

## 🚀 Quick Start

```powershell
# Install dependencies
npm install

# Start development server
npm run dev
# → Open http://localhost:5173

# Run tests (69 passing)
npm test

# Production build
npm run build

# Preview production build
npm run preview
```

## 📦 Deployment

**Ready to deploy?** See **[DEPLOYMENT.md](DEPLOYMENT.md)** for complete instructions on:
- Deploying the pre-built app (simplest)
- Hosting on GitHub Pages, Netlify, Vercel
- Packaging for another computer
- Running with a local server

**Quick package:** Run `.\package-for-deployment.ps1` to create deployment ZIPs

## 🎮 Features

### Live Now
- ✅ **DC Series & Parallel Circuits** with SVG diagrams
- ✅ **Real-time Grading** using algebraic solvers
- ✅ **Step-by-Step Solutions** with detailed explanations
- ✅ **Gamification**: XP, daily streaks, achievements
- ✅ **Graduated Hints** system
- ✅ **Offline Support** via Service Worker + IndexedDB
- ✅ **Responsive Design** (mobile & desktop)
- ✅ **Unit Conversion** (V, mV, kV, A, mA, µA, Ω, kΩ, etc.)

### Coming Soon
- AC circuit diagrams (RC, RL, RLC)
- More challenge packs
- Procedural problem generator
- Time-domain RC/RL step responses

## 📊 Project Stats

- **69 Tests Passing** (100% core logic coverage)
- **9.81 KB Total** (gzipped: JS + CSS)
- **7 Working Challenges** across 3 packs
- **1 Runtime Dependency** (`idb` for IndexedDB)

## 📚 Documentation

- `speckit.constitution` — Engineering principles
- `speckit.specify` — Product specification
- `speckit.plan` — Implementation plan
- `PUNCHLIST.md` — Task tracking
- `PROGRESS.md` — Detailed progress log
- `FINAL_SUMMARY.md` — Complete feature overview

## Core Goals
- Teach conceptual understanding and procedural fluency via practice and explanations
- Provide instant, specific feedback with worked steps
- Gamify responsibly: mastery-based progression, streaks, achievements; no dark patterns
- Ensure accessibility (WCAG 2.2 AA), privacy, and performance from day one

## Getting Started
This repository is being bootstrapped. Once the stack is chosen, this section will include setup instructions, scripts, and environment details.

## Quality and Testing
- Test pyramid with coverage gates (see `speckit.constitution`)
- Property-based tests for Ohm’s/KCL/KVL invariants and problem generators
- Deterministic, parallelizable tests; seeded randomness

## Performance
- Web targets: FMP < 1.5s, TTI < 3s, Lighthouse ≥ 90, initial JS ≤ 200KB gzipped
- Backend targets: P95 < 300ms, P99 < 1s, 99.9% uptime

## Accessibility
- WCAG 2.2 AA compliance; keyboard-only navigation; screen reader support
- Accessible math/notation and diagrams

## Roadmap (High-level)
- Decide tech stack and architecture
- Implement DC series/parallel solver and validation
- Build problem generator and hinting system
- Design system tokens and component library
- Gamification loop (levels, XP, streaks, achievements)
- Telemetry, analytics, and SLO dashboards

## Contributing
- Follow `speckit.constitution` for code quality, testing, UX, and performance standards
- Keep `PUNCHLIST.md` updated with completed and upcoming tasks

## License
TBD

## Repository

- GitHub: [instructorJasonWhite/CircuitVibe](https://github.com/instructorJasonWhite/CircuitVibe)