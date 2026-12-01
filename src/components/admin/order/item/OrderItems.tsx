import ErrorBoundry from "@/components/Error/ErrorBoundry";
import { useAllOrders } from "@/hooks/order/admin/AllOrders";
import OrderItem from "./OrderItem";
import Empty from "@/components/Error/Empty";
import Pagination from "@/components/pagination/Pagination";
export default function OrderItems() {
  const { data, isError, error, isLoading, isSuccess } = useAllOrders();
  console.log(data);
  return (
    <ErrorBoundry
      isError={isError}
      error={error?.response?.data.message}
      isLoading={isLoading}
      isSuccess={isSuccess}
    >
      {data?.data.content.length == 0 && (
        <Empty message="محصولی موجود نمیباشد" />
      )}
      {data?.data?.content.length && (
        <div className="flex bg-white rounded-md p-4 gap-y-20 flex-col">
          <div className="flex flex-col gap-y-3">
            {data.data.content.map((item) => (
              <OrderItem key={item.id} item={item}></OrderItem>
            ))}
          </div>

          <Pagination
            currenctpage={data.data.page}
            pageNumber={data?.data.totalPages}
          ></Pagination>
        </div>
      )}
    </ErrorBoundry>
  );
}
