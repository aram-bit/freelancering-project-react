import { HiFolder, HiHome } from "react-icons/hi";
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="bg-secondary-0 row-start-1 row-span-2">
      <ul className="flex flex-col gap-y-4">
        <li>
          <CustomNavlink to="/owner/dashboard">
            <HiHome />
            <span>خانه</span>
          </CustomNavlink>
        </li>
        <li>
          <CustomNavlink to="/owner/projects">
            <HiFolder />
            <span> پروژه ها</span>
          </CustomNavlink>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
function CustomNavlink({children,to}) {
  const navlivkClass =
    "flex items-center gap-x-2 hover:bg-primary-100/50 hover:text-purple-900 px-2 py-1.5 rounded-lg transition-all duration-300";
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive
          ? `${navlivkClass}bg-primary-100/50 text-primary-900 `
          : `${navlivkClass} text-secondary-600`
      }
    >
      {children}
    </NavLink>
  );
}
