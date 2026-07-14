import React from "react";

const LeftContent = () => {
  return (
    <div className="md:min-w-1/3 ml-2">
      <div className=" bg-gray-600/30 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-blue-500 text-sm">
        <i className="text-blue-500 text-lg ri-sun-line"></i>
        <span>Capture.</span>
        <span>Inspire.</span>
        <span>Repeat.</span>
      </div>

      <div className="tracking-wide gap-2 py-3 px-2 text-white text-4xl md:text-5xl flex flex-col font-bold ">
        Explore Beautiful
        <span className="text-blue-500/85">Moments</span>
        <p className="text-sm font-normal tracking-normal text-gray-300/70 lg:text-xl">
          Discover a curated collections of stunning photos from talented
          photogarphers around the world
        </p>
      </div>

      <div className="flex gap-4 pt-5">
        <button className="text-white flex gap-1 items-center rounded-lg bg-linear-120 from-blue-500 to-blue-400 px-5 py-2">
          <i className="text-lg ri-image-2-line"></i>
          Explore Gallery
        </button>

        <button className="flex text-white gap-1 items-center rounded-lg px-5 py-2 border border-gray-400/75">
          <i className="text-lg ri-play-line"></i>
          View Categories
        </button>
      </div>
    </div>
  );
};

export default LeftContent;
