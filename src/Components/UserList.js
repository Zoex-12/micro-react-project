import React from "react";

export const UserList = ({ list }) => {
  return (
    <>
      <div className="userList border p-4 mt-5 rounded-md w-50">
        <h2 className="font-bold">User List</h2>
        <ol className="list">
          {list.map((item, i) => {
            return <li key={i}>{item}</li>; // This is not a good practice to provide key but when we work on the database we get unique id for each data we are going to use it here
          })}
        </ol>
      </div>
    </>
  );
};
