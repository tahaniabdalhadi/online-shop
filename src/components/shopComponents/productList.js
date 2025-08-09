 import IMAGES_ASSETS from '../../constants/imagesAssets';
import ProductCard from '../homeComponents/productCard';
import React, { useState } from 'react';

const Pagination = ({ totalPages }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <ul className="pagination justify-content-center">
      <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
        <a className="page-link" onClick={() => handlePageChange(currentPage - 1)}>Previous</a>
      </li>
      {[...Array(totalPages)].map((_, index) => {
        const page = index + 1;
        return (
          <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
            <a className="page-link" onClick={() => handlePageChange(page)}>{page}</a>
          </li>
        );
      })}
      <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
        <a className="page-link" onClick={() => handlePageChange(currentPage + 1)}>Next</a>
      </li>
    </ul>
  );
};

 
const products = [
  { id: 1, image: IMAGES_ASSETS.product1, name: 'Product Name 1', price: '$123.00', oldPrice: '$123.00', rating: 5, reviews: 99 },
  { id: 2, image: IMAGES_ASSETS.product2, name: 'Product Name 2', price: '$123.00', oldPrice: '$123.00', rating: 4.5, reviews: 99 },
  { id: 3, image: IMAGES_ASSETS.product3, name: 'Product Name 3', price: '$123.00', oldPrice: '$123.00', rating: 4, reviews: 99 },
  { id: 4, image:IMAGES_ASSETS.product4, name: 'Product Name 4', price: '$123.00', oldPrice: '$123.00', rating: 3, reviews: 99 },
  { id: 5, image:IMAGES_ASSETS.product5, name: 'Product Name 5', price: '$123.00', oldPrice: '$123.00', rating: 5, reviews: 99 },
  { id: 6, image:IMAGES_ASSETS.product6, name: 'Product Name 6', price: '$123.00', oldPrice: '$123.00', rating: 4.5, reviews: 99 },
  { id: 7, image:IMAGES_ASSETS.product7, name: 'Product Name 7', price: '$123.00', oldPrice: '$123.00', rating: 4, reviews: 99 },
  { id: 8, image: IMAGES_ASSETS.product8, name: 'Product Name 8', price: '$123.00', oldPrice: '$123.00', rating: 3.5, reviews: 99 },
  { id: 9, image: IMAGES_ASSETS.product9, name: 'Product Name 9', price: '$123.00', oldPrice: '$123.00', rating: 4, reviews: 99 },
];

const ProductList = () => {
  return (
    <div className="col-lg-9 col-md-8">
      <div className="row pb-3">
        <div className="col-12 pb-1">
          <div className="d-flex align-items-center justify-content-between mb-4">
            <div>
              <button className="btn btn-sm btn-light"><i className="fa fa-th-large"></i></button>
              <button className="btn btn-sm btn-light ml-2"><i className="fa fa-bars"></i></button>
            </div>
            <div className="ml-2">
              <div className="btn-group">
                <button type="button" className="btn btn-sm btn-light dropdown-toggle" data-toggle="dropdown">Sorting</button>
                <div className="dropdown-menu dropdown-menu-right">
                  <a className="dropdown-item" href="#">Latest</a>
                  <a className="dropdown-item" href="#">Popularity</a>
                  <a className="dropdown-item" href="#">Best Rating</a>
                </div>
              </div>
              <div className="btn-group ml-2">
                <button type="button" className="btn btn-sm btn-light dropdown-toggle" data-toggle="dropdown">Showing</button>
                <div className="dropdown-menu dropdown-menu-right">
                  <a className="dropdown-item" href="#">10</a>
                  <a className="dropdown-item" href="#">20</a>
                  <a className="dropdown-item" href="#">30</a>
                </div>
              </div>
            </div>
          </div>
        </div>
        {products.map((product, index) => (
        <ProductCard key={index} product={product} className="col-lg-4 col-md-6 col-sm-6 pb-1"/>
      ))}

        
        
        <div className="col-12">
          <nav>
             <Pagination totalPages={5} />
          </nav>
        </div>
      </div>
    </div>
  );
};

export default ProductList;