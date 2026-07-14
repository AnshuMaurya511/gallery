import React, { use, useEffect, useState } from "react";

const RightContent = (props) => {

  const [image, setImage] = useState([])
 
  
  const changeImage = () => {
    props.data.map((val)=>{
        setImage(val.download_url)
        
    })
  };

  useEffect(function callImage(){
    changeImage()
  })


  return (
    <div className="w-full relative text-white lg:m-3 mt-2  ">
      <img
       
        className=" object-cover  lg:h-full lg:w-full rounded-3xl opacity-90"
        src={image}
        alt="Mountain"
      />

      <div  onClick={()=>{
        changeImage()
      }} className="absolute rounded-3xl top-0 h-full w-full py-4 px-6 flex flex-col justify-end ">
        <div className="flex justify-between">
          <div className="rounded-md flex-row bg-black/80 flex px-5 py-1.5 gap-2.5 items-center">
            <div className="flex flex-nowrap">
              <div className="h-8 w-8">
                <img
                  className="h-full w-full object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1493863641943-9b68992a8d07?q=80&w=1158&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>
              <div className="h-8 w-8 ">
                <img
                  className="h-full w-full object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1493863641943-9b68992a8d07?q=80&w=1158&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>
              <div className="h-8 w-8 ">
                <img
                  className="h-full w-full object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1493863641943-9b68992a8d07?q=80&w=1158&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>
            </div>
            <div className="flex flex-col">
              500+
              <span className="text-gray-400 font-medium">Photos</span>
            </div>
          </div>

          <div className="flex items-center rounded-md gap-1.5 py-1.5 px-5 bg-black/80">
            <i className="text-3xl text-red-500/85 font-bold ri-heart-line"></i>
            <p className="flex flex-col">
              1.2K
              <span className="text-gray-300/70">Likes</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightContent;
