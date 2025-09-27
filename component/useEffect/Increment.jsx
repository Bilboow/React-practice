import React from 'react'
import { useState,useEffect } from 'react'

const Increment = () => {
    const [value,setValue] =useState(0);
    const [something,setSomething] = useState(0);

    useEffect(()=>{
        console.log("useEffect call");
        document.title = `Increment ${value}`;
    },[value]);

  return (
    <div>
        <p>{value}</p>
        <button onClick={()=>setValue(value+1)}>Click</button>
        <button onClick={()=>setSomething(value+1)}>something</button>
        <p>Something:{something}</p>
    </div>
  )
}

export default Increment