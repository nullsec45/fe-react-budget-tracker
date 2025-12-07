import React from 'react';
import styled from 'styled-components';
import { theme } from '../../styles/theme';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const Label = styled.label`
  font-weight: 600;
  margin-bottom: 5px;
  font-size: 0.9rem;
`;

const StyledInput = styled.input`
  padding: 10px;
  border: 1px solid ${theme.colors.border};
  border-radius: 4px;
  font-size: 1rem;
  width: 100%;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
  }
`;

export const Input = ({ label, ...props }) => (
  <Wrapper>
    {label && <Label>{label}</Label>}
    <StyledInput {...props} />
  </Wrapper>
);