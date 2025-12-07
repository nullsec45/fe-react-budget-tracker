import styled from 'styled-components';
import { theme } from '../../styles/theme';


export const Container = styled.div`
  max-width: 600px;
  margin: 40px auto;
  background: ${theme.colors.white};
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  font-family: -apple-system, sans-serif;
  color: ${theme.colors.text};
`;

export const Title = styled.h3`
  margin: 0 0 10px 0;
  font-size: 1.25rem;
`;

export const SubTitle = styled.h4`
  margin: 20px 0 10px 0;
  font-size: 1.1rem;
`;

export const Row = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  align-items: flex-end;
  margin-bottom: ${theme.spacing.md};
`;

export const Divider = styled.hr`
  border: 0;
  border-top: 1px solid ${theme.colors.grayLight};
  margin: 25px 0;
`;