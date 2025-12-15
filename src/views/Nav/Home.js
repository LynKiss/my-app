import React, { act } from "react";
import Color from "../HOC/Color";
import { connect } from "react-redux";

class Home extends React.Component {
  handleDeleteUser = (user) => {
    console.log(">>> check user delete: ", user);
    this.props.deleteUserRedux(user);
  };
  handleAddUser = () => {
    this.props.addUserRedux();
  };
  render() {
    console.log(">>> check props redux: ", this.props.dataRedux);
    let listUsers = this.props.dataRedux;
    return (
      <div>
        Xin chào đây là trang home
        <div>
          {listUsers &&
            listUsers.length > 0 &&
            listUsers.map((item, index) => {
              return (
                <div key={item.id}>
                  {index + 1} - {item.name}{" "}
                  <span onClick={() => this.handleDeleteUser(item)}>X</span>
                  <button onClick={() => this.handleAddUser()}>ADD</button>
                </div>
              );
            })}
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    dataRedux: state.user,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    deleteUserRedux: (userDelete) =>
      dispatch({ type: "DELETE_USER", payload: userDelete }),
    addUserRedux: () => dispatch({ type: "ADD_USER" }),
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(Color(Home));
