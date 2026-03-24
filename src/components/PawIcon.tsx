import React from "react";

interface PawIconProps {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}

export const PawIcon: React.FC<PawIconProps> = ({
  size = 24,
  color = "currentColor",
  style,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-2 -2 28 28"
      fill={color}
      style={style}
    >
      {/* Main pad */}
      <path d="M12 20.5C14.5 20.5 16.5 18 16.5 14.5C16.5 11 14.5 9.5 12 9.5C9.5 9.5 7.5 11 7.5 14.5C7.5 18 9.5 20.5 12 20.5Z" />
      {/* Top right toe */}
      <path d="M17.5 9.5C19.433 9.5 21 7.486 21 5C21 2.515 19.433 1.5 17.5 1.5C15.567 1.5 14 2.515 14 5C14 7.486 15.567 9.5 17.5 9.5Z" />
      {/* Top left toe */}
      <path d="M6.5 9.5C8.433 9.5 10 7.486 10 5C10 2.515 8.433 1.5 6.5 1.5C4.567 1.5 3 2.515 3 5C3 7.486 4.567 9.5 6.5 9.5Z" />
      {/* Right side toe */}
      <path d="M22.5 16.5C23.881 16.5 25 14.709 25 12.5C25 10.291 23.881 9.5 22.5 9.5C21.119 9.5 20 10.291 20 12.5C20 14.709 21.119 16.5 22.5 16.5Z" />
      {/* Left side toe */}
      <path d="M1.5 16.5C2.881 16.5 4 14.709 4 12.5C4 10.291 2.881 9.5 1.5 9.5C0.119 9.5-1 10.291-1 12.5C-1 14.709 0.119 16.5 1.5 16.5Z" />
    </svg>
  );
};
