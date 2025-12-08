import React from 'react';
import styled from 'styled-components';
import { theme } from '../../styles/theme';
import { FaCheckCircle, FaExclamationTriangle, FaExclamationCircle } from 'react-icons/fa';

const BarContainer = styled.div`
  background-color: ${theme.colors.grayLight};
  border-radius: 20px;
  height: 20px;
  width: 100%;
  margin: 15px 0;
  overflow: hidden;
`;

const BarFill = styled.div`
  height: 100%;
  width: ${props => Math.min(props.percent, 100)}%;
  background-color: ${theme.colors.warning};
  text-align: center;
  color: ${theme.colors.white};
  font-size: 12px;
  line-height: 20px;
  font-weight: bold;
  transition: width 0.3s ease-in-out;
`;

const StatusText = styled.div`
  margin-bottom: 1rem;
`;

const Badge = styled.span`
  background-color: ${theme.colors.warning};
  color: ${theme.colors.warningText};
  padding: 4px 8px;
  border-radius: 4px;
  font-weight: bold;
  font-size: 0.8rem;
  margin-left: 5px;
`;

const ProgressBar = ({ percentage, status }) => {
  let statusInfo = {
    color: '#2ecc71', // Default Hijau (Safe)
    label: 'SAFE',
    icon: <FaCheckCircle />
  };

  if (status === 'danger') {
    statusInfo = {
      color: '#e74c3c', // Merah (Danger)
      label: 'DANGER',
      icon: <FaExclamationCircle />
    };
  } else if (status == 'warning') {
    statusInfo = {
      color: '#f1c40f', // Kuning/Orange (Warning)
      label: 'WARNING',
      icon: <FaExclamationTriangle />
    };
  }

  return (
    <>
        <BarContainer>
          <BarFill 
              percent={percentage} 
              style={{ backgroundColor: statusInfo.color }} 
          >
            {percentage > 0 && `${percentage}%`}
          </BarFill>
        </BarContainer>

        <StatusText>
          <strong>Status: </strong>
          
          <span 
            style={{ 
              color: statusInfo.color, 
              fontWeight: 'bold', 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '5px'
            }}
          >
            {statusInfo.icon} {statusInfo.label}
          </span>
        </StatusText>
    </>  
  )
}

export default ProgressBar;