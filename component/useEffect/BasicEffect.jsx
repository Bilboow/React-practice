import React, { useEffect, useState } from 'react'

const BasicEffect = () => {

    const [word ,setWord]=useState("Hello..! this is basic useEffect");

    useEffect(()=>{
        console.log("This is BasicEffect call....!");
        document.title =`text${word}`;
    },[]);

  return (
    <div>
        <h1>BasicEffect</h1>
        <h2>{word}</h2>
    </div>
  )
}

export default BasicEffect