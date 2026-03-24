import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import {
  CARD,
  FG,
  SECONDARY,
  MUTED,
  ACCENT,
  MUTED2,
  SPRING_CONFIG,
  SPEED,
} from "../constants";
import { quicksand, jetbrainsMono } from "../fonts";

interface PayPageMockProps {
  style?: React.CSSProperties;
}

export const PayPageMock: React.FC<PayPageMockProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const S = SPEED;
  const isConnected = frame >= Math.round(50 / S);
  const showAmount = frame >= Math.round(70 / S);
  const isConfirming = frame >= Math.round(140 / S);
  const isSuccess = frame >= Math.round(165 / S);

  const fromAmountValue = interpolate(frame, [Math.round(70 / S), Math.round(90 / S)], [0, 0.29], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const toAmountValue = interpolate(frame, [Math.round(70 / S), Math.round(90 / S)], [0, 50], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const spinnerRotation = interpolate(frame, [Math.round(140 / S), Math.round(165 / S)], [0, 720], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const widgetProgress = spring({
    frame: frame - Math.round(5 / S),
    fps,
    config: SPRING_CONFIG,
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        width: 680,
        ...style,
      }}
    >
      <div
        style={{
          width: "100%",
          opacity: widgetProgress,
          transform: `scale(${interpolate(widgetProgress, [0, 1], [0.92, 1])})`,
        }}
      >
        <div
          style={{
            backgroundColor: CARD,
            borderRadius: 28,
            padding: 38,
            display: "flex",
            flexDirection: "column",
            gap: 20,
            fontFamily: quicksand,
            boxShadow: "0 8px 40px rgba(62,50,39,0.10)",
          }}
        >
          {/* From section */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span style={{ fontSize: 16, color: MUTED, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              From
            </span>
            <div
              style={{
                backgroundColor: SECONDARY,
                borderRadius: 18,
                padding: "22px 24px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #9945FF, #14F195)",
                    flexShrink: 0,
                  }}
                />
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: 22, fontWeight: 600, color: FG }}>
                    SOL
                  </span>
                  <span style={{ fontSize: 15, color: MUTED }}>
                    on Solana
                  </span>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                {showAmount ? (
                  <>
                    <div
                      style={{
                        fontSize: 34,
                        fontWeight: 700,
                        color: FG,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {fromAmountValue.toFixed(2)}
                    </div>
                    <div style={{ fontSize: 15, color: MUTED }}>
                      ~${Math.floor(toAmountValue)}.00
                    </div>
                  </>
                ) : (
                  <div style={{ fontSize: 34, color: MUTED2, opacity: 0.3 }}>
                    0
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Swap arrow */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              margin: "-4px 0",
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                backgroundColor: SECONDARY,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: `3px solid ${CARD}`,
              }}
            >
              <svg
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke={MUTED}
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* To section */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={{ fontSize: 16, color: MUTED, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                To
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "3px 10px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 500,
                  backgroundColor: `${ACCENT}15`,
                  color: ACCENT,
                }}
              >
                <svg
                  width={9}
                  height={9}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                locked
              </span>
            </div>
            <div
              style={{
                backgroundColor: SECONDARY,
                borderRadius: 18,
                padding: "22px 24px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    backgroundColor: "#2775CA",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      color: "white",
                      fontSize: 18,
                      fontWeight: 700,
                    }}
                  >
                    $
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: 22, fontWeight: 600, color: FG }}>
                    USDC
                  </span>
                  <span style={{ fontSize: 15, color: MUTED }}>on Base</span>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                {showAmount ? (
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 700,
                      color: FG,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {Math.floor(toAmountValue)}
                  </div>
                ) : (
                  <div style={{ fontSize: 34, color: MUTED2, opacity: 0.3 }}>
                    0
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Destination */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={{ fontSize: 16, color: MUTED, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Destination
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "3px 10px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 500,
                  backgroundColor: `${ACCENT}15`,
                  color: ACCENT,
                }}
              >
                <svg
                  width={9}
                  height={9}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                locked
              </span>
            </div>
            <div
              style={{
                backgroundColor: SECONDARY,
                borderRadius: 14,
                padding: "14px 20px",
              }}
            >
              <span
                style={{
                  fontSize: 18,
                  fontFamily: jetbrainsMono,
                  color: MUTED,
                }}
              >
                MyAgent &middot; 0x705A...a796
              </span>
            </div>
          </div>

          {/* CTA button */}
          {isSuccess ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "16px 0",
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  backgroundColor: "#22C55E",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width={26}
                  height={26}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <span style={{ fontSize: 16, fontWeight: 600, color: "#22C55E" }}>
                Transaction complete
              </span>
            </div>
          ) : isConfirming ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "16px 0",
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  border: `3px solid ${ACCENT}`,
                  borderTopColor: "transparent",
                  borderRadius: "50%",
                  transform: `rotate(${spinnerRotation}deg)`,
                }}
              />
            </div>
          ) : (
            <button
              style={{
                backgroundColor: ACCENT,
                color: "white",
                border: "none",
                borderRadius: 16,
                padding: "18px 0",
                fontSize: 20,
                fontWeight: 600,
                fontFamily: quicksand,
                cursor: "pointer",
                boxShadow: `0 8px 24px ${ACCENT}33`,
              }}
            >
              {isConnected ? "Confirm swap" : "Connect wallet"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
