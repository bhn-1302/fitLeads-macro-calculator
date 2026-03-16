import styled from "styled-components";

export const ResultContainer = styled.div`
  max-width: 600px;
  margin: 30px auto;
  padding: 30px;
  border-radius: 10px;
  background: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  cursor: default;
`;

export const MacroGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 20px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const MacroCard = styled.div`
  padding: 18px;
  border-radius: 8px;
  background: ${({ color }) => color || "#f6f8fb"};
  text-align: center;
  color: #333;
`;

export const Value = styled.h3`
  margin-top: 6px;
  font-size: 22px;
`;
