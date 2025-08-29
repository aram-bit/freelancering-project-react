import React from "react";
import useOwnerProjects from "./useOwnerProjects";
import Loading from "../../ui/Loading";
import truncateText from "../../utils/truncateText";
import toLocalDateShort from "../../utils/toLocalDateShort";
import { toPersianNumbersWithComma } from "../../utils/toPersianNumbers";
import ProjectRow from "./ProjectRow";
import Table from "../../ui/Table";

function ProjectTableV2() {
  //   const { isLoading, projects } = useOwnerProjects();
  //   if (isLoading) return <Loading />;
  const projects = [
    {
      title: "first",
      category: { title: "front-end" },
      budget: 1200,
      deadline: "2020/04/02",
      tags: ["ui", "front"],
      status: "CLOSE",
      freelancer: "",
      _id: 5,
      description: "a front end project",
    },
  ];
  if (!projects.length) return <Empty resourceName="پروژه" />;
  return (
    <Table>
      <Table.Header>
        <th>#</th>
        <th>عنوان پروژه</th>
        <th>دسته بندی</th>
        <th>بودجه</th>
        <th>ددلاین</th>
        <th>تگ ها</th>
        <th>فریلنسر</th>
        <th>وضعیت</th>
        <th>عملیات</th>
        <th>درخواست ها</th>
      </Table.Header>
      <Table.Body>
        {projects.map((project, index) => (
          <ProjectRow key={project._id} project={project} index={index} />
        ))}
      </Table.Body>
    </Table>
  );
}

export default ProjectTableV2;
