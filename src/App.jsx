
import { useState } from 'react';
import './App.css'

function App() {

  const [counter, setCounter]= useState(5)

 // let counter = 5;
 const addValue = () => {
  console.log("CLicked", counter);
  //counter = counter + 1;
  setCounter(counter + 1)
 }

 const removeValue = () => {
  setCounter(counter - 1)
 }
  return (
    <>
      <h1>Counter  Project</h1>
      <h2>Counter is : {counter}</h2>

      <button onClick={addValue}>Add Value</button>
      <button onClick={removeValue}>Remove Value</button>
    </>
  )
}

export default App
