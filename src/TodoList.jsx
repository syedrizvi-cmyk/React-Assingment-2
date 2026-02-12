import { useState } from "react";

function TodoList(){

    const [todos, setTodos] = useState([
        "Learn React",
        "Build Projects",
        "Get Ppo"
    ]);

    const [input, setInput] = useState("");

    const addTodo = () => {

        if(input.trim() === "") return;
        setTodos(prevTodos => [...prevTodos, input]);

        setInput(""); 
    };

    return(
        <div>
            <h1>Todo List</h1>

            <input
                value={input}
                onChange={(e)=>setInput(e.target.value)}
                placeholder="Enter todo"
            />

            <button onClick={addTodo}>
                Add Todo
            </button>

            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>{todo}</li>
                ))}
            </ul>

        </div>
    );
}

export default TodoList;
