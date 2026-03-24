import { loadFont as loadQuicksand } from "@remotion/google-fonts/Quicksand";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

export const { fontFamily: quicksand } = loadQuicksand("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

export const { fontFamily: jetbrainsMono } = loadJetBrainsMono("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});
