import React from "react";
import MainLayoutPage from "../components/commonComponents/mainLayoutPage";
import Shop from "../components/shopComponents/shop";
import ShopDetail from "../components/shopDetailesComponents/shopDetail";
import RelatedProducts from "../components/shopDetailesComponents/relatedProducts";
const DetailesPage = () => {
  return (
    <MainLayoutPage title="Car broker">
      <div className="flex flex-col gap-12  ">
        <ShopDetail />
        <RelatedProducts/>
      </div>
    </MainLayoutPage>
  );
};

export default DetailesPage;
