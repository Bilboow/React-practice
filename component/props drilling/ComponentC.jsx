import React, { useContext } from 'react'
import { Data3,Data1 } from '../../src/App'

const ComponentC = () => {
    
    const text = useContext(Data3);
    const num = useContext(Data1);

  return (
    <div>
        <h1>{text}</h1>
        <h1>{num}</h1>
    </div>
  );
};

export default ComponentC;