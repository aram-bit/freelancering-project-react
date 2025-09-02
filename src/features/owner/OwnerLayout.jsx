import React from "react";
import AppLayOut from "../../ui/AppLayOut";
import Sidebar from "../../ui/Sidebar";
import CustomNavlink from "../../ui/CustomNavlink";
import { HiFolder, HiHome } from "react-icons/hi";
function OwnerLayout() {
  return (
    <AppLayOut>
      <Sidebar>
        <CustomNavlink to="/owner/dashboard">
          <HiHome />
          <span>خانه</span>
        </CustomNavlink>

        <CustomNavlink to="/owner/projects">
          <HiFolder />
          <span> پروژه ها</span>
        </CustomNavlink>
      </Sidebar>
    </AppLayOut>
  );
}

export default OwnerLayout;
