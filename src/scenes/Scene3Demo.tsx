import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BG,
  ACCENT,
  TERMINAL_BG,
  TERMINAL_TITLE,
  TERMINAL_DOT,
  SPEED,
} from "../constants";
import { jetbrainsMono } from "../fonts";

// Lines from Scene 1 that appear pre-rendered (already visible)
const STATIC_LINES = [
  {
    prefix: "$ ",
    text: 'agent execute --task "fetch market data"',
    color: "rgba(255,255,255,0.9)",
    prefixColor: "rgba(255,255,255,0.9)",
  },
  {
    prefix: "[info]  ",
    text: "Connecting to api.marketdata.io...",
    color: "rgba(255,255,255,0.5)",
    prefixColor: "rgba(96,165,250,0.7)",
  },
  {
    prefix: "[info]  ",
    text: "x402 payment required: 0.001 USDC on Base",
    color: "rgba(255,255,255,0.5)",
    prefixColor: "rgba(96,165,250,0.7)",
  },
  {
    prefix: "[error] ",
    text: "Insufficient funds. Wallet has 0 USDC on Base.",
    color: "#f87171",
    prefixColor: "#f87171",
  },
  {
    prefix: "[error] ",
    text: "Cannot complete x402 request.",
    color: "#f87171",
    prefixColor: "#f87171",
  },
];

// New lines that type out (continuing from Scene 1)
const TYPED_LINES = [
  {
    prefix: "[info]  ",
    text: "Insufficient funds. Generating payment link...",
    color: "rgba(255,255,255,0.5)",
    prefixColor: "rgba(96,165,250,0.7)",
    delayMs: 600,
    speedMs: 22,
  },
  {
    prefix: "[info]  ",
    text: "Kibble link created:",
    color: "rgba(255,255,255,0.5)",
    prefixColor: "rgba(96,165,250,0.7)",
    delayMs: 400,
    speedMs: 22,
  },
  {
    prefix: "        ",
    text: "https://kibble.sh/pay?toChain=8453&toToken=USDC&toAddress=0x705A...a796",
    color: ACCENT,
    prefixColor: ACCENT,
    delayMs: 200,
    speedMs: 16,
  },
  {
    prefix: "[info]  ",
    text: "Waiting for funding...",
    color: "rgba(255,255,255,0.5)",
    prefixColor: "rgba(96,165,250,0.7)",
    delayMs: 500,
    speedMs: 22,
  },
];

interface LineTiming {
  startFrame: number;
  totalChars: number;
  framesPerChar: number;
  endFrame: number;
}

function computeTimings(fps: number): LineTiming[] {
  const timings: LineTiming[] = [];
  let cumulativeFrame = Math.round(15 / SPEED);

  for (const line of TYPED_LINES) {
    cumulativeFrame += Math.round((line.delayMs / 1000) * fps / SPEED);
    const startFrame = cumulativeFrame;
    const fullText = line.prefix + line.text;
    const totalChars = fullText.length;
    const framesPerChar = Math.max(1, Math.round((line.speedMs / 1000) * fps / SPEED));
    const endFrame = startFrame + totalChars * framesPerChar;
    timings.push({ startFrame, totalChars, framesPerChar, endFrame });
    cumulativeFrame = endFrame;
  }
  return timings;
}

const StaticLine: React.FC<{
  line: (typeof STATIC_LINES)[number];
}> = ({ line }) => (
  <div style={{ marginBottom: 6 }}>
    <span style={{ color: line.prefixColor }}>{line.prefix}</span>
    <span style={{ color: line.color }}>{line.text}</span>
  </div>
);

const TypedLine: React.FC<{
  line: (typeof TYPED_LINES)[number];
  visibleChars: number;
  showCursor: boolean;
}> = ({ line, visibleChars, showCursor }) => {
  const prefixLen = line.prefix.length;
  const visiblePrefix = line.prefix.slice(0, Math.min(visibleChars, prefixLen));
  const visibleText = line.text.slice(0, Math.max(0, visibleChars - prefixLen));

  return (
    <div style={{ marginBottom: 6 }}>
      <span style={{ color: line.prefixColor }}>{visiblePrefix}</span>
      <span style={{ color: line.color }}>{visibleText}</span>
      {showCursor && (
        <span
          style={{
            display: "inline-block",
            width: 8,
            height: 14,
            backgroundColor: "rgba(255,255,255,0.6)",
            marginLeft: 1,
            verticalAlign: "middle",
          }}
        />
      )}
    </div>
  );
};

export const Scene3Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timings = computeTimings(fps);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          padding: "0 80px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 1400,
            backgroundColor: TERMINAL_BG,
            borderRadius: 20,
            overflow: "hidden",
            boxShadow: "0 24px 64px rgba(42,33,24,0.25)",
          }}
        >
          {/* Title bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "18px 24px",
              backgroundColor: TERMINAL_TITLE,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: TERMINAL_DOT }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: TERMINAL_DOT }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: TERMINAL_DOT }} />
            </div>
          </div>

          {/* Terminal body */}
          <div
            style={{
              padding: "32px 40px",
              fontFamily: jetbrainsMono,
              fontSize: 24,
              lineHeight: 1.75,
              minHeight: 200,
            }}
          >
            {/* Pre-rendered lines from Scene 1 */}
            {STATIC_LINES.map((line, idx) => (
              <StaticLine key={`static-${idx}`} line={line} />
            ))}

            {/* New typed lines */}
            {TYPED_LINES.map((line, idx) => {
              const timing = timings[idx];
              if (frame < timing.startFrame) return null;

              const elapsed = frame - timing.startFrame;
              const visibleChars = Math.min(
                timing.totalChars,
                Math.floor(elapsed / timing.framesPerChar)
              );
              const isTyping = visibleChars < timing.totalChars;
              const isLastVisible =
                idx === TYPED_LINES.length - 1 || frame < timings[idx + 1].startFrame;

              return (
                <TypedLine
                  key={`typed-${idx}`}
                  line={line}
                  visibleChars={visibleChars}
                  showCursor={isTyping && isLastVisible}
                />
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
