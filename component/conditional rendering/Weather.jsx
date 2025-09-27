import React from 'react'

const Nice = () => <h3>It's nice outside.</h3>;
const Cold = () => <h3>It's cold outside.</h3>
const Hot = () => <h3>It's hot outside.</h3>

const Weather = () => {
  return (
    <Temperature temp = {10}/>
  );
};

const Temperature = ({temp})=>{
    if(temp<15){
        return <Cold/>;
    }else if(temp >15 && temp<25){
        return <Nice/>;
    }
    return <Hot/>;
};

export default Weather;