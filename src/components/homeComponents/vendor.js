import React from "react";
import IMAGES_ASSETS from "../../constants/imagesAssets";

const vendors = [
  IMAGES_ASSETS.vendor1,
  IMAGES_ASSETS.vendor2,
  IMAGES_ASSETS.vendor3,
  IMAGES_ASSETS.vendor4,
  IMAGES_ASSETS.vendor5,
  IMAGES_ASSETS.vendor6,
  IMAGES_ASSETS.vendor7,
  IMAGES_ASSETS.vendor8,
];

const Vendor = () => {
  return (
    <div className="container-fluid py-5">
        <div className="row px-xl-5">
            <div className="col">
                <div className="owl-carousel vendor-carousel">
            {vendors.map((vendor, index) => (
              <div className="bg-light p-4" key={index}>
                <img src={vendor} alt={`Vendor ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vendor;
