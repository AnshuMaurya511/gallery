import React from "react";

const Card= (props) => {
  return (
    <div className="overflow-hidden">
      <a href={props.link} className="cursor-pointer">
        <img className="object-cover h-56" src={props.image} alt=""
       />
      </a>
    </div>
  );
};

export default Card;
