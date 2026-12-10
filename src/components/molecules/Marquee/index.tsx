import styled from "styled-components";
import { motion } from "motion/react";
import { COLORS_KEY, FONT_SIZE_KEY } from "../../../types/style";
import Text from "../../atoms/Text";

export interface MarqueeTextProps {
  text: string;
  reverse?: boolean;
  deg?: number;
  fontSize?: FONT_SIZE_KEY;
  bgColor?: COLORS_KEY;
}

const Marquee = ({
  deg = 0,
  reverse = false,
  text,
  fontSize,
  bgColor,
}: MarqueeTextProps) => {
  const marqueeAnimation = {
    x: reverse ? [0, "50%"] : [0, "-50%"],
    transition: {
      duration: 25,
      ease: "linear",
      repeat: Infinity,
    },
  };
  //
  return (
    <MarqueeContainer $deg={deg} $reverse={reverse} $fontSize={fontSize}>
      <MarqueeTrack
        animate={marqueeAnimation}
        transition={{ ease: "linear" }}
        $bgColor={bgColor}
      >
        {Array.from({ length: 4 }, (_, i) => {
          return (
            <Text $fontWeight="bold" key={i}>
              {text}
            </Text>
          );
        })}
      </MarqueeTrack>
    </MarqueeContainer>
  );
};

export default Marquee;

const MarqueeContainer = styled.div<{
  $deg: number;
  $reverse: boolean;
  $fontSize?: FONT_SIZE_KEY;
}>`
  display: flex;
  justify-content: ${({ $reverse }) => ($reverse ? "end" : "start")};
  transform: ${({ $deg }) => `rotate(${$deg}deg)`};

  /* 기본 크기는 너비로만 정해서 가로 화면에서 섹션 높이를 넘었다. 화면 높이의 35%를 상한으로 둔다. */
  font-size: ${({ theme, $fontSize }) =>
    $fontSize
      ? theme.FONT_SIZE[$fontSize]
      : "min(clamp(4rem, 25vw, 14rem), 35dvh)"};
  /* overflow: hidden; */
`;

const MarqueeTrack = styled(motion.div)<{ $bgColor?: COLORS_KEY }>`
  white-space: nowrap;
  display: flex;
  background-color: ${({ theme, $bgColor }) =>
    $bgColor ? theme.COLORS[$bgColor] : theme.COLORS.black};

  /* 반복 문구 사이 간격. gap 대신 항목마다 같은 여백을 줘야 -50% 이동 시 이음매가 맞는다. */
  & > * {
    padding-right: 0.5em;
  }
`;
