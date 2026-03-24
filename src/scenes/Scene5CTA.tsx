import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { PawIcon } from "../components/PawIcon";
import { BG, FG, ACCENT, SECONDARY, SPRING_CONFIG, SPEED } from "../constants";
import { quicksand, jetbrainsMono } from "../fonts";

export const Scene5CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const floatY = Math.sin((frame / fps) * 2 * Math.PI * 0.33) * 6;

  const logoProgress = spring({
    frame,
    fps,
    config: { ...SPRING_CONFIG, stiffness: 120 },
  });

  const line1Progress = spring({ frame: frame - Math.round(20 / SPEED), fps, config: SPRING_CONFIG });
  const npmProgress = spring({ frame: frame - Math.round(40 / SPEED), fps, config: SPRING_CONFIG });
  const urlProgress = spring({ frame: frame - Math.round(52 / SPEED), fps, config: SPRING_CONFIG });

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
      <div
        style={{
          opacity: Math.max(0, logoProgress),
          transform: `scale(${interpolate(Math.max(0, logoProgress), [0, 1], [0.6, 1])}) translateY(${floatY}px)`,
          marginBottom: 32,
        }}
      >
        <PawIcon size={96} color={ACCENT} />
      </div>

      <div style={{ textAlign: "center", lineHeight: 1.15, marginBottom: 36 }}>
        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            color: FG,
            letterSpacing: "-0.02em",
            opacity: Math.max(0, line1Progress),
            transform: `translateY(${(1 - Math.max(0, line1Progress)) * 12}px)`,
          }}
        >
          Feed your agent with{" "}
          <span style={{ color: ACCENT }}>Kibble</span>
        </div>
      </div>

      <div
        style={{
          opacity: Math.max(0, npmProgress),
          transform: `scale(${interpolate(Math.max(0, npmProgress), [0, 1], [0.92, 1])})`,
          marginBottom: 12,
        }}
      >
        <div style={{ backgroundColor: SECONDARY, borderRadius: 18, padding: 5 }}>
          <div
            style={{
              backgroundColor: "white",
              borderRadius: 13,
              padding: "18px 34px",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span style={{ color: ACCENT, fontWeight: 700, fontFamily: jetbrainsMono, fontSize: 22 }}>&gt;</span>
            <span style={{ fontFamily: jetbrainsMono, fontSize: 22, color: FG, fontWeight: 500 }}>
              npm install kibble-pay
            </span>
          </div>
        </div>
      </div>

      <div style={{ opacity: Math.max(0, urlProgress) }}>
        <span style={{ fontFamily: jetbrainsMono, fontSize: 22, color: ACCENT, fontWeight: 500 }}>kibble.sh</span>
      </div>
    </AbsoluteFill>
  );
};
