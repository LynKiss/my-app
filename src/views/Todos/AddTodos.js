import React from "react";

class AddTodos extends React.Component {
  state = {
    title: "",
  };
  onchangeclick = (event) => {
    this.setState({
      title: event.target.value,
    });
  };
  handleAddtodo = () => {
    if (!this.state.title) {
      alert("Dữ liệu đang trống");
    }
    let todo = {
      id: Math.floor(Math.random() * 100),
      title: this.state.title,
    };
    this.props.addNewTodo(todo);
    this.setState({
      title: "",
    });
  };
  render() {
    let { title } = this.state;
    return (
      <div className="add_todo">
        <input
          type="text"
          value={title}
          onChange={(event) => this.onchangeclick(event)}
        />
        <button type=" button" onClick={() => this.handleAddtodo()}>
          {" "}
          ADD
        </button>
      </div>
    );
  }
}
export default AddTodos;
