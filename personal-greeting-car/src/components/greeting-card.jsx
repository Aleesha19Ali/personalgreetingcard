import React from "react";
 
const GreetingCard=(props)=>{
return(
    <div className="bottom">
        <h2>Hello <span>{props.name  || "Friend"} !</span> ,Welcome to React</h2>
        <p>Wishing you a fantastic day filled with happiness, success, and lots
          of smiles! 😊</p>
            <h3>✨ Have an amazing day! ✨</h3>
      </div>
)
}
export default GreetingCard