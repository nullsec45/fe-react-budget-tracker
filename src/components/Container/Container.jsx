import React from "react";
import styled from "styled-components";

const StyledContainer=styled.div `
    // margin:0 auto;
    // padding:1rem;

    max-width: 600px;
    margin: 40px auto;
    background: ${theme.colors.white};
    padding: 25px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    font-family: -apple-system, sans-serif;
    color: ${theme.colors.text};
`;

const Container= ({ children }) => {
    return <StyledContainer>{children}</StyledContainer>
}