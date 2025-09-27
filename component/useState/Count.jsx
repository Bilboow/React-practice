import React from 'react'
import { useState } from 'react'

const Count = () => {

    const [count,setCount] = useState(0);
    const onHandler = ()=> setCount(count+1);
    const onHandler1 = ()=> setCount(count-1);

  return (
    <div>
        <p>You click me:{count}</p>
        <button onClick={onHandler}>+</button>
        <button onClick={onHandler1}>-</button>
    </div>
  );
};

export default Count;