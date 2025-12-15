import React from "react";
import "./todos.scss";
import AddTodos from "./AddTodos";
import { toast } from "react-toastify";
class ListTodo extends React.Component {
  state = {
    ListTodos: [
      { id: "todo 1", title: "tts1" },
      { id: "todo 2", title: "tts2" },
      { id: "todo 3", title: "tts3" },
    ],
    editTodo: {},
  };
  addNewTodo = (todo) => {
    this.setState({
      ListTodos: [...this.state.ListTodos, todo],
    });
    toast.success("Ngon ơ");
  };
  handleDelete = (todo) => {
    let tododelete = this.state.ListTodos;
    tododelete = tododelete.filter((item) => item.id !== todo.id);
    this.setState({
      ListTodos: tododelete,
    });
  };
  handleEdit = (todo) => {
    this.setState({
      editTodo: todo,
    });
  };

  handleChangeEditTodo = (event) => {
    // Update the editTodo title as user types
    this.setState({
      editTodo: { ...this.state.editTodo, title: event.target.value },
    });
  };

  handleSave = () => {
    const { ListTodos, editTodo } = this.state;
    // Update the ListTodos with the edited todo
    const updatedList = ListTodos.map((item) => {
      if (item.id === editTodo.id) {
        return { ...item, title: editTodo.title };
      }
      return item;
    });
    this.setState({
      ListTodos: updatedList,
      editTodo: {}, // clear editTodo after save
    });
    toast.success("Todo updated successfully");
  };

  handleCancel = () => {
    this.setState({
      editTodo: {},
    });
  };

  render() {
    let { ListTodos, editTodo } = this.state;
    let isEmptyObj = Object.keys(editTodo).length === 0;
    return (
      <div className="list_todo_container">
        <AddTodos addNewTodo={this.addNewTodo}></AddTodos>
        <div className="list_todo_center">
          {ListTodos &&
            ListTodos.length > 0 &&
            ListTodos.map((item, index) => {
              const isEditing = editTodo.id === item.id;
              return (
                <table key={item.id}>
                  <tbody>
                    <tr className="todo_child">
                      <td>
                        <div>
                          {isEditing ? (
                            <span>
                              {index + 1} -{" "}
                              <input
                                value={editTodo.title}
                                onChange={this.handleChangeEditTodo}
                              />
                            </span>
                          ) : (
                            <span>
                              {index + 1} - {item.title}
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <button onClick={() => this.handleDelete(item)}>
                          Xóa
                        </button>
                        {isEditing ? (
                          <>
                            <button onClick={this.handleSave}>Save</button>
                            <button onClick={this.handleCancel}>Cancel</button>
                          </>
                        ) : (
                          <button onClick={() => this.handleEdit(item)}>
                            Edit
                          </button>
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              );
            })}
        </div>
      </div>
    );
  }
}
export default ListTodo;
