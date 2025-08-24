import { useState } from 'react'

import './App.css'

function App() {

const [counter,setCounter]=useState(0);


const addValue=()=>{
  setCounter(counter+1);
  // console.log(counter);
}
const removeValue=()=>{
  setCounter(counter-1);
  
}
  return (
    <>
     <h1>Lets start react</h1>
     <h2>Counter value : {counter} </h2>
     <button  
     onClick={addValue}>Add value</button>
     <button 
     onClick={removeValue}>Remove value</button>
     <p>Footer : {counter} </p>
    </>
  )
}

export default App
