import React from "react";
import { useParams } from "react-router-dom";
import useProject from "../project/useProject";
import Loading from "../../ui/Loading";
import ProjectHeader from "../project/ProjectHeader";
import ProposalsTable from "../project/ProposalsTable";

function Project() {
  const { isLoading, project } = useProject();
  if (isLoading) return <Loading />;
  return (
    <div>
      <ProjectHeader project={project} />
      <ProposalsTable proposals={project.proposals} />
    </div>
  );
}

export default Project;
