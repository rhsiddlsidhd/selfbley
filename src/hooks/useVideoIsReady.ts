import { useEffect, useState } from "react";

const useVideoIsReady = () => {
  const [loaded, setLoaded] = useState(false);
  // 영상이 오류 없이 로딩 상태에 멈추면 준비 이벤트가 끝내 오지 않는다.
  // 로딩 화면이 스크롤을 막으므로 이 시간이 지나면 영상 준비와 관계없이 걷는다.
  const MAX_LOADING_TIME = 8000;

  useEffect(() => {
    const maxTimer = setTimeout(() => {
      setLoaded(true);
    }, MAX_LOADING_TIME);

    return () => clearTimeout(maxTimer);
  }, []);

  const handleVideoLoaded = () => {
    setLoaded(true);
  };

  return { isLoaded: loaded, handleVideoLoaded };
};

export default useVideoIsReady;
