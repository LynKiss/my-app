import React from "react";
import { withRouter } from "./withRouter";
import axios from "axios";

class DetailUser extends React.Component {
  state = {
    user: {},
  };
  async componentDidMount() {
    if (this.props.params) {
      let id = this.props.params.id;

      let res = await axios.get(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );

      this.setState({
        user: res && res.data ? res.data : {},
      });

      console.log(">>> user detail: ", res.data);
    }
  }
  render() {
    let { user } = this.state;
    let isEmptyObj = Object.keys(user).length === 0;
    return (
      <>
        <div>
          <h1>Detail User Page {this.props.params.id}</h1>
          {isEmptyObj === false && (
            <div>
              user name : {user.name} - {user.email}{" "}
            </div>
          )}
        </div>
      </>
    );
  }
}
export default withRouter(DetailUser);
