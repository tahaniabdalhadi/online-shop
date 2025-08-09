import React from 'react';

const Featured = () => {
  const features = [
    { icon: 'fa-check', text: 'Quality Product' },
    { icon: 'fa-shipping-fast', text: 'Free Shipping' },
    { icon: 'fas fa-exchange-alt', text: '14-Day Return' },
    { icon: 'fa-phone-volume', text: '24/7 Support' },
  ];

  return (
    <div className="container-fluid pt-5">
      <div className="row px-xl-5 pb-3">
        {features.map((feature, index) => (
          <div className="col-lg-3 col-md-6 col-sm-12 pb-1" key={index}>
            <div className="d-flex align-items-center bg-light mb-4" style={{ padding: '30px' }}>
              <h1 className={`fa ${feature.icon} text-primary m-0 mr-3`}></h1>
              <h5 className="font-weight-semi-bold m-0">{feature.text}</h5>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Featured;