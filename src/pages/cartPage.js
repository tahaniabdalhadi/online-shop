 import MainLayoutPage from "../components/commonComponents/mainLayoutPage";
 import Cart from "../components/cartComponents/cart";
const CartPage = () => {
  return (
    <MainLayoutPage title="Car broker">
      <div className="flex flex-col gap-12  ">
        <Cart />
      </div>
    </MainLayoutPage>
  );
};

export default CartPage;
