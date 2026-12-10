import React from "react";
import styled from "styled-components";

import { motion, TargetAndTransition, Transition } from "motion/react";
import useScreenStore, { Mode } from "../../../stores/screenStore";

interface MemoProps {
  children: React.ReactNode;
  initial?: TargetAndTransition;
  animate?: TargetAndTransition;
  transition?: Transition;
  onClick?: () => void;
  onPointerEnter?: (e: React.PointerEvent) => void;
  onPointerLeave?: (e: React.PointerEvent) => void;
  onPointerUp?: (e: React.PointerEvent) => void;
  onKeyDown?: (e: React.KeyboardEvent) => void;
  role?: string;
  tabIndex?: number;
  "aria-expanded"?: boolean;
  $top?: number;
  $left?: number;
  style?: React.CSSProperties;
}

type Props = Omit<MemoProps, "children"> & { $mode: Mode };

const Memo = ({
  children,
  initial,
  animate,
  transition,
  $left,
  $top,
  onClick,
  onPointerEnter,
  onPointerLeave,
  onPointerUp,
  onKeyDown,
  role,
  tabIndex,
  "aria-expanded": ariaExpanded,
  style,
}: MemoProps) => {
  const mode = useScreenStore((state) => state.mode);
  return (
    <MemoBox
      style={{
        cursor: onClick || onPointerEnter || onPointerUp ? "pointer" : "none",
        ...style,
      }}
      initial={initial}
      animate={animate}
      transition={transition}
      onClick={onClick}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerUp={onPointerUp}
      onKeyDown={onKeyDown}
      role={role}
      tabIndex={tabIndex}
      aria-expanded={ariaExpanded}
      $mode={mode}
      $left={$left}
      $top={$top}
    >
      {children}
    </MemoBox>
  );
};

export default Memo;

const MemoBox = styled(motion.div)<Props>`
  ${({ theme, $mode }) =>
    $mode !== "desktop" ? theme.responseWidth(4) : theme.responseWidth(2)};
  font-size: ${({ theme }) => theme.FONT_SIZE.clamp5};
  position: absolute;
  display: flex;
  /* 위쪽에 붙는 메모가 고정 헤더에 가리지 않게 한다. */
  top: ${({ $top }) => `max(${$top}%, var(--header-height))`};
  left: ${({ $mode, $left }) =>
    $mode !== "desktop" ? `calc(100% / 6 * 1)` : `calc(100% / 6 * ${$left})`};
  word-break: keep-all;
  font-weight: bold;
  padding: 12px 18px;
  backdrop-filter: blur(20px);
  cursor: pointer;
  border-radius: 10px;
  box-shadow: "0 4px 10px rgba(0,0,0,0.3)";
`;
