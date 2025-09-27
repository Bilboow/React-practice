import React, { useEffect } from 'react'
import { useState } from 'react'

const ExampleThree = () => {

    const [name,setName] = useState(()=>{
        const savedName = localStorage.getItem("name");
        return savedName? JSON.parse(savedName): "";
    });

    useEffect(()=>{
        localStorage.setItem('name',JSON.stringify(name))
    },[name]);

    const handleChange = (event)=>{
        setName(event.target.value);
    };

    const clearName = ()=>setName("");


  return (
    <div>
        <h1>Your Name: {name}</h1>
        <input type="text" onChange={handleChange} placeholder="Enter name"/>
        <button onClick={clearName}>Clear Name</button>
    </div>
  )
}

export default ExampleThree