import React, { useRef } from 'react'

const FocusInput = () => {

    const inputValue = useRef(null);

    const handleClick =()=>{
        inputValue.current.focus();
        inputValue.current.value = "Focus on useRef"
    }

  return (
    <div>
        <h1>FocusInput</h1>
        <input type = "text" ref={inputValue}/>
        <button onClick={handleClick}>Focus</button>
    </div>
  )
}

export default FocusInput