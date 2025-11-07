# Smart TV Video App (Angular 15.2.x) - Enhanced UI

This project is tailored for your environment:
- Angular CLI 15.2.11
- Angular 15.2.10
- TypeScript 4.9.5
- Node 20 (works despite the "unsupported" warning)
- npm 10.8.2
- hls.js pinned to 1.2.9 for TS 4.x compatibility

## How to run
1. Ensure you have Angular CLI 15.2.x installed globally:
   npm install -g @angular/cli@15.2.11

2. Install dependencies (use legacy-peer-deps to avoid peer dependency issues):
   npm install --legacy-peer-deps

3. Run the dev server:
   ng serve

Open http://localhost:4200

## Notes
- This is an enhanced UI: keyboard navigation (← → Enter) on the gallery, keyboard controls in player.
- HLS streams used are public test streams.
- If you see type errors from other global packages, ensure your global Angular CLI matches 15.2.11.
