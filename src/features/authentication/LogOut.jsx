import React from "react";
import { HiArrowRightOnRectangle } from "react-icons/hi2";

function LogOut() {
  return (
    <button>
      <HiArrowRightOnRectangle className="w-5 h-5 text-secondary-500 hover:text-error" />
    </button>
  );
}

export default LogOut;
