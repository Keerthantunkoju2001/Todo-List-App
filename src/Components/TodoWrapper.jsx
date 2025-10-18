import React, { useState } from 'react'
import TodoForm from "./TodoForm"
import { v4 as uuidv4 } from "uuid";

const TodoWrapper = () => {
    const [todos, setTodos] = useState([]);

    // Add Todo
    const addTodo = (todo) => {
        setTodos([
            ...todos, {id:uuidv4(), task:todo, completed:false, isEditing:false},
        ]);
    }

  return (
    <div>
      <div className="TodoWrapper">
        <h1>
            Web Development Tasks!
        </h1>
        <TodoForm addTodo={addTodo}/>
      </div>
    </div>
  )
}

export default TodoWrapper
