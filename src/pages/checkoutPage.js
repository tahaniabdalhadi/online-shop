 import MainLayoutPage from "../components/commonComponents/mainLayoutPage";
 import Checkout from "../components/cheackoutComponents/cheackout";
const CheackoutPage = () => {
  return (
    <MainLayoutPage title="Car broker">
      <div className="flex flex-col gap-12  ">
        <Checkout />
      </div>
    </MainLayoutPage>
  );
};

export default CheackoutPage;
