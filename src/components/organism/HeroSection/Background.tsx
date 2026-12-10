import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";
import styled from "styled-components";
import useVideoIsReady from "../../../hooks/useVideoIsReady";
import useActiveIndex from "../../../hooks/useActiveIndex";
import ImageLoading from "../../molecules/ImageLoading";

const videoLabels = ["tennis", "snowboard", "run", "programming"];

const Background = ({
  isInView,
  onLoaded,
}: {
  isInView: boolean;
  onLoaded: () => void;
}) => {
  // canplaythrough는 seek 때마다 다시 오므로 이벤트 횟수가 아니라 준비된 영상 index를 센다.
  const readyIndexesRef = useRef<Set<number>>(new Set());
  const videoRefs = useRef<(HTMLVideoElement | null)[]>(
    new Array(videoLabels.length).fill(null)
  );

  const { isLoaded, handleVideoLoaded } = useVideoIsReady();

  // 로딩 화면이 걷힌 뒤에 전환을 시작해야 항상 첫 영상부터 보인다.
  const { activeIndex } = useActiveIndex({
    isInView: isInView && isLoaded,
    max: videoLabels.length,
  });

  const markVideoReady = (index: number) => {
    const readyIndexes = readyIndexesRef.current;
    if (readyIndexes.has(index)) return;

    readyIndexes.add(index);
    if (readyIndexes.size === videoLabels.length) handleVideoLoaded();
  };

  useEffect(() => {
    if (isLoaded) onLoaded();
  }, [isLoaded, onLoaded]);

  useEffect(() => {
    if (!videoRefs.current) return;
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      // 새로 보이는 영상만 처음으로 되돌린다. 나머지를 seek하면 다시 읽고 디코딩한다.
      if (i === activeIndex) {
        video.currentTime = 0;
        if (video.paused) video.play();
      }

      if (i !== activeIndex && !video.paused) video.pause();
    });
  }, [activeIndex]);

  return (
    <Videowrapper>
      <ImageTransitionLoaderContainer>
        {!isLoaded && <ImageLoading />}
      </ImageTransitionLoaderContainer>
      {isInView &&
        videoLabels.map((label, i) => {
          return (
            <Video
              key={i}
              ref={(el) => {
                videoRefs.current[i] = el;
              }}
              muted
              // 보이는 영상만 자동 재생한다. 나머지는 preload로 미리 받아 두고 전환 때 재생한다.
              autoPlay={i === activeIndex}
              loop
              playsInline
              preload="auto"
              onCanPlayThrough={() => markVideoReady(i)}
              animate={{ opacity: i === activeIndex ? 1 : 0 }}
            >
              {/* 영상 하나가 실패해도 로딩 화면이 남지 않도록 실패도 준비로 센다. */}
              <source
                src={`/video/${label}.webm`}
                type="video/webm"
                onError={() => markVideoReady(i)}
              />
            </Video>
          );
        })}
    </Videowrapper>
  );
};

export default React.memo(Background);

const Videowrapper = styled.div`
  position: fixed;
  top: 0;
  width: 100vw;
  height: 100vh;
  min-height: 100vh;
  z-index: -1;
`;

const Video = styled(motion.video)`
  width: 100%;
  height: 100%;
  position: absolute;
  object-fit: cover;
`;

const ImageTransitionLoaderContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
`;
