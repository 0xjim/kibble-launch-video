// Design tokens from kibble-internal/app/globals.css
export const BG = "#FDFBF6";
export const FG = "#3E3227";
export const ACCENT = "#DF7356";
export const SECONDARY = "#F4EBE1";
export const MUTED = "#857468";
export const MUTED2 = "#B4A69C";
export const CARD = "#FFFFFF";
export const TERMINAL_BG = "#2A2118";
export const TERMINAL_TITLE = "#231C13";
export const TERMINAL_DOT = "#4A3F34";

// Spring config
export const SPRING_CONFIG = { damping: 15, mass: 0.8 };
export const CROSSFADE_FRAMES = 8;

// Speed multiplier — video runs 1.5x faster, audio stays 1x
export const SPEED = 1.5;

// Scene durations (raw, before crossfade subtraction)
// Base durations ÷ 1.5 for 1.5x speed
// Total raw = 795, minus 4×8 crossfades = 763 frames (~25.4s)
export const SCENE1_DURATION = 290;  // terminal problem: x402 error (+1s hold)
export const SCENE2_DURATION = 80;   // title card + npm install
export const SCENE3_DURATION = 260;  // terminal demo: agent generates kibble link
export const SCENE4_DURATION = 167;  // pay page: simplified swap UI
export const SCENE5_DURATION = 88;   // CTA: kibble logo + tagline


