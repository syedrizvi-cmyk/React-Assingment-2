import { useState } from "react";

function Counter(){

    const [count, setCount] = useState(0);

    const increase = () => {
        setCount(count + 1);
    };

    const decrease = () => {
        setCount(count - 1);
    };

    return (
        <div style={{textAlign:"center"}}>
            <h1>Counter: {count}</h1>

            <button onClick={increase}>
                ➕ Increment
            </button>

            <button onClick={decrease} style={{marginLeft:"10px"}}>
                ➖ Decrement
            </button>
        </div>
    );
}

export default Counter;
