import React, { useState } from "react";
import { Display } from "./Display";

export const Form = ({ func }) => {
  const [name, setName] = useState("");
  const handleOnChange = (e) => {
    const { value } = e.target;
    setName(value);
  };
  const handleOnSubmit = (e) => {
    e.preventDefault();
    func(name);
  };

  return (
    <>
      <Display name={name} />
      <form
        action=""
        className="flex justify-center items-center flex-col"
        onSubmit={handleOnSubmit}
      >
        <div className="sm:col-span-3">
          <label
            htmlFor="first-name"
            className="block text-sm/6 font-medium text-white"
          >
            First name
          </label>
          <div className="mt-2">
            <input
              id="first-name"
              type="text"
              name="first-name"
              className="block  rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
              required
              onChange={handleOnChange}
            />
          </div>
        </div>
        <button className="btn bg-sky-400 pt-2 pb-2 pl-7 pr-7 rounded-lg text-black mt-5 cursor-pointer hover:bg-sky-300 transition-all duration-150">
          Submit
        </button>
      </form>
    </>
  );
};
