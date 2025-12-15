import React from "react";

function FirstName({ firstName, onChange }) {
  return (
    <div>
      <label htmlFor="fname">First name:</label>
      <br />
      <input type="text" id="fname" value={firstName} onChange={onChange} />
      <br />
    </div>
  );
}

export default FirstName;
