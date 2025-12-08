import styled from 'styled-components';
import { theme } from '../../styles/theme';

const AlertBox = styled.div`
  padding: 15px;
  border-radius: 5px;
  background-color: ${theme.colors.dangerBg};
  color: #721c24;
  border: 1px solid ${theme.colors.dangerBorder};
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
`;

export const Alert = ({ title, message }) => (
  <AlertBox>
    <span style={{ fontSize: '1.5rem' }}>❌</span>
    <div>
      <strong>{title}  : </strong> {message}
    </div>
  </AlertBox>
);