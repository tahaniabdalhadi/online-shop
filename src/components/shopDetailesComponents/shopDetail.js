import React from 'react';
import IMAGES_ASSETS from '../../constants/imagesAssets';

const ProductCarousel = ({ images }) => (
    <div id="product-carousel" className="carousel slide" data-ride="carousel">
        <div className="carousel-inner bg-light">
            {images.map((image, index) => (
                <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={index}>
                    <img className="w-100 h-100" src={image} alt="Product Image" />
                </div>
            ))}
        </div>
        <a className="carousel-control-prev" href="#product-carousel" data-slide="prev">
            <i className="fa fa-2x fa-angle-left text-dark"></i>
        </a>
        <a className="carousel-control-next" href="#product-carousel" data-slide="next">
            <i className="fa fa-2x fa-angle-right text-dark"></i>
        </a>
    </div>
);

const ProductDetails = ({ name, price, description, reviews }) => (
    <div className="h-100 bg-light p-30">
        <h3>{name}</h3>
        <div className="d-flex mb-3">
            <div className="text-primary mr-2">
                {Array.from({ length: 4 }, (_, i) => (
                    <small key={i} className="fas fa-star"></small>
                ))}
                <small className="fas fa-star-half-alt"></small>
                <small className="far fa-star"></small>
            </div>
            <small className="pt-1">({reviews} Reviews)</small>
        </div>
        <h3 className="font-weight-semi-bold mb-4">${price}</h3>
        <p className="mb-4">{description}</p>
        {/* Size and Color options will go here */}
        <div className="d-flex align-items-center mb-4 pt-2">
            <button className="btn btn-primary px-3"><i className="fa fa-shopping-cart mr-1"></i> Add To Cart</button>
        </div>
    </div>
);

const ProductTabs = () => (
    <div className="nav nav-tabs mb-4">
        <a className="nav-item nav-link text-dark active" data-toggle="tab" href="#tab-pane-1">Description</a>
        <a className="nav-item nav-link text-dark" data-toggle="tab" href="#tab-pane-2">Information</a>
        <a className="nav-item nav-link text-dark" data-toggle="tab" href="#tab-pane-3">Reviews (0)</a>
    </div>
);

const ShopDetail = () => {
    const images = [
       IMAGES_ASSETS.product1,
        IMAGES_ASSETS.product2,
       IMAGES_ASSETS.product3,
       IMAGES_ASSETS.product4
    ];

    return (
        <div className="container-fluid pb-5">
            <div className="row px-xl-5">
                <div className="col-lg-5 mb-30">
                    <ProductCarousel images={images} />
                </div>
                <div className="col-lg-7 h-auto mb-30">
                    <ProductDetails 
                        name="Product Name Goes Here" 
                        price="150.00" 
                        description="Volup erat ipsum diam elitr rebum et dolor." 
                        reviews={99} 
                    />
                </div>
            </div>
            <div className="row px-xl-5">
                <div className="col">
                    <div className="bg-light p-30">
                        <ProductTabs />
                        <div className="tab-content">
                            <div className="tab-pane fade show active" id="tab-pane-1">
                                <h4 className="mb-3">Product Description</h4>
                                <p>Description details here...</p>
                            </div>
                            <div className="tab-pane fade" id="tab-pane-2">
                                <h4 className="mb-3">Additional Information</h4>
                                <p>Additional information here...</p>
                            </div>
                            <div className="tab-pane fade" id="tab-pane-3">
                                <h4 className="mb-4">Leave a review</h4>
                                {/* Review Form Here */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopDetail;