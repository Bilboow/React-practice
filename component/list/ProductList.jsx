import React from 'react'

const ProductList = () => {
    const products = [
        {id:1, name:"Laptop", price:600},
        {id:2, name:"Computer", price:900},
        {id:3, name:"Headphone", price:1200}
    ]
  return (
    <div>
        {products.map(({id,name,price})=>(
            <ul key = {id}>
                <li>ID:{id}</li>
                <li>Name:{name}</li>
                <li>Price:{price}</li>
            </ul>
        ))}
    </div>
  );
};

export default ProductList;