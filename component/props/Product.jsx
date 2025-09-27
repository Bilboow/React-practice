import React from 'react'

const Product = () => {
  return (
    <P_detail 
    name ="Laptop"
    price = {1000}/>
  );
};

const P_detail =({name,price})=>{
    return(
        <div>
            <h2>Product: {name}</h2>
            <p>Price: {price}</p>
        </div>
    );
};

export default Product;