import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`

  *{
    margin:0;
    padding:0;
    box-sizing:border-box;
  }

  body{
    font-family: Arial, Helvetica, sans-serif;
    background:#f4f6f8;
    color:#222;
  }

  h1{
    margin-bottom:20px;
  }

  h2{
    margin-bottom:16px;
  }

`;
