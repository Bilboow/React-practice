import React from 'react'

const JSExpression = () => {
    const myName = "Abhishek Prajapati";
    const multiply =(a,b)=> a*b;
    const specialClass = "everything_i_want";
  return (
    <div>
        <p>2+2</p>
        <p>2+2 ={2+2}</p>
        <h1>myName</h1>
        <h1>{myName}</h1>
        <h1>My friend name: {["a ", "b ", "c ", "d "]}</h1>
        <p>2*2 = {multiply(2,2)}</p>
        <p className = {specialClass}>This is a special class.</p>
    </div>
  );
};

export default JSExpression;