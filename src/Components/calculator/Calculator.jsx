import { useState } from "react";
import "./Calculator.css";

function Calculator() {
  // State variables memory of the component

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  // State variables memory of the component

  // Calculator logic functions :

  const add = () => setResult(Number(num1) + Number(num2));
  const subtract = () => setResult(Number(num1) - Number(num2));
  const multiply = () => setResult(Number(num1) * Number(num2));
  const divide = () => {
    if (num2 === "0") {
      setResult("Cannot divide by zero");
    } else {
      setResult(Number(num1) / Number(num2));
    }
  };

  // Calculator logic functions :

  // Clear button logic :
  const clearAll = () => {
    setNum1("");
    setNum2("");
    setResult("");
  };

  // Clear button logic

  return (
    <div className="calculator">
      <h2>Basic Calculator</h2>

      <input
        type="number"
        placeholder="First number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <div className="buttons">
        <button onClick={add}>+</button>
        <button onClick={subtract}>−</button>
        <button onClick={multiply}>×</button>
        <button onClick={divide}>÷</button>
        <button onClick={clearAll}>Clear</button>
      </div>

      <h3>Result: {result}</h3>
    </div>
  );
}

export default Calculator;
