import React from 'react'

const Product = (props) => {
  console.log (props );
  return (
    <div>
      <h1>Find the best products</h1>

      <p>Product Name: {props.product.name}</p>
      <p>Product Price: {props.product.price}</p>
      <p>Product Color: {props.product.color}</p>
    </div>
  );
}

export default Product