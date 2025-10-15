# Project Punch List

Mark completed goals and add new goals as the project evolves.

## Completed
- [x] Create engineering constitution (`speckit.constitution`)
- [x] Add initial README (`README.md`)
- [x] Initialize punch list (`PUNCHLIST.md`)
- [x] Write product specification (`speckit.specify`)
- [x] Write implementation plan (`speckit.plan`)
- [x] Initialize Vite project scaffold (vanilla)
- [x] Add service worker skeleton (`public/sw.js`) and registration (`src/sw-register.js`)
- [x] Add IndexedDB wrapper with `idb` (`src/storage/db.js`)
- [x] Implement core math utilities (complex, units, tolerance)
- [x] Implement DC series/parallel solvers with unit tests
- [x] Implement AC impedance solver (R, RC, RL, RLC) with tests
- [x] Implement grading module with numeric/phase tolerances
- [x] Set up Vitest for testing (69 tests passing)
- [x] Define challenge JSON schema and create sample packs (intro, DC, AC)
- [x] Create state store and simple hash router
- [x] Implement Home, TopicSelect, and Review screens
- [x] Implement Solve screen UI (inputs, units, feedback, placeholder)
- [x] Add base styling with CSS (responsive, accessible)
- [x] Wire Solve screen to challenge data and grading module
- [x] Build SVG diagram renderer for DC series and parallel circuits
- [x] Integrate gamification system (XP, streaks, achievements with IndexedDB)
- [x] Implement graduated hints system
- [x] Fix DC series circuit diagram to support current-only challenges (show I instead of V_total)
- [x] Fix DC parallel circuit diagram wiring and layout (proper junction points and branch connections)
- [x] Improve parallel circuit visual clarity (100px branch spacing, junction dots, simplified return path)
- [x] MAJOR FIX: Redesigned parallel circuit with vertical resistors between horizontal rails (no more short circuit!)
- [x] Fix parallel circuit rail termination (no more dangling wires extending past last resistor)
- [x] Fix hint button functionality (added defensive checks, proper counter reset per challenge, show hint progress)
- [x] Add AC circuit SVG renderers (AC source with sine wave, capacitor symbol, AC series circuits for resistive and RC)
- [x] Rewrite AC challenge hints to use phasor triangles instead of complex number notation (student-friendly)
- [x] Add impedance triangle reminder text to AC reactive circuits
- [x] Add inductor symbol (coil with bumps) to circuit renderer
- [x] Create 3 RL circuit challenges with phasor triangle hints (beginner to intermediate difficulty)
- [x] Add frequency effect demonstration in RL-003 challenge
- [x] Create 3 RLC circuit challenges demonstrating net reactance concept
- [x] Add RLC-001: Inductive dominant (X_L > X_C, current lags)
- [x] Add RLC-002: Capacitive dominant (X_C > X_L, current leads)
- [x] Add RLC-003: Resonance challenge (X_L = X_C, maximum current, zero phase shift)
- [x] Fix topic ID mismatch: Changed "rlc" to "ac_rlc" in TopicSelect to match challenge topics
- [x] Fix duplicate challenge rendering issue (setState during render causing double render)
- [x] Add 15 more DC Series challenges (now 18 total: beginner to advanced, varied scenarios)
- [x] Add 15 more DC Parallel challenges (now 16 total: 2-5 resistors, various voltages)
- [x] Add 15 more AC RC challenges (now 16 total: varied frequencies, capacitances, real-world applications)
- [x] Add 15 more AC RL challenges (now 18 total: motors, relays, transformers, chokes, ballasts)
- [x] Add 15 more AC RLC challenges (now 18 total: resonance, filters, tuning circuits, power factor)
- [x] Implement challenge randomization using Fisher-Yates shuffle algorithm
- [x] Store shuffled challenges in state when topic is selected
- [x] Maintain consistent order throughout session (new shuffle on topic reselect)
- [x] Add skip button feature with 2-skip limit per topic session
- [x] Track and display skip usage (Skips: 0/2)
- [x] Disable skip button when limit reached
- [x] Reset skip counter when new topic is selected
- [x] Implement pedagogical hint system with hidden solutions
- [x] Separate hints into clue and solution parts
- [x] Add "Show Solution" button to reveal calculations
- [x] Auto-detect calculations using regex patterns (=, ≈, numbers)
- [x] Reset solution reveal state for each new challenge
- [x] Refine hint parsing to split at second equals sign (formula vs substitution)
- [x] Updated 12+ DC challenge hints to include formulas with variables (I = V / R_total)
- [x] Formulas now visible, numerical substitutions hidden behind button
- [x] Fix show solution button disappearing bug (removed setState causing re-render)
- [x] Use pure DOM manipulation for solution reveal to prevent clearing feedback
- [x] Updated 10+ additional DC hints to include formulas with variables (R_total = R1 + R2 + ...)
- [x] All DC hints now follow pattern: Formula with variables = numerical substitution = result

## In Progress
- [ ] Add 15 more AC Resistive challenges (currently 1, need 15 more)

## Recently Completed
- [x] Create comprehensive deployment guide (DEPLOYMENT.md)
- [x] Add PowerShell packaging script for easy deployment
- [x] Document multiple deployment options (static hosting, local server, source rebuild)
- [x] Add server configuration examples (Nginx, Apache)

## Next Up
- [ ] Add RC/RL step-response helpers (closed-form) with tests
- [ ] Build deterministic challenge generators per topic
- [ ] Set up ESLint/Prettier and coverage gates
- [ ] Finalize offline caching strategy in SW (precache more assets)
- [ ] Establish performance budgets and automated checks
- [ ] Add accessibility checks and keyboard navigation baseline
- [ ] Add more challenge packs and expand problem variety

## GitHub Setup
- [x] Create GitHub repository `instructorJasonWhite/CircuitVibe`
- [ ] Initialize local git repo and make initial commit
- [ ] Set remote to `https://github.com/instructorJasonWhite/CircuitVibe.git`
- [ ] Push `main` to GitHub

## Notes
- Update this punch list when tasks are completed or added.
- Every feature should reference acceptance criteria aligned with `speckit.constitution`, `speckit.specify`, and `speckit.plan`.
