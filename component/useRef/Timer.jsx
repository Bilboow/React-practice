import React, { useEffect, useRef, useState } from 'react'

const Timer = () => {
    const interRef = useRef(null);
    const [count,setCount] = useState(0);

    useEffect(()=>{
        interRef.current = setInterval(()=>{
            setCount((prevCount)=>prevCount+1);
        },1000);

        return ()=>{
            clearInterval(interRef.current)
        }
    },[])
  return (
    <div>
        <h1>Timer {count} sec</h1>
        <button onClick={()=>clearInterval(interRef.current)}>stop</button>
    </div>

  )
}

export default Timer