import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Navbar from "./Components/Nav/NavLeftContent";
import Main from "./Components/Section1/Main";

const App = () => {
  return (
    <div className="h-screen w-screen bg-black/95 text-yellow-500 overflow-y-auto scroll-smooth">
      <Navbar />
      <Routes>
        <Route path="/" element={<Main />} />
      </Routes>
      
    </div>
  );
};

export default App;
