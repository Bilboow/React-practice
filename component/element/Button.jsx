import React from 'react'

const handClick =()=> console.log(Math.round(Math.random()*6));

const Button = () => {
  return (
    <div>
        <button onClick={()=>console.log("you click me")} >Click Me!</button>
        <button onClick={handClick} >Click</button>
    </div>
  );
};

export default Button;