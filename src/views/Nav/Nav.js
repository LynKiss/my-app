import React from "react";
import "./Nav.scss";

import { NavLink } from "react-router-dom";
class Nav extends React.Component {
  render() {
    return (
      <div className="topnav">
        {/* <Link to="/home" className="active"></Link>
        <Link className="active" href="/home">
          Home
        </Link>
        <Link to="/todo">News</Link>
        <Link to="#Name">Contact</Link> */}
        <NavLink to="/home" className="active" exact={"true"}>
          {" "}
          Home
        </NavLink>
        <NavLink to="/todo" className="active">
          Todo List
        </NavLink>
        <NavLink to="/user" className="active">
          User List
        </NavLink>
      </div>
    );
  }
}
export default Nav;
