import React from "react";
import { HiArrowRight } from "react-icons/hi";
import useMoveBack from "../hooks/useMoveBack";
import ProposalsTable from "./ProposalsTable";

function ProjectHeader({ project }) {
    const moveBack=useMoveBack()
  return (
    <div className="flex items-center gap-x-4 mb-8">
      <button onClick={moveBack}>
        <HiArrowRight className="h-5 w-5 text-primary-500" />
      </button>
      <h1 className="font-black text-secondary-700 text-xl">
        لیست درخواست های پروژه {project.title}
      </h1>
    </div>
  );
}

export default ProjectHeader;
