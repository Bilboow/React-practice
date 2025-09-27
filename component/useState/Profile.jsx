import React from 'react'
import { useState } from 'react'

const Profile = () => {

    const [profile,setProfile] = useState({
        name : "",
        age:"",
    });

    const handleChange = (e)=>{
        const {name,value} = e.target;

        setProfile((prevProfile)=>({
            ...prevProfile,
            [name]:value,
        }))
    }

  return (
    <div>
        <h1>Enter detail:</h1>
        <div>
            <label>Name:
                <input type="text" onChange={handleChange} name="name" value={profile.name} />
            </label>
        </div>
        <div>
            <label>Age:
                <input type="number" onChange={handleChange} name ="age" value={profile.age} />
            </label>
        </div>
        <div>
            <h2>Profile Information:</h2>
            <p>Name:{profile.name}</p>
            <p>Age:{profile.age}</p>
        </div>
    </div>
  )
}

export default Profile