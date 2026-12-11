import styled from "styled-components";

export const ProjectItemWrapper = styled.li`
  position: relative;
  min-height: 18rem;
  padding: 1.5rem 0;
  width: 23rem;
  transition: 0.2s;
  background-color: #fff;
  box-shadow: 0 2px 4px 2px hsla(0, 0%, 89.4%, 0.5);
  border-radius: 15px;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;
  font-family: Assistant, sans-serif;

  & > * {
    margin-bottom: 1vh;
    text-align: center;
  }
`;

export const ProjectTitleWrapper = styled.h2`
  font-size: 1.5rem;
`;

export const ProjectDescriptionWrapper = styled.p`
  margin: auto;
  width: 90%;
`;

export const ProjectButtonWrapper = styled.a`
  text-decoration: none;
  padding: 0.5rem 1.5rem;
  border-radius: 2rem;
  color: #fff;
  background-color: #2591cf;
  transition: 0.3s;

  &:hover {
    background-color: #2ab1ff;
  }
`;
