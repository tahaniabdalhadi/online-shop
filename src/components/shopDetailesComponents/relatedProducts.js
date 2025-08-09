import React from 'react';
import IMAGES_ASSETS from '../../constants/imagesAssets';
import ProductCard from '../homeComponents/productCard';
const products = [
    { id: 1, image: IMAGES_ASSETS.product1, name: 'Product 1', price: '123.00', oldPrice: '150.00', rating: 5, reviews: 99 },
    { id: 2, image: IMAGES_ASSETS.product2, name: 'Product 2', price: '130.00', oldPrice: '160.00', rating: 4, reviews: 80 },
    { id: 3, image: IMAGES_ASSETS.product3, name: 'Product 3', price: '140.00', oldPrice: '170.00', rating: 4.5, reviews: 70 },
    { id: 4, image: IMAGES_ASSETS.product4, name: 'Product 4', price: '150.00', oldPrice: '200.00', rating: 5, reviews: 90 },
    { id: 5, image: IMAGES_ASSETS.product5, name: 'Product 5', price: '160.00', oldPrice: '210.00', rating: 4.5, reviews: 60 },
];

const ProductItem = ({ product }) => (

    
    <div className="product-item bg-light">
        <div className="product-img position-relative overflow-hidden">
            <img className="img-fluid w-100" src={product.image} alt={product.name} />
            <div className="product-action">
                <a className="btn btn-outline-dark btn-square" href=""><i className="fa fa-shopping-cart"></i></a>
                <a className="btn btn-outline-dark btn-square" href=""><i className="far fa-heart"></i></a>
                <a className="btn btn-outline-dark btn-square" href=""><i className="fa fa-sync-alt"></i></a>
                <a className="btn btn-outline-dark btn-square" href=""><i className="fa fa-search"></i></a>
            </div>
        </div>
        <div className="text-center py-4">
            <a className="h6 text-decoration-none text-truncate" href="">{product.name}</a>
            <div className="d-flex align-items-center justify-content-center mt-2">
                <h5>${product.price}</h5>
                <h6 className="text-muted ml-2"><del>${product.oldPrice}</del></h6>
            </div>
            <div className="d-flex align-items-center justify-content-center mb-1">
                {Array.from({ length: product.rating }).map((_, index) => (
                    <small key={index} className="fa fa-star text-primary mr-1"></small>
                ))}
                <small>({product.reviews})</small>
            </div>
        </div>
    </div>
);

const RelatedProducts = ({  }) => (
    <div className="container-fluid py-5">
        <h2 className="section-title position-relative text-uppercase mx-xl-5 mb-4">
            <span className="bg-secondary pr-3">You May Also Like</span>
        </h2>
        <div className="row px-xl-5">
            <div className="col">
                <div className="owl-carousel related-carousel">
                    {products.map(product => (
                        <ProductCard   product={product} className="product-item bg-light" />
                    ))}
                </div>
            </div>
        </div>
    </div>
);

export default RelatedProducts;