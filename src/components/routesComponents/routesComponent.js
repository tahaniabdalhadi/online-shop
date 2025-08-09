import React from "react";
import PAGE_ROUTES from "../../constants/pageNames";
import HomePage from "../../pages/homePage";
import { Route, Routes } from "react-router-dom";
import ShopPage from "../../pages/shopPage";
import DetailesPage from "../../pages/detailesPage";
import ContactPage from "../../pages/contactPage";
import CheackoutPage from "../../pages/checkoutPage";
import CartPage from "../../pages/cartPage";
const RoutesComponent = () => {
  return (
    <Routes>
      <Route path={PAGE_ROUTES.HOME_PAGE} element={<HomePage />} />
      <Route path={PAGE_ROUTES.SHOP_PAGE} element={<ShopPage />} />
      <Route path={PAGE_ROUTES.DETAIL_PAGE} element={<DetailesPage />} />
      <Route path={PAGE_ROUTES.CART_PAGE} element={<CartPage />} />
      <Route path={PAGE_ROUTES.CHECKOUT_PAGE} element={<CheackoutPage />} />
      <Route path={PAGE_ROUTES.CONTACT_PAGE} element={<ContactPage />} />
    </Routes>
  );
};

export default RoutesComponent;
