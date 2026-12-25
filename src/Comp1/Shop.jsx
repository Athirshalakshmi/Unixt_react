import React, { useState } from 'react';
import Product from './Product.jsx'; // Make sure this path matches your file!
import Projectitem from './Projectitem.jsx';

const Shop = (props) => {
  const [product, setProduct] = useState({
    name: "phone",
    price: 10000,
    color: "blue"
  });

  return (
    <div>
      <h1>Welcome to the Shop</h1>
      <Product product={product} />
      <Projectitem />
    </div>
  );
};

export default Shop;
