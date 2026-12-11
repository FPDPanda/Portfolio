import styled from "styled-components";

export const ProjectsWrapper = styled.div``;

export const ProjectsTitleWrapper = styled.h1`
  font-family: Assistant, sans-serif;
  text-align: center;
  font-size: min(120px, 17vw);
  font-weight: 400;
  margin-top: 200px;

  @media screen and (max-width: 1300px) {
    margin-bottom: 60px;
  }
`;

export const ProjectsContentWrapper = styled.ul`
  height: fit-content;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: stretch;
  gap: 3vh 3vw;
  margin: 10vh 0;
  padding: 0;
`;
