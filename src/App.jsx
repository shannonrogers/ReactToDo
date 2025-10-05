import React, { useState } from "react";
import "./index.css"

const App = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  const handleInputChange = (event) => {
  // How do you get the value from the event?
  // How do you update the state?
    setNewTodo(event.target.value);
  };

  const handleSubmit = (event) => {
     // How do you prevent the default form behavior?
    event.preventDefault();
    // How do you check if the input is not empty?
    if (newTodo.trim() === "") return;

    // How do you create a new todo object?
    const newTask = {
      text: newTodo.trim(),
      completed: false,
    };

    // How do you add it to the todos array?
    setTodos([...todos, newTask]);

    // How do you clear the input?
    setNewTodo("");
  };

  //changes complete to incomplete
  const toggleComplete = (idx) => {
    setTodos(
      todos.map((todo, i) =>
        i === idx ? { ...todo, completed: !todo.completed } : todo
        //for each todo and it's index, if its index equals the index of the todo button we clicked below, change the completed status, otherwise it stays the same
       //definitely used AI to help with the formatting of this
      )
    );
  };

  const deleteTodo = (idx) => {
    const newTodos = [...todos];  // make a copy of todos so we can alter
    newTodos.splice(idx, 1);      // removes one element at index `idx` (start, how many, new insert elements(we aren't using this))
    setTodos(newTodos); //return the new list
  }

  //resets list to be blank
  const clearAll = () => setTodos([]);

  //filtering list of todos where todo is not completed and taking length
  const remainingCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="todo-container">
      <h1>My To-do List 📝</h1>

      {/* creates to-do form that sets newTodo to input value and adds newTodo to to do list on submit */}
      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          value={newTodo}
          onChange={handleInputChange} 
          placeholder="Add To-do"
          required
        />
        <button type="submit" className="add-btn">Add</button>
      </form>

   
      {/* checks if list is empty */}
      {todos.length === 0 ? (<p className="empty">You have no To-dos! 🎉</p>) : 
      // otherwise...
      (
        <ul className="todo-list">
          {todos.map((todo, idx) => (
            // create a list item for todo in todos list with index as the key, a complete button and a delete button
            <li key={idx} className={`todo-item ${todo.completed ? "completed" : ""}`}>
              <span>{todo.text}</span>
              <div className="btn-group">
                <button
                  className="complete-btn"
                  onClick={() => toggleComplete(idx)}
                >
                  {todo.completed ? "Incomplete" : "Complete"}
                </button>
                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(idx)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* if todo length is > 0, present a clear all button */}
      {todos.length > 0 ? (<button onClick={clearAll}>Clear All</button>) : null}

      {/* gives count of tasks remaining */}
      <p className="remaining">
        {remainingCount} task/s remaining
      </p>

    </div>
  );
};

export default App;