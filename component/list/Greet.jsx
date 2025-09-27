import React from 'react'

const Greet = () => {

    const greet = "Hello";
    const curr_date = new Date();
    
  return (
    <div>
        <h1>{greet}</h1>
        <p>Date :{curr_date.getDate()}</p>
    </div>
  );
};

export default Greet;