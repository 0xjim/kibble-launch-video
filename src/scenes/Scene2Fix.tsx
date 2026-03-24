import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { BG, FG, ACCENT, SECONDARY, MUTED, SPRING_CONFIG, SPEED } from "../constants";
import { quicksand, jetbrainsMono } from "../fonts";

// Copy icon (Lucide-style)
const CopyIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg
    width={22}
    height={22}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

// Check icon (Lucide-style)
const CheckIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg
    width={22}
    height={22}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const Scene2Fix: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const taglineProgress = spring({
    frame,
    fps,
    config: SPRING_CONFIG,
  });

  const npmProgress = spring({
    frame: frame - Math.round(18 / SPEED),
    fps,
    config: SPRING_CONFIG,
  });

  // Copy button click animation
  const CLICK_FRAME = Math.round(65 / SPEED);
  const isCopied = frame >= CLICK_FRAME + 4;

  // Scale down on "click" then back up
  const clickScale = frame >= CLICK_FRAME && frame < CLICK_FRAME + 4
    ? interpolate(frame, [CLICK_FRAME, CLICK_FRAME + 2, CLICK_FRAME + 4], [1, 0.85, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: quicksand,
        gap: 0,
        padding: "0 60px",
      }}
    >
      {/* Tagline */}
      <div
        style={{
          fontSize: 78,
          fontWeight: 700,
          color: FG,
          letterSpacing: "-0.02em",
          textAlign: "center",
          lineHeight: 1.1,
          marginBottom: 36,
          opacity: Math.max(0, taglineProgress),
          transform: `translateY(${(1 - Math.max(0, taglineProgress)) * 16}px)`,
        }}
      >
        Never run out of <span style={{ color: ACCENT }}>agent funds.</span>
      </div>

      {/* npm install command + copy button */}
      <div
        style={{
          opacity: Math.max(0, npmProgress),
          transform: `scale(${interpolate(Math.max(0, npmProgress), [0, 1], [0.92, 1])})`,
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div style={{ backgroundColor: SECONDARY, borderRadius: 18, padding: 5 }}>
          <div
            style={{
              backgroundColor: "white",
              borderRadius: 13,
              padding: "22px 44px",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span
              style={{
                color: ACCENT,
                fontWeight: 700,
                fontFamily: jetbrainsMono,
                fontSize: 26,
              }}
            >
              &gt;
            </span>
            <span
              style={{
                fontFamily: jetbrainsMono,
                fontSize: 26,
                color: FG,
                fontWeight: 500,
              }}
            >
              npm install kibble-pay
            </span>
          </div>
        </div>

        {/* Copy button */}
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            backgroundColor: SECONDARY,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${clickScale})`,
          }}
        >
          {isCopied ? (
            <CheckIcon color="#059669" />
          ) : (
            <CopyIcon color={MUTED} />
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
