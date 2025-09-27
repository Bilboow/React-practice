import React from 'react'
import { useState,useEffect } from 'react'

const CounterEffect = () => {
    const [value,setValue] = useState(0);

    useEffect(()=>{
        console.log("Increment by 1");
        document.title =`Increment${value}`;
    },[value]);

  return (
    <div>
        <h1>CounterEffect</h1>
        <h2>Number: {value}</h2>
        <button onClick={()=>setValue(value+1)} >+</button>
    </div>
  )
}

export default CounterEffect