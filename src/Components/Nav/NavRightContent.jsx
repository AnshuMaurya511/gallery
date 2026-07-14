import React from "react";

const NavRightContent = () => {
  return (
    <div className="text-white flex items-center justify-end lg:justify-normal gap-2.5 ">
      <button className="cursor-pointer">
        <i className="bg-gray-950 rounded-md p-2 text-2xl ri-search-line"></i>
      </button>

      <button className="cursor-pointer">
        <i className="bg-gray-950 rounded p-2 text-2xl ri-moon-line"></i>
      </button>

      <button className="font-medium flex items-center gap-2 bg-linear-to-r from-blue-500 to-rose-500/85 rounded-md py-2 px-4 active:hover:scale-105 cursor-pointer">
        <i className="text-xl ri-user-line"></i>Login
      </button>
    </div>
  );
};

export default NavRightContent;
