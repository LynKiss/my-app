import React from "react";
import axios from "axios";
import { withRouter } from "./withRouter";
class ListUser extends React.Component {
  state = {
    ListUsers: [],
  };
  //   componentDidMount() {   // Cái này là posmise
  //     axios
  //       .get("https://reqres.in/api/users?page=1")
  //       .then((response) => {
  //         console.log(">>> check data user: ", response.data);
  //       })
  //       .catch((error) => {
  //         console.log(">>> check error: ", error);
  //       });
  //   }
  async componentDidMount() {
    // cách 2 async await
    let res = await axios.get("https://jsonplaceholder.typicode.com/users");
    this.setState({
      ListUsers: res && res.data ? res.data : [],
    });
    console.log(">>> check data user: ", res.data);
  }
  handleViewDetail = (user) => {
    this.props.navigate(`/user/${user.id}`); //  Sửa đúng chuẩn v6
  };
  render() {
    let { ListUsers } = this.state;
    return (
      <div>
        <h1>List User Page</h1>
        <div className="chill">
          {ListUsers &&
            ListUsers.length > 0 &&
            ListUsers.map((item, index) => {
              return (
                <div
                  key={item.id}
                  className="item"
                  onClick={() => this.handleViewDetail(item)}
                >
                  {index + 1} - {item.name} - {item.username} - {item.email}
                </div>
              );
            })}
        </div>
      </div>
    );
  }
}
export default withRouter(ListUser);
