
import './App.css';
import { useState } from 'react';

function App() {
 const [w ,setW]=useState(""),[h ,setH]=useState(""), [b,setB]=useState("");
 return(
  <div>
    <h1>bmi cal</h1>
    <input 
    placeholder="kg"
    value={w}
    onChange={(e)=>setW(e.target.value)}/>
    <br/>

     <input 
    placeholder="kg"
    value={h}
    onChange={(e)=>setH(e.target.value)}/>
    <br/>
    <button onClick={(e)=>setB((w/(100*h/100)).toFixed(2))}>caculate</button>
    {b && <div> bmi:{b}</div>}

  </div>
 )
}

export default App;
