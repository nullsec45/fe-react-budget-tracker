import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const TableComponent = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;

  th, td {
    border: 1px solid ${theme.colors.border};
    padding: 12px;
    text-align: left;
  }

  /* Kolom terakhir (Action) */
  td:last-child {
    text-align: center;
    width: 50px;
  }
`;

export const TotalRowComponent = styled.div`
  font-weight: bold;
  background-color: #f8f9fa;
  text-align: center;
  padding: 15px;
  border: 1px solid ${theme.colors.border};
  border-top: none;
`;