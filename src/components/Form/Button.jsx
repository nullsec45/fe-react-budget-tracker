import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const Button = styled.button`
  padding: 10px 15px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  height: 42px; 
  transition: background 0.2s;
  
  background-color: ${props => props.variant === 'icon' ? 'transparent' : theme.colors.primary};
  color: ${props => props.variant === 'icon' ? theme.colors.danger : theme.colors.white};

  &:hover {
    background-color: ${props => props.variant === 'icon' ? theme.colors.dangerBg : theme.colors.primaryHover};
  }
`;