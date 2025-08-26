import React from "react";
// import ProjectTable from "../projects/ProjectTable";
import ProjectTableV2 from "../projects/ProjectTable-v2";
import ProjectsHeader from "../projects/ProjectsHeader";

function Projects() {
  return (
    <div>
      <ProjectsHeader />
      <ProjectTableV2 />
    </div>
  );
}

export default Projects;
