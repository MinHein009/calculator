import logo from './logo.svg';
import './App.css';
import './style.css';
import{ useState, useEffect } from 'react';


const Ai = () => {
  const [display, setDisplay] = useState("");
  const [history, setHistory] = useState("");

 
    const clearDisplay = () => {
    setDisplay("");
    setHistory("");
  };
  
  const handleClick = (value) => {
  setDisplay(String(display) + value);
};

const deleteLast = () => {
  if (!display) return;
  setDisplay(String(display).slice(0, -1));
};

const calculate = async () => {
  if (!display) return;

  setHistory(display);

  const response = await fetch("http://localhost/Backend/calculate.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ expression: display })
  });

  const data = await response.json();
  setDisplay(String(data.result ?? "ERR"));
};



  return(
      <div className="calculator">
      <div className="history">{history}</div>
      <div className="display">{display || "0"}</div>

      <div className="buttons">
        <button className="gray" onClick={clearDisplay}>AC</button>
        <button className="gray" onClick={deleteLast}>⌫</button>
        <button className="gray" onClick={() => handleClick("%")}>%</button>
        <button className="orange" onClick={() => handleClick("/")}>÷</button>

        {[7, 8, 9].map(n => (
          <button key={n} onClick={() => handleClick(n)}>{n}</button>
        ))}
        <button className="orange" onClick={() => handleClick("*")}>×</button>

        {[4, 5, 6].map(n => (
          <button key={n} onClick={() => handleClick(n)}>{n}</button>
        ))}
        <button className="orange" onClick={() => handleClick("-")}>−</button>

        {[1, 2, 3].map(n => (
          <button key={n} onClick={() => handleClick(n)}>{n}</button>
        ))}
        <button className="orange" onClick={() => handleClick("+")}>+</button>

        <button className="wide" onClick={() => handleClick(0)}>0</button>
        <button onClick={() => handleClick(".")}>.</button>
        <button className="orange" onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default Ai;

