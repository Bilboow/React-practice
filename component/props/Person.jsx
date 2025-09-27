import React from 'react'

const Person = () => {
  return (
    < Detail 
    name =" Abhishek"
    age = {24}/>
  );
};

const Detail = (props)=>{
    return(
        <div>
            <h2>User: {props.name}</h2>
            <p>Age: {props.age}</p>
        </div>
    );
};

export default Person