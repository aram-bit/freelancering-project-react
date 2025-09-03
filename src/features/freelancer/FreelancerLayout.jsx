import React from "react";
import AppLayOut from "../../ui/AppLayOut";
import Sidebar from "../../ui/Sidebar";
import CustomNavlink from "../../ui/CustomNavlink";
import { HiFolder, HiHome } from "react-icons/hi";

function FreelancerLayout() {
  return (
    <AppLayOut>
      <Sidebar>
        <CustomNavlink to="dashboard">
          <HiHome />
          <span>خانه</span>
        </CustomNavlink>

        <CustomNavlink to="projects">
          <HiFolder />
          <span> پروژه ها</span>
        </CustomNavlink>

        <CustomNavlink to="proposals">
          <HiFolder />
          <span> درخواست ها</span>
        </CustomNavlink>
      </Sidebar>
    </AppLayOut>
  );
}

export default FreelancerLayout;
