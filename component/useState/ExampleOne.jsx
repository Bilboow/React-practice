import React from 'react'
import { useState } from 'react'

const ExampleOne = () => {

    const [count ,setCount] = useState(()=>{
        const initialCount = 10;
        return initialCount;
    });

    //const onButton = ()=>setCount(Prvcount+1 );
    const onButton = ()=>{
        setCount((prevCount)=> prevCount+1);
    };

  return (
    <div>
        <h1>{count}</h1>
        <button onClick={onButton}>+</button>
    </div>
  );
};

export default ExampleOne;