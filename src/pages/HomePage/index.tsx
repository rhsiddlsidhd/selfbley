import { useCallback, useState } from "react";
import { motion } from "motion/react";

import styled from "styled-components";
import HeroSection from "../../components/organism/HeroSection";
import HashTagSection from "../../components/organism/HashTagSection";
import FAQSection from "../../components/organism/FAQSection";
import DevPhilosophySection from "../../components/organism/DevPhilosophySection";
import TechnologiesSection from "../../components/organism/TechnologiesSection";
import BooksSection from "../../components/organism/BooksSection";

export type AnimationProgressTypes =
  | "INITIAL"
  | "SCALE"
  | "SLIDE"
  | "FADE"
  | "PENDING"
  | "FLIP";

const HomePage = () => {
  const [animationProgress, setAnimationProgress] =
    useState<AnimationProgressTypes>("INITIAL");
  // 히어로 영상 요청이 끝난 뒤에 책 데이터를 받는다.
  // 먼저 받으면 책 API 요청이 브라우저 연결을 차지해 영상 로딩이 늦어진다.
  const [isHeroLoaded, setIsHeroLoaded] = useState(false);
  const handleHeroLoaded = useCallback(() => setIsHeroLoaded(true), []);

  return (
    <motion.div
      style={{
        position: "relative",
      }}
    >
      <ScreenReveal
        initial={{ scale: 0.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, delay: 2.5 }}
        onAnimationComplete={() => setAnimationProgress("SCALE")}
      />
      <HeroSection
        animationProgress={animationProgress}
        onLoaded={handleHeroLoaded}
      />
      <HashTagSection />
      <FAQSection />
      <DevPhilosophySection />
      <TechnologiesSection />
      <BooksSection prefetch={isHeroLoaded} />
    </motion.div>
  );
};

export default HomePage;

const ScreenReveal = styled(motion.div)`
  position: fixed;
  top: 0;
  width: 100vw;
  height: 100vh;
  z-index: 1;
  pointer-events: none;
  box-shadow: 0 0 0 200vmax rgba(0, 0, 0, 1);
`;
