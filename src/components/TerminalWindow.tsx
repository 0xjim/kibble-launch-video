import React from "react";
import { TERMINAL_BG, TERMINAL_TITLE, TERMINAL_DOT } from "../constants";
import { jetbrainsMono } from "../fonts";

interface TerminalWindowProps {
  children: React.ReactNode;
  width?: string;
  style?: React.CSSProperties;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  children,
  width = "88%",
  style,
}) => {
  return (
    <div
      style={{
        width,
        backgroundColor: TERMINAL_BG,
        borderRadius: 16,
        overflow: "hidden",
        ...style,
      }}
    >
      {/* Title bar */}
      <div
        style={{
          backgroundColor: TERMINAL_TITLE,
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: TERMINAL_DOT,
          }}
        />
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: TERMINAL_DOT,
          }}
        />
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: TERMINAL_DOT,
          }}
        />
      </div>
      {/* Content */}
      <div
        style={{
          padding: "20px 24px",
          fontFamily: jetbrainsMono,
          fontSize: 14,
          minHeight: 260,
        }}
      >
        {children}
      </div>
    </div>
  );
};
