import React from 'react'

const copyAction =()=> console.log("Stop stealing my content......!!!!!");

const Copy = () => {
  return (
    <div>
        <p onCopy={copyAction}>Lorem ipsum dolor sit amet consectetur, 
            adipisicing elit. Veritatis explicabo placeat alias 
            accusantium consequatur, blanditiis praesentium nemo.
             Itaque, sunt quaerat totam sapiente dicta quos illo explicabo 
             nisi reiciendis accusamus quod.</p>
    </div>
  );
};

export default Copy;