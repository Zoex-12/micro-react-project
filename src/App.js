import { useState } from "react";
import "./App.css";

import { Form } from "./Components/Form";
import { UserList } from "./Components/UserList";

function App() {
  const [list, setList] = useState([]);
  const addUser = (name) => {
    setList([...list, name]);
  };

  return (
    <>
      <div className="wrapper border-2 border-sky-600 rounded-md p-8 h-90 w-80 ">
        <div className="container flex justify-center  items-center h-full flex-start flex-col">
          <Form func={addUser} />
          <hr className="w-70 mt-4" />

          <UserList list={list} />
        </div>
      </div>
    </>
  );
}

export default App;
