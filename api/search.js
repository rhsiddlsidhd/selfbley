const KAKAO_REST_API_KEY = process.env.KAKAO_REST_API_KEY;

// 카카오 책 검색 응답 한 건을 클라이언트의 BookData 형태로 바꾼다.
const toBookData = (doc) => ({
  title: doc.title,
  author: doc.authors.join(", "),
  publisher: doc.publisher,
  description: doc.contents,
  image: doc.thumbnail,
  // 카카오는 "ISBN10 ISBN13"을 공백으로 붙여 준다. BOOK 페이지는 ISBN13으로 찾는다.
  isbn: doc.isbn.split(" ").pop(),
  link: doc.url,
  discount: String(doc.sale_price),
  pubdate: doc.datetime.slice(0, 10).replace(/-/g, ""),
});

const fetchKakaoBookByIsbn = async (isbn) => {
  const url = new URL("https://dapi.kakao.com/v3/search/book");
  url.searchParams.set("query", isbn);
  url.searchParams.set("target", "isbn");

  const res = await fetch(url, {
    headers: { Authorization: `KakaoAK ${KAKAO_REST_API_KEY}` },
  });

  const data = await res.json();

  if (!res.ok) {
    throw { status: res.status, message: data.message ?? "카카오 API 오류" };
  }

  if (data.documents.length === 0) {
    throw { status: 404, message: "해당 ISBN의 책을 찾을 수 없습니다." };
  }

  return toBookData(data.documents[0]);
};

const handler = async (req, res) => {
  try {
    const isbn = req.query.isbn;

    if (!isbn) {
      return res.status(400).json({
        success: false,
        message: "ISBN을 입력해주세요.",
        data: null,
      });
    }

    if (!KAKAO_REST_API_KEY) {
      throw { status: 500, message: "KAKAO_REST_API_KEY가 설정되지 않았습니다." };
    }

    const data = await fetchKakaoBookByIsbn(isbn);

    return res.status(200).json({ success: true, message: "검색 성공", data });
  } catch (e) {
    const { status = 500, message = "내부 서버 오류" } = e;
    return res.status(status).json({ success: false, message, data: null });
  }
};

export default handler;
