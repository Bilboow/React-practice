import React from 'react'

const Admin = ()=> <h3>Welcome Admin!</h3>;
const User = ()=> <h3>Welcome User..!</h3>;

const UserStatus = () => {
  return (
    <Status isLoggin = {true} isAdmin = {false}/>
  );
};

const Status =({isLoggin,isAdmin})=>{
    if(isLoggin && isAdmin){
        return <Admin/>;
    }
    if(isLoggin && !isAdmin){
        return <User/>
    }
}

export default UserStatus;