import React from 'react'
import { useState } from 'react';

const UseState = () => {

    const [count,setCount] = useState(0) ;
    const increment = ()=> setCount(count+1);
    const decerment = ()=> setCount(count-1);

  return (
    <div>
        <h1>{count}</h1>
        <button onClick={increment} >+</button>
        <button onClick={decerment} >-</button>
    </div>
  );
};

export default UseState;