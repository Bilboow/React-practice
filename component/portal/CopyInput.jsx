import React from 'react'
import { useState } from 'react'
import PopupContent from './PopupContent';

const CopyInput = () => {
    const [text,setText] = useState("");
    const [copy,setCopy] = useState(false);

    const handleButton = ()=>{
        navigator.clipboard.writeText(text).then(()=>{
            setCopy(true);
            setTimeout(()=>setCopy(false),5000);
        });
    };


  return (
    <div>
        <input type="text" placeholder="text" onChange={(e)=>setText(e.target.value)} value={text}/>
        <button onClick={handleButton}>Copy</button>

        <PopupContent copied={copy}/>
    </div>
  )
}

export default CopyInput