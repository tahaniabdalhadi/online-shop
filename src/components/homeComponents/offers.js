import React from 'react';
import IMAGES_ASSETS from '../../constants/imagesAssets';

const offers = [
  { image: IMAGES_ASSETS.offer1, discount: 'Save 20%', title: 'Special Offer', link: '#' },
  { image:  IMAGES_ASSETS.offer2, discount: 'Save 20%', title: 'Special Offer', link: '#' },
];

const Offer = () => {
  return (
    <div className="container-fluid pt-5 pb-3">
      <div className="row px-xl-5">
        {offers.map((offer, index) => (
          <div className="col-md-6" key={index}>
            <div className="product-offer mb-30" style={{ height: '300px' }}>
              <img className="img-fluid" src={offer.image} alt={offer.title} />
              <div className="offer-text">
                <h6 className="text-white text-uppercase">{offer.discount}</h6>
                <h3 className="text-white mb-3">{offer.title}</h3>
                <a href={offer.link} className="btn btn-primary">Shop Now</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Offer;