import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { jetbrainsMono } from "../fonts";

interface TypedTextProps {
  text: string;
  startFrame: number;
  framesPerChar?: number;
  color?: string;
  prefixColor?: string;
  prefix?: string;
  showCursor?: boolean;
  fontSize?: number;
}

// Seeded pseudo-random for deterministic jitter
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

const CURSOR_BLINK_FRAMES = 16;

export const TypedText: React.FC<TypedTextProps> = ({
  text,
  startFrame,
  framesPerChar = 2,
  color = "rgba(255,255,255,0.9)",
  prefixColor,
  prefix = "",
  showCursor = true,
  fontSize = 14,
}) => {
  const frame = useCurrentFrame();
  const elapsed = frame - startFrame;

  if (elapsed < 0) return null;

  // Calculate visible characters with jitter
  let totalFrames = 0;
  let visibleChars = 0;
  for (let i = 0; i < text.length; i++) {
    const jitter = Math.round((seededRandom(i + startFrame) - 0.5) * 2);
    const charDelay = Math.max(1, framesPerChar + jitter);
    totalFrames += charDelay;
    if (elapsed >= totalFrames) {
      visibleChars = i + 1;
    }
  }

  const isTyping = visibleChars < text.length;
  const cursorOpacity = showCursor && isTyping
    ? interpolate(
        frame % CURSOR_BLINK_FRAMES,
        [0, CURSOR_BLINK_FRAMES / 2, CURSOR_BLINK_FRAMES],
        [1, 0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    : 0;

  return (
    <div
      style={{
        fontFamily: jetbrainsMono,
        fontSize,
        lineHeight: 1.6,
        whiteSpace: "pre",
      }}
    >
      {prefix && (
        <span style={{ color: prefixColor || color }}>{prefix}</span>
      )}
      <span style={{ color }}>{text.slice(0, visibleChars)}</span>
      {showCursor && isTyping && (
        <span
          style={{
            opacity: cursorOpacity,
            color: "rgba(255,255,255,0.6)",
          }}
        >
          {"\u258C"}
        </span>
      )}
    </div>
  );
};
