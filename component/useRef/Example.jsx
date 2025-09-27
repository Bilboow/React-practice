import React from 'react'
import { useRef } from 'react'

const Example = () => {

    const inputElement = useRef(null);
    console.log(inputElement);

    const changeHandle = ()=>{
        inputElement.current.focus();
        inputElement.current.value = "Fool is here";

    }

  return (
    <div>
        <input type ="text" ref = {inputElement}/>
        <button onClick={changeHandle}>Focus & current</button>
    </div>
  )
}

export default Example