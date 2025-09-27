import React from 'react'
import { useState } from 'react'

const ExampleTwo = () => {

    const [randomNum, setRandomNum] = useState(()=> Math.floor(Math.random()*100));
    const generateRandomNumber = ()=>{
        const newNumber =Math.floor(Math.random()*100);
        setRandomNum(newNumber);
    };

  return (
    <div>
        <h1>Random Number: {randomNum}</h1>
        <button onClick={generateRandomNumber}>Generate Random Number</button>
    </div>
  )
}

export default ExampleTwo