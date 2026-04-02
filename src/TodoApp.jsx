import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import "./TodoApp.css"

export default function TodoApp() {
  let [todos, setTodos] = useState([{task: "enter your first task!", id: uuidv4()}]);
  let [newTodo, setNewTodo] = useState("");

  let addNewTask = () => {
    todos.push({task: newTodo, id: uuidv4()}); //not recommented to use push in react use spread instead
    setTodos([...todos]);
    console.log(todos);
    setNewTodo("");
  }

  let updateNewTodo = (e) => {
    setNewTodo(e.target.value);
  }

  let deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id != id));
    console.log(todos);
  }

  return (
    <div className="todo-container">
      <h1>Todo List</h1>
      <input placeholder="add a task" value={newTodo} onChange={updateNewTodo}></input>
      <br></br>
      <button onClick={addNewTask}>Add Task</button>
      <br></br>
      <br></br>
      <br></br>

      <h4>My tasks :</h4>
      
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.task}</span>
            &nbsp; &nbsp; &nbsp;
            <button onClick={() => deleteTodo(todo.id)}>delete</button></li>
        ))}
      </ul>
    </div>
  );
}
