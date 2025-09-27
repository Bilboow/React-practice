import React from 'react'
import { useState } from 'react';


const Friends = () => {

    const [friends,setFriends] = useState(["Abhi","John"]);
    const addFriend = ()=> setFriends([...friends,"Fool"]);
    const removeFriend = ()=> setFriends(friends.filter((f)=> f !== "John"));
    const updateFriend = ()=>{
        setFriends(friends.map( f => f == "Abhi" ? "Abhishek":f))
    };

  return (
    <div>
        {friends.map((f)=>(
            <li key = {Math.random()}>
                {f}
            </li>
        ))}
        <button onClick={addFriend}>Add Friend..!</button>
        <button onClick={removeFriend}> Remove Friend..!</button>
        <button onClick={updateFriend}>Update Friend...!</button>
    </div>
  );
};

export default Friends;