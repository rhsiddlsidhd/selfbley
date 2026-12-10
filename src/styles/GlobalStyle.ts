import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        ::-webkit-scrollbar{
            display: none;
        }
    }
    /* 고정 헤더 높이. 헤더는 768px보다 넓을 때만 위에 있다(useScreenMode, MobileHeader 참고). */
    :root {
      --header-height: 0px;
    }
    @media (min-width: 769px) {
      :root {
        --header-height: 2.625rem;
      }
    }
    body{
      background-color: black;
      color: white;
    position: relative;
    }
 
`;
export default GlobalStyle;
