import React from "react";
import NavCenterContent from "./NavCenterContent";
import NavRightContent from "./NavRightContent";

const Navbar = () => {
  return (
    <header className="lg:sticky top-0 z-10 bg-black">
      <nav className=" flex flex-col lg:flex-row justify-between text-yellow-500 lg:items-center py-2 px-4 lg:px-5 lg:py-3">
        <div>
          <h1 className="flex gap-1 items-center ">
            <i className="text-2xl font-medium ri-camera-4-line"></i>
            <span className="tracking-wide">GALLERY</span>
          </h1>
        </div>

        <NavCenterContent />

        <NavRightContent />
      </nav>
    </header>
  );
};

export default Navbar;
