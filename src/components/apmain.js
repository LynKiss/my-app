import React from "react";
import FirstName from "./FirstName";
import LastName from "./LastName";

function AppMain({ firstName, lastName, onChangeFirst, onChangeLast }) {
  return (
    <div>
      <FirstName firstName={firstName} onChange={onChangeFirst} />
      <LastName lastName={lastName} onChange={onChangeLast} />
    </div>
  );
}

export default AppMain;
