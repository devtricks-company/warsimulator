# War Simulator

Web-based modern warfare simulator on a 3D globe, built with Three.js. The player picks a country (or both sides of a war), selects real-world military equipment, deploys units on the globe and gives them orders.

## How to work with me

- I write all the code myself. Guide me: explain the concept, show the code and explain it, then review what I wrote.
- Do not create or edit project files unless I explicitly ask.
- One small step at a time. Do not skip ahead or bundle several steps together.
- I have 10 years of JS/TS/Node/React/NestJS experience and am new to Three.js. Skip language basics, explain 3D concepts.

## Stack

Vite 8, TypeScript 7, three 0.187 with @types/three. Plain Three.js, no React Three Fiber.

## Commands

- `npm run dev` starts the dev server
- `npx tsc` type-checks (noEmit is set in tsconfig.json)
- `npm run build` type-checks and builds for production

## Conventions

- Simulation state is plain TypeScript with no Three.js imports. The 3D layer only reads it and draws it.
- tsconfig has `erasableSyntaxOnly` (no enums, no constructor parameter properties) and `verbatimModuleSyntax` (use `import type` for types).
- Folders, created when first needed: `src/core` (renderer, scene, camera, loop), `src/globe` (earth, borders, lat/lon math, picking), `src/data` (catalogs and types), `src/sim` (game state and simulation), `src/ui` (menus and HUD).

## Roadmap

1. Project setup
2. First scene: scene, camera, renderer, render loop, resize
3. The Earth: texture, lighting, OrbitControls
4. Geo math: lat/lon to 3D and back, raycasting
5. Country borders from GeoJSON
6. Country picking and selection flow
7. Types and catalogs for countries, unit types, units
8. UI layer: equipment selection and HUD
9. Placing units on the globe
10. Selecting units, info panel, range rings
11. Game clock, pause and speed
12. Movement orders along great-circle paths
13. Detection and engagement
14. Orders UI and AI opponent
15. Polish: models, effects, sound, save/load

Current step: 1
