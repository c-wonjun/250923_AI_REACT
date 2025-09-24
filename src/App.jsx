import { useState } from "react";
import "./App.css";

function App() {
  const [displayValue, setDisplayValue] = useState("0");
  const [prevValue, setPrevValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(true);

  const handleNumberClick = (num) => {
    if (waitingForOperand) {
      setDisplayValue(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplayValue(displayValue === "0" ? String(num) : displayValue + num);
    }
  };

  const handleDecimalClick = () => {
    if (waitingForOperand) {
      setDisplayValue("0.");
      setWaitingForOperand(false);
    } else if (!displayValue.includes(".")) {
      setDisplayValue(displayValue + ".");
    }
  };

  const handleOperatorClick = (nextOperator) => {
    const inputValue = parseFloat(displayValue);

    if (prevValue === null) {
      setPrevValue(inputValue);
    } else if (operator) {
      const result = calculate(prevValue, inputValue, operator);
      setPrevValue(result);
      setDisplayValue(String(result));
    }

    setWaitingForOperand(true);
    setOperator(nextOperator);
  };

  const handleEqualClick = () => {
    const inputValue = parseFloat(displayValue);
    if (operator && prevValue !== null) {
      const result = calculate(prevValue, inputValue, operator);
      setDisplayValue(String(result));
      setPrevValue(null);
      setOperator(null);
      setWaitingForOperand(true);
    }
  };

  const handleClearClick = () => {
    setDisplayValue("0");
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(true);
  };

  const calculate = (firstOperand, secondOperand, op) => {
    switch (op) {
      case "+":
        return firstOperand + secondOperand;
      case "-":
        return firstOperand - secondOperand;
      case "*":
        return firstOperand * secondOperand;
      case "/":
        return firstOperand / secondOperand;
      default:
        return secondOperand;
    }
  };

  return (
    <div className="calculator">
      <h1>React Calculator</h1>
      <div className="display">{displayValue}</div>
      <div className="button-grid">
        <button onClick={() => handleOperatorClick("+")} className="operator">
          +
        </button>
        <button onClick={() => handleOperatorClick("-")} className="operator">
          -
        </button>
        <button onClick={() => handleOperatorClick("*")} className="operator">
          *
        </button>
        <button onClick={() => handleOperatorClick("/")} className="operator">
          /
        </button>

        <button onClick={() => handleNumberClick(7)}>7</button>
        <button onClick={() => handleNumberClick(8)}>8</button>
        <button onClick={() => handleNumberClick(9)}>9</button>
        <button
          onClick={handleEqualClick}
          className="operator"
          style={{ gridRow: "span 2" }}
        >
          =
        </button>

        <button onClick={() => handleNumberClick(4)}>4</button>
        <button onClick={() => handleNumberClick(5)}>5</button>
        <button onClick={() => handleNumberClick(6)}>6</button>

        <button onClick={() => handleNumberClick(1)}>1</button>
        <button onClick={() => handleNumberClick(2)}>2</button>
        <button onClick={() => handleNumberClick(3)}>3</button>
        <button onClick={handleClearClick} style={{ gridRow: "span 2" }}>
          C
        </button>

        <button
          onClick={() => handleNumberClick(0)}
          style={{ gridColumn: "span 2" }}
        >
          0
        </button>
        <button onClick={handleDecimalClick}>.</button>
      </div>
    </div>
  );
}

export default App;
