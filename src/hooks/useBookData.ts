import { useEffect, useRef, useState } from "react";
import { BookData } from "../components/organism/BooksSection";
import { fetchApiHandler } from "../api/bookApi";

// 화면에 보이는 순서대로 둔다. ISBN13은 BOOK 페이지 bookReviews의 id와 같아야 한다.
const BOOK_ISBNS = [
  "9791169211567", // 우아한 타입스크립트 with 리액트
  "9791158394899", // 리액트 훅을 활용한 마이크로 상태 관리
  "9791191600759", // 쏙쏙 들어오는 함수형 코딩
  "9791158392239", // 모던 자바스크립트 Deep Dive
  "9788966263745", // 프론트엔드 성능 최적화 가이드
];

// enabled가 처음 true가 될 때 한 번만 요청한다.
// StrictMode 개발 모드의 effect 재실행이나 enabled 재변경으로 중복 요청하지 않는다.
const useBookData = (enabled: boolean) => {
  const [bookData, setBookData] = useState<BookData[]>([]);
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (!enabled || hasFetchedRef.current) return;
    hasFetchedRef.current = true;

    const fetchPromiseAll = async () => {
      const promises = BOOK_ISBNS.map((isbn) => fetchApiHandler(isbn));
      const responses = await Promise.all(promises);

      const data: BookData[] = responses
        .filter((res) => res.success)
        .map((res) => res.data);
      setBookData(data);
    };

    fetchPromiseAll();
  }, [enabled]);

  return { bookData };
};

export default useBookData;
