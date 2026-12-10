# selfbley

> 다양한 애니메이션으로 인터랙티브한 경험을 강조한 개인 포트폴리오

- [selfbley 배포 사이트](https://selfbley.vercel.app/)
- [Tistory 프로젝트 회고 글](https://endless-growth.tistory.com/55)

![selfbley 미리보기](public/selfbley.webp)

## 주요 기능

- **HOME**: 프로필, 취미, FAQ, 개발 철학, 기술 스택, 읽은 책을 섹션별 스크롤 애니메이션과 패럴랙스로 소개. 읽은 책 정보는 카카오 책 검색 API로 가져옴
- **PROJECT**: `ALL / TEAM / SINGLE` 필터로 프로젝트를 분류하고 썸네일, 배포 링크, 기술 스택, 설명을 제공
- **BOOK**: 개발 서적 리뷰와 학습 기록 상세 페이지
- **CONTACT**: Email, GitHub, Tistory 연락처 제공

## 기술 스택

- **Language**: TypeScript
- **Frontend**: React 19, React Router 7, styled-components, Motion(Framer Motion), Zustand
- **Backend**: Vercel Functions (카카오 책 검색 API 프록시)
- **Etc**: Vite, ESLint, Vercel

## 아키텍처

Atomic Design 패턴으로 컴포넌트를 나누고, 전역 상태는 Zustand store로 관리합니다. 프로젝트 데이터는 루트의 `db.json`을 직접 import하고, 카카오 API 키는 서버리스 함수(`api/search.js`) 안에만 둡니다.

```
selfbley
├─ api/              # Vercel Functions (카카오 책 검색 프록시)
├─ db.json           # 프로젝트 목록 데이터
├─ public/           # 이미지, 폰트, 비디오
└─ src/
   ├─ api/           # 클라이언트 API 호출
   ├─ components/
   │  ├─ atoms/      # Text, Button, Image 등 최소 단위
   │  ├─ molecules/  # atoms를 조합한 기능 블록
   │  ├─ organism/   # 여러 블록을 조합한 UI 섹션
   │  ├─ template/   # 페이지 레이아웃
   │  └─ transition/ # 페이지 전환 애니메이션
   ├─ pages/         # 라우트별 페이지
   ├─ stores/        # Zustand 전역 상태
   ├─ hooks/
   ├─ constants/
   ├─ styles/
   └─ types/
```

## 시작하기

### 요구 환경

- Node.js 18 이상 (Vite 6 요구 사항)

### 설치 및 실행

```bash
npm install
npm run dev
```

책 검색은 상대경로 `/api/search`로 요청합니다. 개발 모드에서는 Vite `server.proxy`가 `/api` 요청을 `http://localhost:8080`으로 넘기므로, 검색을 쓰려면 `api/search.js`를 8080 포트로 띄워야 합니다(예: `vercel dev --listen 8080`).

### 환경변수

`.env.example`을 복사해 `.env`를 만들고 값을 채웁니다.

```bash
cp .env.example .env
```

| 변수 | 필수 | 노출 | 설명 |
| --- | --- | --- | --- |
| `KAKAO_REST_API_KEY` | O | 서버 | 카카오 책 검색 API REST API 키 |

### 외부 연동

- **Kakao 책 검색 API**: `/api/search?isbn={ISBN13}` 요청을 `api/search.js`가 받아 카카오 API로 조회하고, 화면에서 쓰는 형태로 바꿔 돌려줍니다. API 키가 클라이언트에 노출되지 않습니다.
