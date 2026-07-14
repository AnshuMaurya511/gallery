import axios from 'axios'
import UpperContent from "./UpperContent/UpperContent";
import LowerContent from "./LowerContent/LowerContent";
import React, { useEffect, useState } from 'react'

const Main = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);

  const getData = async () => {
    const Response = await axios.get(
      `https://picsum.photos/v2/list?page=${page}&limit=9`,
    );

    setData(Response.data);
  };

  useEffect(function call() {
    getData();
  }, [page]);

  return (
    <div className="m-5 lg:h-[60vh] ">
      <UpperContent data={data} />
      <LowerContent data={data} page={page} setPage={setPage}/>
    </div>
  );
};

export default Main;
