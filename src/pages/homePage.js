 import MainLayoutPage from "../components/commonComponents/mainLayoutPage";
import Carousel from "../components/homeComponents/carousel";
import Categories from "../components/homeComponents/categories";
import Featured from "../components/homeComponents/features";
 import Offer from "../components/homeComponents/offers";
import Products from "../components/homeComponents/products";
import Vendor from "../components/homeComponents/vendor";
const HomePage = () => {
  return (
    <MainLayoutPage title="Car broker">
      <div className="flex flex-col gap-12  ">
       
        <Carousel />
        <Featured />
        <Categories />
        <Products />
        <Offer />
        <Vendor />
      </div>
    </MainLayoutPage>
  );
};

export default HomePage;
