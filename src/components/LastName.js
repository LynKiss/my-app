import React from "react";

function LastName({ lastName, onChange }) {
  return (
    <div>
      <label htmlFor="lname">Last name:</label>
      <br />
      <input type="text" id="lname" value={lastName} onChange={onChange} />
      <br />
      <br />
    </div>
  );
}

export default LastName;
