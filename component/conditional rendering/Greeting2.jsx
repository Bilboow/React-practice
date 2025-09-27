import React from 'react'

const Mon = ()=> <h3>Good monring</h3>;
const Aft = ()=> <h3>Good afternoon</h3>;

const Greeting2 = () => {
  return (
    <Status TimeOfTheDay = "Monring"/>
  );
};

const Status =({TimeOfTheDay})=>{
    if(TimeOfTheDay == "Monring"){
        return <Mon/>
    }
    if(TimeOfTheDay == "Afternoon"){
        return <Aft/>
    }
};
export default Greeting2;