import React from "react";
import AppLayOut from "../../ui/AppLayOut";
import Sidebar from "../../ui/Sidebar";
import CustomNavlink from "../../ui/CustomNavlink";
import { HiFolder, HiHome, HiOutlineViewGrid, HiUsers } from "react-icons/hi";

function AdminLayout() {
  return (
    <AppLayOut>
      <Sidebar>
        <CustomNavlink to="dashboard">
          <HiHome />
          <span>خانه</span>
        </CustomNavlink>
        <CustomNavlink to="users">
          <HiUsers />
          <span> کاربران</span>
        </CustomNavlink>
        <CustomNavlink to="projects">
          <HiFolder />
          <span> پروژه ها</span>
        </CustomNavlink>

        <CustomNavlink to="proposals">
          <HiOutlineViewGrid />
          <span> درخواست ها</span>
        </CustomNavlink>
      </Sidebar>
    </AppLayOut>
  );
}

export default AdminLayout;
