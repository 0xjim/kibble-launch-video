// Suppress non-Error unhandled rejections that crash Remotion Studio's error overlay.
// This catches the [object Object] rejection before Remotion's handler displays it.
if (typeof window !== "undefined") {
  window.addEventListener(
    "unhandledrejection",
    (e) => {
      if (e.reason && !(e.reason instanceof Error)) {
        console.warn("Suppressed non-Error rejection:", e.reason);
        e.preventDefault();
      }
    },
    true // capture phase — runs before Remotion's listener
  );
}
