import React from "react";

const StateSelector = ({ setSelectedState }) => (
  <div className="absolute inset-0 flex flex-col justify-center items-center text-white">
    <h1 className="text-4xl mb-8 px-6 py-3 rounded-lg shadow-lg 
                   bg-[#1a0e0b] border-2 border-[#4b2e25] 
                   text-[#f5e6dd] font-serif font-bold italic">
      Select a State
    </h1>
    <button
      onClick={() => setSelectedState("Odisha")}
      className="bg-[#8B5E34] px-6 py-3 rounded-lg shadow-lg hover:bg-[#a87c53] mt-4"
    >
      Odisha
    </button>
  </div>
);

export default StateSelector;
