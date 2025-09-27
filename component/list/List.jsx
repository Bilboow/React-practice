import React from 'react'

const List = () => {
    const numbers = [1,2,3,4,5,6,7];
    const userinfo = [
        {
            name:"abhis",
            email:"abhis@gmail.com",
            location:"India"
        },
        {
            name:"hhhhh",
            email:"hhhhh@gmail.com",
            location:"Japan"
        },
        {
            name:"cccc",
            email:"cccc@gmail.com",
            location:"UK"
        }
    ];
  return (
    <main>
        {numbers.map((number)=>(
            <ul key={number}>
                <li>{number}</li>
            </ul>
        ))}
        {userinfo.map(user=>(
            <ul key ={Math.random()}>
                <li>{user.name}</li>
                <li>{user.location}</li>
                <li>{user.email}</li>
            </ul>
        ))}
    </main>
  );
};

export default List;