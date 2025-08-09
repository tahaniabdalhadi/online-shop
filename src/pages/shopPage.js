import React from "react";
import MainLayoutPage from "../components/commonComponents/mainLayoutPage";
import Shop from "../components/shopComponents/shop";
const ShopPage = () => {
  return (
    <MainLayoutPage title="Car broker">
      <div className="flex flex-col gap-12  ">
        <Shop />
      </div>
    </MainLayoutPage>
  );
};

export default ShopPage;
