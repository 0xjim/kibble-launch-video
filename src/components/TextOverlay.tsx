import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { SPRING_CONFIG, ACCENT } from "../constants";
import { quicksand } from "../fonts";

interface TextOverlayProps {
  lines: string[];
  startFrame: number;
  endFrame?: number;
  accentLine?: number;
  fontSize?: number;
}

export const TextOverlay: React.FC<TextOverlayProps> = ({
  lines,
  startFrame,
  endFrame,
  accentLine,
  fontSize = 56,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
      }}
    >
      {lines.map((line, i) => {
        const lineStart = startFrame + i * 8;
        const progress = spring({
          frame: frame - lineStart,
          fps,
          config: SPRING_CONFIG,
        });

        const scale = interpolate(progress, [0, 1], [0.88, 1], {
          extrapolateRight: "clamp",
        });
        const opacity = frame < lineStart ? 0 : progress;

        // Exit fade
        let exitOpacity = 1;
        if (endFrame !== undefined) {
          const fadeStart = endFrame - 6;
          exitOpacity = interpolate(
            frame,
            [fadeStart, endFrame],
            [1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
        }

        return (
          <div
            key={i}
            style={{
              fontFamily: quicksand,
              fontSize,
              fontWeight: 700,
              color: i === accentLine ? ACCENT : "#FFFFFF",
              textShadow: "0 2px 8px rgba(0,0,0,0.3)",
              transform: `scale(${scale})`,
              opacity: opacity * exitOpacity,
              textAlign: "center",
              lineHeight: 1.2,
            }}
          >
            {line}
          </div>
        );
      })}
    </div>
  );
};
