import axiox from "axios";
import { lazy, Suspense } from "react";
// import Frame from "./Frame";
const Frame = lazy(() => import("./Frame"));

const LowerContent = (props) => {
  return (
    <div className="flex flex-col justify-evenly gap-6 px-5 ">
      <div className="lg:sticky top-0 z-1 w-full mb-3">
        <h1 className="flex tracking-wide flex-col text-2xl font-bold bg-black gap-1">
          Featured Gallery
          <span className="text-sm tracking-wide font-medium text-gray-400">
            Handpicked shots you don't want to miss.
          </span>
        </h1>
      </div>
      
      <Suspense fallback={<h1>loading....</h1>}>
        <Frame data={props.data} />
      </Suspense>

      <div className="flex w-full justify-center items-center gap-2.5 ">
        <button
          onClick={() => {
            if (props.page > 1) {
              props.setPage(props.page - 1);
            }
          }}
          className="rounded-xl cursor-pointer bg-blue-600 text-white px-8 py-3"
        >
          Prev
        </button>
        <h1 className="font-bold text-xl text-gray-400">Page {props.page} </h1>
        <button
          onClick={() => {
            props.setPage(props.page + 1);
          }}
          className="coursor-pointer rounded-xl bg-yellow-600 text-white cursor-pointer px-8 py-3"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default LowerContent;
