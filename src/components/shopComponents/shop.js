import React from 'react';
import ShopSidebar from './shopSidebar';
import ProductList from './productList';
 
const Shop = () => {
  return (
    <div className="container-fluid">
      <div className="row px-xl-5">
        {/* Shop Sidebar Start */}
        <ShopSidebar />
        {/* Shop Sidebar End */}

        {/* Shop Product Start */}
        <ProductList />
        {/* Shop Product End */}
      </div>
    </div>
  );
};

export default Shop;