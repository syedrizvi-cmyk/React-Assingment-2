import { useState } from "react";

function ToggleAuth(){

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const toggleStatus = () => {
        setIsLoggedIn(prev => !prev);
    };

    return(
        <div style={{textAlign:"center"}}>

            <h1>
                {isLoggedIn ? "Logout" : "Login"}
            </h1>

            <button onClick={toggleStatus}>
                {isLoggedIn ? "Switch to Login" : "Switch to Logout"}
            </button>

        </div>
    );
}

export default ToggleAuth;
