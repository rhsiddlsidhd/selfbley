import styled from "styled-components";
import Memo from "../../atoms/Memo";
import { useState, type PointerEvent } from "react";
import { faqList, memoConfig } from "./constant";

const FAQList = () => {
  const [clickedIndex, setClickedIndex] = useState<number | null>(null);

  // 마우스는 hover로 열고 닫는다. 터치와 펜은 hover가 없으므로 탭할 때마다 열고 닫는다.
  // 탭할 때도 브라우저가 mouseenter를 흉내 내서 보내므로, 마우스 이벤트 대신 pointerType으로 구분한다.
  const toggle = (i: number) =>
    setClickedIndex((prev) => (prev === i ? null : i));
  const pointerHandlers = (i: number) => ({
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType === "mouse") setClickedIndex(i);
    },
    onPointerLeave: (e: PointerEvent) => {
      if (e.pointerType === "mouse") setClickedIndex(null);
    },
    onPointerUp: (e: PointerEvent) => {
      if (e.pointerType !== "mouse") toggle(i);
    },
  });
  return (
    <>
      {faqList.map(({ question, answer }, i) => {
        return (
          <MemoContainer key={i}>
            <Memo
              initial={{ opacity: 0 }}
              animate={{ opacity: clickedIndex !== i ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              {...pointerHandlers(i)}
              role="button"
              tabIndex={0}
              aria-expanded={clickedIndex === i}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                toggle(i);
              }}
              $left={memoConfig[i].left}
              $top={memoConfig[i].top}
            >
              ❓ 질문 {i + 1} : {question}
            </Memo>
            <Memo
              initial={{ opacity: 0 }}
              animate={{ opacity: clickedIndex === i ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              {...pointerHandlers(i)}
              $left={memoConfig[i].left}
              $top={memoConfig[i].top}
              style={{ fontSize: "clamp(1rem, 1.34vw, 1.68rem)" }}
            >
              💬 {answer}
            </Memo>
          </MemoContainer>
        );
      })}
    </>
  );
};

export default FAQList;

const MemoContainer = styled.section`
  position: relative;
  height: 100vh;
`;
