import React, { FC } from "react";
import {
  ProjectButtonWrapper,
  ProjectDescriptionWrapper,
  ProjectItemWrapper,
  ProjectTitleWrapper,
} from "./Project.styled";

interface ProjectProps {
  title: string;
  description: string;
  href: string;
}

const Project: FC<ProjectProps> = ({ title, description, href }) => (
  <ProjectItemWrapper>
    <ProjectTitleWrapper>{title}</ProjectTitleWrapper>
    <ProjectDescriptionWrapper>{description}</ProjectDescriptionWrapper>
    <ProjectButtonWrapper href={href} target="_blank" rel="noreferrer nofollow">
      Go to project page
    </ProjectButtonWrapper>
  </ProjectItemWrapper>
);

export default Project;
