import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { PayPageMock } from "../components/PayPageMock";
import { BG, FG, ACCENT, SPRING_CONFIG, SPEED } from "../constants";
import { quicksand } from "../fonts";

export const Scene4PayPage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftProgress = spring({
    frame: frame - Math.round(5 / SPEED),
    fps,
    config: SPRING_CONFIG,
  });

  const rightProgress = spring({
    frame: frame - Math.round(12 / SPEED),
    fps,
    config: SPRING_CONFIG,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: quicksand,
        padding: "0 80px",
        gap: 60,
      }}
    >
      {/* Left side — header text */}
      <div
        style={{
          flex: "0 0 auto",
          opacity: Math.max(0, leftProgress),
          transform: `translateX(${(1 - Math.max(0, leftProgress)) * -30}px)`,
        }}
      >
        <h2
          style={{
            fontSize: 78,
            fontWeight: 700,
            color: FG,
            margin: 0,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          Deposit on
          <br />
          any chain
        </h2>
        <div
          style={{
            marginTop: 32,
            width: 72,
            height: 5,
            borderRadius: 3,
            backgroundColor: ACCENT,
          }}
        />
      </div>

      {/* Right side — pay widget */}
      <div
        style={{
          flex: "0 0 auto",
          opacity: Math.max(0, rightProgress),
          transform: `scale(${interpolate(Math.max(0, rightProgress), [0, 1], [0.92, 1])})`,
        }}
      >
        <PayPageMock />
      </div>
    </AbsoluteFill>
  );
};
