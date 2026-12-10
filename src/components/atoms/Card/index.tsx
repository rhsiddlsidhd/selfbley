import React from "react";
import styled from "styled-components";
import useScreenStore, { Mode } from "../../../stores/screenStore";

const Card = ({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) => {
  const mode = useScreenStore((state) => state.mode);

  return (
    <CardWrapper onClick={onClick} $mode={mode}>
      {children}
    </CardWrapper>
  );
};

export default Card;

// 카드가 들어가는 영역은 높이 100vh로 고정이다. 너비만으로 크기를 정하면 가로 화면에서 화면보다 커진다.
// 그래서 화면 높이(헤더와 위아래 여백 8rem 제외)에 맞는 너비를 상한으로 둔다. 높이는 aspect-ratio가 정한다.
const CARD_WIDTH_RATIO: Record<Mode, number> = { mobile: 5, tablet: 4, desktop: 2 };

const CardWrapper = styled.div<{ $mode: Mode }>`
  width: min(
    calc(100% / 6 * ${({ $mode }) => CARD_WIDTH_RATIO[$mode]}),
    calc((100dvh - 8rem) * 3 / 4)
  );
  /* BookCard가 카드 너비에 따라 설명 표시 여부를 정한다. */
  container-type: inline-size;

  min-width: 200px;
  max-width: 575px;
  aspect-ratio: 3/4;
  box-shadow: rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;
  background-color: ${({ theme }) => theme.COLORS.white};
  color: ${({ theme }) => theme.COLORS.black};
  cursor: pointer;
  margin: auto;

  &:hover {
    background-color: ${({ theme }) => theme.COLORS.orange};
    p {
      color: ${({ theme }) => theme.COLORS.white};
    }
  }
`;
