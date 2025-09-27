import React from 'react'
import { useState,useEffect } from 'react'

const FetchDataEffect = () => {

    const [post,setPost] = useState([]);

    useEffect(()=>{
        console.log("Fetch data useEffect")
        async function  getPost() { 
            const result = await fetch("https://jsonplaceholder.typicode.com/posts");
            const data = await result.json();

            if(data && data.length) setPost(data);
        }

        getPost();
    },[]);

  return (
    <div>
        <h1>FetchDataEffect</h1>
        <h2>Show data:</h2>

        <ul>
            {post.map(info =>(
                <li key ={info.id}>
                    Title:== {info.title} 
                    <br/>
                    Body:== {info.body}
                </li>
            ))}
        </ul>

    </div>
  )
}

export default FetchDataEffect