import React from 'react'

const ValidPassword = ()=> <h1>Valid Password</h1>;
const InvalidPassword = ()=> <h1>Invalid Password</h1>;

const Password = () => {
    return(
        <Check isValid = {true}/>
    );
};

const Check = ({isValid})=>{
    if(isValid){
        return <ValidPassword/>;
    }
    return <InvalidPassword/>
};

export default Password;