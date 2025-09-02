import { NavLink } from "react-router-dom";

function CustomNavlink({ children, to }) {
  const navlivkClass =
    "flex items-center gap-x-2 hover:bg-primary-100/50 hover:text-purple-900 px-2 py-1.5 rounded-lg transition-all duration-300";
  return (
    <li>
      {" "}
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
    </li>
  );
}
export default CustomNavlink;
