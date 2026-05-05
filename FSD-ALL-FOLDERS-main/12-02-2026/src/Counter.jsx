import { useState } from "react";
import './Counter.css'

export default function Counter() {

    const [count, setCount] = useState(0);
    const [bgColor, setBgColor] = useState("lightblue");

    function handleClick() {
        setBgColor(bgColor === "lightblue" ? "lightpink" : "lightblue");
    }

    function handleIncrement() {
        setCount(count => count + 1);
    }

    function handleDecrement() {
        setCount(count => count - 1);
    }
    function countZero(){
        setCount(count=>count=0);
    }

    return (
        <div style={{ backgroundColor: bgColor, height: "100vh" }}>
            <h2 id="counter" >COUNTER APP</h2>
            <h3 id="count" >Count: {count}</h3>

            <button id="inc" onClick={handleIncrement}>+</button>
            <button id="dec" onClick={handleDecrement}>-</button>
            <button id="reset" Click={countZero}>Reset Count</button>
            <br />
            <button id="chngcolorbtn"onClick={handleClick}>Change Color</button>
        </div>
    );
}
