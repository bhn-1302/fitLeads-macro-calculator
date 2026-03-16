import styled from "styled-components";

export const FormContainer = styled.form`
max-width: 500px;
margin: 40px auto;
padding: 30px;
border-radius: 10px;
background: #ffffff;
box-shadow: 0 4px 12px rgba(0,0,0,0.08);
cursor: default;

display: flex;
flex-direction: column;
gap: 16px;
`;

export const Input = styled.input`
  padding: 12px;
  border-radius: 6px;
  border: 1px solid #ddd;
  font-size: 14px;
`;

export const Select = styled.select`
padding: 12px;
border-radius: 6px;
border: 1px solid #ddd
font-size: 14px
`;

export const Button = styled.button`
  margin-top: 10px;
  padding: 14px;
  border-radius: 8px;
  border: none;
  background: #0a7cff;
  color: white;
  font-weight: 600;
  cursor: pointer;

  transition: 0.2s;

  &:hover {
    background: #0663cc;
  }
`;
