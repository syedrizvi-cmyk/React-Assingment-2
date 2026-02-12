import { useState } from "react";

function Parent(){

    const [message, setMessage] = useState("Hello from Parent");

    const changeMessage = () => {
        setMessage("Message Changed");
    };

    return(
        <div>
            <h1>{message}</h1>

            <button onClick={changeMessage}>
                Change Message
            </button>
        </div>
    );
}

export default Parent;
