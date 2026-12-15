// Plain (side-effect-only) CSS imports such as `import './globals.css'`.
// Next.js ships ambient declarations only for CSS Modules (`*.module.css`),
// not for bare `.css` files, so TypeScript 5.6+ (TS2882) would otherwise
// treat `import './globals.css'` as an unresolvable side-effect import.
declare module '*.css' {}