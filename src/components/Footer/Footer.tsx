import styled from "styled-components";

const FooterContainer = styled.footer`
  margin-top: 60px;
  padding: 20px;
  text-align: center;
  font-size: 14px;
  color: #777;
`;

export default function Footer() {
  return (
    <FooterContainer>
      FitLeads • Ferramentas digitais para personal trainers
    </FooterContainer>
  );
}
