import React, { useState } from "react";
import AppMain from "./apmain";

const Ap = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [test, setTest] = useState([]);

  const handleChangeFirst = (e) => {
    setFirstName(e.target.value);
  };

  const handleChangeLast = (e) => {
    setLastName(e.target.value);
  };

  const handleClick = (e) => {
    e.preventDefault();
    const submission = {
      id: Math.floor(Math.random() * 10),
      text: `First Name: ${firstName}, Last Name: ${lastName}`,
    };
    setTest((prev) => [...prev, submission]);
  };
  const handleDelete = (id) => {
    setTest((prev) => prev.filter((item) => item.id !== id));
  };
  return (
    <div>
      <form>
        <AppMain
          firstName={firstName}
          lastName={lastName}
          onChangeFirst={handleChangeFirst}
          onChangeLast={handleChangeLast}
        />
        <div>
          <button
            type="submit"
            onClick={handleClick}
            style={{ width: "50px", height: "50px" }}
          >
            Submit
          </button>
        </div>
      </form>
      <div>
        <p>Submissions:</p>
        <ul>
          {test.map((item) => (
            <li key={item.id}>
              {item.text}
              <button onClick={() => handleDelete(item.id)}>x</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Ap;
