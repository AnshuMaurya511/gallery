import React from "react";
import LeftContent from "./LeftContent";
import RightContent from "./RightContent";

const UpperContent = (props) => {
  return (

    

    <div className="lg:max-h-3/4 h-full flex gap-1.5 m-3 flex-col lg:flex-row bg-[url(https://images.unsplash.com/13/unsplash_523b2af0710a7_1.JPG?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] rounded-3xl px-1 py-2">
      {props.data.map((val)=>{

      })}
      <LeftContent />
      <RightContent data={props.data} />
    </div>
  );
};

export default UpperContent;
