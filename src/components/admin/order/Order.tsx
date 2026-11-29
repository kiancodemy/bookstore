import OrderHeader from "./header/OrderHeader";
import SearchOrder from "./filter/SearchOrder";
import OrderFilter from "./filter/OrderFilter";
import AllOrderStatistic from "./item/AllOrderStatistic";
import OrderItems from "./item/OrderItems";
export default function Order() {
  return (
    <div className="flex flex-col container mx-auto ">
      <OrderHeader></OrderHeader>
      <AllOrderStatistic></AllOrderStatistic>
      <OrderFilter></OrderFilter>
      <SearchOrder></SearchOrder>
      <OrderItems></OrderItems>
    </div>
  );
}
