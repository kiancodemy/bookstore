import AddressItem from "../adress/AddressItem";
import EmptyAdress from "../adress/EmptyAdress";
import ErrorBoundry from "../Error/ErrorBoundry";
import { useAllAddress } from "@/hooks/address/GetallUserAddress";
export default function AdressItems() {
  const { data, isLoading, isSuccess, isError, error } = useAllAddress();
  return (
    <ErrorBoundry
      isError={isError}
      isSuccess={isSuccess}
      isLoading={isLoading}
      error={error?.response?.data.message}
    >
      {data?.data.length == 0 ? (
        <EmptyAdress></EmptyAdress>
      ) : (
        <div className="flex flex-col gap-y-3">
          {data?.data?.map((item) => {
            return <AddressItem key={item.id} address={item}></AddressItem>;
          })}
        </div>
      )}
    </ErrorBoundry>
  );
}
