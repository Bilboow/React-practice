import React from 'react'

const UserList = () => {
    const users =[
        {id:1 ,name:"Bob",age:23},
        {id:2 ,name:"Alice",age:25},
        {id:3 ,name:"Charlie",age:21}
    ];

  return (
    <main>
        {users.map(({id,name ,age})=>(
            <ul key = {id}>
                <li>{name}</li>
                <li>{age}</li>
            </ul>
        ))}
    </main>
  );
};

export default UserList;