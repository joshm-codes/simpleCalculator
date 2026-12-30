import {
  useState,
  useRef
} from "react";
import './App.css'

/*function App() {
  const inputRef = useRef(null);
  const [result, setResult] = useState(0);

  function plus(e){
    e.preventDefault();
    setResult((previousResult) => previousResult + Number(inputRef.current.value));
  };

  function minus(e){
    e.preventDefault();
    setResult((previousResult) => previousResult - Number(inputRef.current.value));
  };

  function times(e){
    e.preventDefault();
    setResult((previousResult) => previousResult * Number(inputRef.current.value));
  };

  function divide(e){
    e.preventDefault();
    setResult((previousResult) => previousResult / Number(inputRef.current.value));
  };

  function resetInput(e){
    e.preventDefault();
    inputRef.current.value = "";
  };

  function resetResult(e){
    e.preventDefault();
    setResult(0);
  };*/

  function App(){
    const inputRef = useRef(null);
    const [result, setResult] = useState(null);

  function plus(e){
    e.preventDefault();
   const inputVal = inputRef.current.value;
   const newResult = result + Number(inputVal);
   setResult(newResult);
  }
  function minus(e){
    e.preventDefault();
   const inputVal = inputRef.current.value;
   const newResult = result - Number(inputVal);
   setResult(newResult);
  }
  function times(e){
    e.preventDefault();
   const inputVal = inputRef.current.value;
   const newResult = result * Number(inputVal);
   setResult(newResult);
  }
  function divide(e){
    e.preventDefault();
    const inputVal = inputRef.current.value;
    const newResult = result / Number(inputVal);
    setResult(newResult);
  }
  function resetInput(e){
    e.preventDefault();
    inputRef.current.value = "";
  }
  function resetResult(e){
    e.preventDefault();
    setResult(0);
  }
  return(
    <div className="app">
      <div>
        <h1>Simple Calculator</h1>
      </div>
      <form>
        <p>This is your result: <span className="result">{result}</span></p>
        <input
          pattern="[0-9]"
          ref={inputRef}
          type="number"
          placeholder="Type a number"
        />
        <button onClick={plus}>Add</button>
        <button onClick={minus}>Subtract</button>
        <button onClick={times}>Multiply</button>
        <button onClick={divide}>Divide</button>
        <button onClick={resetInput}>Reset Input</button>
        <button onClick={resetResult}>Reset result</button>
      </form>
     
    </div>
  );
}

export default App
