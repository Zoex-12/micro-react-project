import React from "react";

export const Display = ({ name }) => {
  return (
    <>
      <div className="display">
        <p className="border-2 w-40 mb-3 h-8 rounded-md border-sky-500 text-center text-yellow-500">
          <span>{name}</span>
        </p>
      </div>
    </>
  );
};
