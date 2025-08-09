import React from 'react';
import ProductCard from './productCard';
import IMAGES_ASSETS from '../../constants/imagesAssets';

const products = [
  { image: IMAGES_ASSETS.product1, name: 'Product Name Goes Here', price: '$123.00', oldPrice: '$123.00', rating: 5, reviews: 99 },
  { image: IMAGES_ASSETS.product2, name: 'Product Name Goes Here', price: '$123.00', oldPrice: '$123.00', rating: 4.5, reviews: 99 },
  { image: IMAGES_ASSETS.product3, name: 'Product Name Goes Here', price: '$123.00', oldPrice: '$123.00', rating: 4.5, reviews: 99 },
  { image: IMAGES_ASSETS.product4, name: 'Product Name Goes Here', price: '$123.00', oldPrice: '$123.00', rating: 3.5, reviews: 99 },
  { image: IMAGES_ASSETS.product5, name: 'Product Name Goes Here', price: '$123.00', oldPrice: '$123.00', rating: 5, reviews: 99 },
  { image: IMAGES_ASSETS.product6, name: 'Product Name Goes Here', price: '$123.00', oldPrice: '$123.00', rating: 4.5, reviews: 99 },
  { image: IMAGES_ASSETS.product7, name: 'Product Name Goes Here', price: '$123.00', oldPrice: '$123.00', rating: 4.5, reviews: 99 },
  { image: IMAGES_ASSETS.product8, name: 'Product Name Goes Here', price: '$123.00', oldPrice: '$123.00', rating: 3, reviews: 99 },
];

const Products = () => {
  return (
    <div className="container-fluid pt-5 pb-3">
      <h2 className="section-title position-relative text-uppercase mx-xl-5 mb-4">
        <span className="bg-secondary pr-3">Featured Products</span>
      </h2>
      <div className="row px-xl-5">
        {products.map((product, index) => (
        <ProductCard key={index} product={product} />
      ))}
      </div>
    </div>
  );
};

export default Products;