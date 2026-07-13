

import React, { useState } from "react";
import GreetingCard from "./components/greeting-card";
 import "./App.css";
const App=()=>{
const [name,setname]=useState("")
const handleName=(e)=>{
setname(e.target.value)
}
  return(
    <>
    <div className="card">
      <div className="top">
        <h1>Personal Greeting App</h1>
        <p>Type your name below to see your personalized greeting!</p>
      </div>
      <div className="center">
        <div className="input">
          <label htmlFor="">Enter your name:</label>
          <input type="text" placeholder="Enter your name" value={name} onChange={handleName}/>
          

        </div>
        <p>Start typing to see your greeting update in real-time!</p>

      </div>
      {
       name==="" ? (<p>Please enter your name</p>):
 (<GreetingCard name={name}/>)
      }
    </div>
    </>
  )
}
export default App;