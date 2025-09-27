import React from 'react'
import { useState } from 'react'

const Todolist = () => {
    const [todo,setTodo] = useState([]);
    const [input,setInput] = useState("");

    const handleSubmit =(e) =>{

        e.preventDefault();

        if (input.trim()) {
            setTodo([...todo, input]);
            setInput("");
        }
    };

    const handleChange = (e)=>{
        setInput(e.target.value);
    }

  return (
    <div>
        <h1>Todo List:</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" value={input} onChange={handleChange} placeholder="Add TODOs"/>
            <button>Enter</button>
        </form>

        <ul>
            {todo.map((t,index)=>(
            <li key = {index}>{t}</li>
        ))}
        </ul>

    </div>
  )
}

export default Todolist