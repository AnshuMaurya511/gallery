import React from "react";
import Card from "./Card";

const Frame = (props) => {
  return (
    <div className="flex flex-wrap gap-2.5 justify-center">
      {props.data.map((val, idx) => {
        return <Card key={idx} image={val.download_url} link={val.url} />;
      })}
    </div>
  );
};

export default Frame;
