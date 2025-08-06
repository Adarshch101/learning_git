import React from "react";
import Random from "./components/Random";
import Tag from "./components/Tag";
function App() {
  return (
  <div className="w-full h-screen flex flex-col items-center background relative overflow-x-hidden">
    <h1 className="bg-white rounded-lg w-full text-center mt-[40px] ml-[15px]">Random GIF's</h1>
    <div className="flex flex-col items-center w-full mt-[30px]">
      <Random></Random>
      <Tag></Tag>
    </div>
  </div>);
}
export default App;