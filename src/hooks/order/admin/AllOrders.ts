import { useQuery } from "@tanstack/react-query";
import { apiUrl, ENDPOINTS } from "@/constant/Api";
import { api } from "@/constant/Axios";
import { useSearchParams } from "react-router-dom";
import { AxiosError } from "axios";
import type { finalOrderResponse } from "@/type/OrderType";
export function useAllOrders() {
  const [searchParams] = useSearchParams();
  const params = Object.fromEntries(searchParams.entries());
  return useQuery<finalOrderResponse, AxiosError<finalOrderResponse>>({
    queryKey: ["allorders", params],
    queryFn: async ({ signal }) => {
      const res = await api.get(apiUrl(ENDPOINTS.GETALLORDERS), {
        signal,
        params,
      });
      return res.data;
    },
    staleTime: 5 * 60 * 1000, 
  });
}
