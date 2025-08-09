import React from 'react';
import PriceFilter from './priceFilter';
import ColorFilter from './colorFilter';
import SizeFilter from './sizeFilter';

const ShopSidebar = () => {
  return (
    <div className="col-lg-3 col-md-4">
       <PriceFilter />
       <ColorFilter />
       <SizeFilter />
    </div>
  );
};

export default ShopSidebar;