import React from 'react'

function moveHandler() {
    alert("Mouse move event fired");
    console.log("Mouse move event fired");
};

const Move = () => {
  return (
    <div>
        <p onMouseMove={moveHandler}>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Alias quis quo, sed dignissimos in tempora excepturi ea, 
            neque facere assumenda necessitatibus cumque mollitia ex 
            ratione ducimus vero illo! Sunt, dolorem!</p>
    </div>
  );
};

export default Move;