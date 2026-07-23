import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [result, setResult] = useState("");

  const add = (value) => {
    setResult(result + value);
  };

  const clear = () => {
    setResult("");
  };

  const backspace = () => {
    setResult(result.slice(0, -1));
  };

  const calculate = () => {
    try {
      setResult(eval(result).toString());
    } catch {
      setResult("Error");
    }
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (
        (e.key >= "0" && e.key <= "9") ||
        ["+", "-", "*", "/", "."].includes(e.key)
      ) {
        add(e.key);
      }

      if (e.key === "Enter") {
        calculate();
      }

      if (e.key === "Backspace") {
        backspace();
      }

      if (e.key === "Escape") {
        clear();
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [result]);

  return (
    <div className="calculator">
      <input 
        type="text" 
        value={result} 
        readOnly 
      />

      <div className="buttons">
        <button onClick={clear}>C</button>
        <button onClick={backspace}>⌫</button>
        <button onClick={() => add("%")}>%</button>
        <button onClick={() => add("/")}>÷</button>

        <button onClick={() => add("*")}>×</button>
        <button onClick={() => add("7")}>7</button>
        <button onClick={() => add("8")}>8</button>
        <button onClick={() => add("9")}>9</button>

        <button onClick={() => add("-")}>-</button>
        <button onClick={() => add("4")}>4</button>
        <button onClick={() => add("5")}>5</button>
        <button onClick={() => add("6")}>6</button>

        <button onClick={() => add("+")}>+</button>
        <button onClick={() => add("1")}>1</button>
        <button onClick={() => add("2")}>2</button>
        <button onClick={() => add("3")}>3</button>

        <button onClick={calculate}>=</button>
        <button onClick={() => add("0")} className="zero">0</button>
        <button onClick={() => add(".")}>.</button>
      </div>
    </div>
  );
}

export default App;