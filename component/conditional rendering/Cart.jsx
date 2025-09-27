import React from 'react'

const Cart = () => {
    const items = ["EarBud","Headphone","Laptop","Computer"];

  return (
    <div>
        <h1>Cart 🛒</h1>
        {items.length > 0 && <h2>You have {items.length} in your cart.</h2>}

        <ul>
            <h4>Product:</h4>
            {items.map((item)=>(
                <li key = {Math.random()} >{item}</li>
            ))}
        </ul>
    </div>
  );
};

export default Cart;