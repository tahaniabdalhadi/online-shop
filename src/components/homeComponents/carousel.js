import React from 'react';
import IMAGES_ASSETS from '../../constants/imagesAssets';

const carouselData = [
  {
    id: 1,
    image: IMAGES_ASSETS.carousel1,
    title: 'Men Fashion',
    description: 'Lorem rebum magna amet lorem magna erat diam stet. Sadips duo stet amet amet ndiam elitr ipsum diam',
  },
  {
    id: 2,
    image: IMAGES_ASSETS.carousel2,
    title: 'Women Fashion',
    description: 'Lorem rebum magna amet lorem magna erat diam stet. Sadips duo stet amet amet ndiam elitr ipsum diam',
  },
  {
    id: 3,
    image: IMAGES_ASSETS.carousel3,
    title: 'Kids Fashion',
    description: 'Lorem rebum magna amet lorem magna erat diam stet. Sadips duo stet amet amet ndiam elitr ipsum diam',
  },
];

const offersData = [
  {
    id: 1,
    image: IMAGES_ASSETS.offer1,
    title: 'Special Offer',
    discount: 'Save 20%',
  },
  {
    id: 2,
    image: IMAGES_ASSETS.offer2,
    title: 'Special Offer',
    discount: 'Save 20%',
  },
];

const Offer = ({ image, title, discount }) => (
  <div className="product-offer mb-30" style={{ height: '200px' }}>
    <img className="img-fluid" src={image} alt={title} />
    <div className="offer-text">
      <h6 className="text-white text-uppercase">{discount}</h6>
      <h3 className="text-white mb-3">{title}</h3>
      <a href="#" className="btn btn-primary">Shop Now</a>
    </div>
  </div>
);

const Carousel = () => {
  return (
    <div className="container-fluid mb-3">
      <div className="row px-xl-5">
        <div className="col-lg-8">
          <div id="header-carousel" className="carousel slide carousel-fade mb-30 mb-lg-0" data-ride="carousel">
            <ol className="carousel-indicators">
              {carouselData.map((item, index) => (
                <li key={item.id} data-target="#header-carousel" data-slide-to={index} className={index === 0 ? 'active' : ''}></li>
              ))}
            </ol>
            <div className="carousel-inner">
              {carouselData.map((item, index) => (
                <div key={item.id} className={`carousel-item position-relative ${index === 0 ? 'active' : ''}`} style={{ height: '430px' }}>
                  <img className="position-absolute w-100 h-100" src={item.image} style={{ objectFit: 'cover' }} alt={item.title} />
                  <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
                    <div className="p-3" style={{ maxWidth: '700px' }}>
                      <h1 className="display-4 text-white mb-3 animate__animated animate__fadeInDown">{item.title}</h1>
                      <p className="mx-md-5 px-5 animate__animated animate__bounceIn">{item.description}</p>
                      <a className="btn btn-outline-light py-2 px-4 mt-3 animate__animated animate__fadeInUp" href="#">Shop Now</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          {offersData.map((offer) => (
            <Offer key={offer.id} image={offer.image} title={offer.title} discount={offer.discount} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Carousel;