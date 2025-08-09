


import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PAGE_ROUTES from '../../constants/pageNames';

const Navbar = () => {
  const [activeLink, setActiveLink] = useState(window.location.pathname);

  const handleLinkClick = (route) => {
    setActiveLink(route);
  };

  const navItems = [
    { path: PAGE_ROUTES.HOME_PAGE, label: 'Home' },
    { path: PAGE_ROUTES.SHOP_PAGE, label: 'Shop' },
    { path: PAGE_ROUTES.DETAIL_PAGE, label: 'Shop Detail' },
    { path: PAGE_ROUTES.CONTACT_PAGE, label: 'Contact' },
        { path: PAGE_ROUTES.CART_PAGE, label: 'Shopping Cart' },
    { path: PAGE_ROUTES.CHECKOUT_PAGE, label: 'Checkout' },

  ];

  const dropdownItems = [
  ];

  const categories = [
    { label: "Dresses", subItems: ["Men's Dresses", "Women's Dresses", "Baby's Dresses"] },
    "Shirts",
    "Jeans",
    "Swimwear",
    "Sleepwear",
    "Sportswear",
    "Jumpsuits",
    "Blazers",
    "Jackets",
    "Shoes",
  ];

  return (
    <div className="container-fluid bg-dark mb-30">
      <div className="row px-xl-5">
        <div className="col-lg-3 d-none d-lg-block">
          <a className="btn d-flex align-items-center justify-content-between bg-primary w-100" data-toggle="collapse" href="#navbar-vertical" style={{ height: '65px', padding: '0 30px' }}>
            <h6 className="text-dark m-0"><i className="fa fa-bars mr-2"></i>Categories</h6>
            <i className="fa fa-angle-down text-dark"></i>
          </a>
          <nav className="collapse position-absolute navbar navbar-vertical navbar-light align-items-start p-0 bg-light" id="navbar-vertical" style={{ width: 'calc(100% - 30px)', zIndex: 999 }}>
            <div className="navbar-nav w-100">
              {categories.map((category, index) => (
                <div key={index} className="nav-item dropdown dropright">
                  {typeof category === 'string' ? (
                     <a href="" className="nav-item nav-link">{category}</a>
                  ) : (
                    <>
                      <a href="#" className="nav-link dropdown-toggle" data-toggle="dropdown">{category.label} <i className="fa fa-angle-right float-right mt-1"></i></a>
                      <div className="dropdown-menu position-absolute rounded-0 border-0 m-0">
                        {category.subItems.map((subItem, subIndex) => (
                          <a key={subIndex} href="#" className="dropdown-item">{subItem}</a>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </nav>
        </div>
        <div className="col-lg-9">
          <nav className="navbar navbar-expand-lg bg-dark navbar-dark py-3 py-lg-0 px-0">
            <a href="#" className="text-decoration-none d-block d-lg-none">
              <span className="h1 text-uppercase text-dark bg-light px-2">Multi</span>
              <span className="h1 text-uppercase text-light bg-primary px-2 ml-n1">Shop</span>
            </a>
            <button type="button" className="navbar-toggler" data-toggle="collapse" data-target="#navbarCollapse">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse justify-content-between" id="navbarCollapse">
              <div className="navbar-nav mr-auto py-0">
                {navItems.map((item, index) => (
                  <Link
                    key={index}
                    to={item.path}
                    className={`nav-item nav-link ${activeLink === item.path ? 'active' : ''}`}
                    onClick={() => handleLinkClick(item.path)}
                  >
                    {item.label}
                  </Link>
                ))}
               
              </div>
              <div className="navbar-nav ml-auto py-0 d-none d-lg-block">
                <a href="#" className="btn px-0">
                  <i className="fas fa-heart text-primary"></i>
                  <span className="badge text-secondary border border-secondary rounded-circle" style={{ paddingBottom: '2px' }}>0</span>
                </a>
                <a href="#" className="btn px-0 ml-3">
                  <i className="fas fa-shopping-cart text-primary"></i>
                  <span className="badge text-secondary border border-secondary rounded-circle" style={{ paddingBottom: '2px' }}>0</span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Navbar;