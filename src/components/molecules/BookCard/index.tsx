import { styled } from "styled-components";

import { useNavigate } from "react-router";
import { BookData } from "../../organism/BooksSection";
import React, { useCallback } from "react";
import Thumbnail from "../Thumbnail";
import Text from "../../atoms/Text";
import Image from "../../atoms/Image";
import useBookStore from "../../../stores/bookStore";
import Card from "../../atoms/Card";

const BookCard = React.memo(({ book }: { book: BookData }) => {
  const { title, description, image, author, publisher } = book;
  const navigate = useNavigate();
  const addBook = useBookStore((state) => state.addBook);
  const handleClick = useCallback(
    (book: BookData) => {
      addBook(book);
      navigate(`/book?q=${book.isbn}`);
    },
    [addBook, navigate]
  );

  return (
    <Card onClick={() => handleClick(book)}>
      <Thumbnail $height="60%" $width="100%">
        <Image src={image} alt={title} />
      </Thumbnail>

      <Description>
        <Text $clamp={2} $fontWeight="bold" $fontSize="lg">
          {title}
        </Text>
        <div>
          <Text $opacity={0.5} $fontSize="sm">
            {author} 지음
          </Text>
          <Text $opacity={0.5} $fontSize="sm">
            {publisher}
          </Text>
          <BookDescription>
            <Text $clamp={5} $fontSize="sm">
              {description}
            </Text>
          </BookDescription>
        </div>
      </Description>
    </Card>
  );
});

export default BookCard;

// 제목, 저자와 출판사, 설명을 위에서부터 붙여 쌓는다. 남는 공간은 아래로 간다.
const Description = styled.div`
  height: 40%;
  padding: 0.5rem;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 0.5rem;
  overflow: hidden;

  /* 작은 카드에서 제목 두 줄이 줄어들어 저자 줄과 겹치지 않게 한다. */
  & > * {
    flex-shrink: 0;
  }
`;

// 전역 화면 mode가 아니라 카드 자체 너비로 설명 표시를 정한다.
// 768px 태블릿 세로 화면처럼 카드는 큰데 mode가 mobile로 잡히는 경우에도 설명을 보여 준다.
const BookDescription = styled.div`
  margin-top: 0.5rem;

  @container (max-width: 360px) {
    display: none;
  }
`;
