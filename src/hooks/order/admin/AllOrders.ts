import { useQuery } from "@tanstack/react-query";
import { apiUrl, ENDPOINTS } from "@/constant/Api";
import { api } from "@/constant/Axios";
import { AxiosError } from "axios";
import type { finalOrderResponse } from "@/type/OrderType";
export function useAllOrders() {
  return useQuery< finalOrderResponse , AxiosError<finalOrderResponse>>({
    queryKey: ["allorders"],
    queryFn: async ({ signal }) => {
      const res = await api.get(apiUrl(ENDPOINTS.GETALLORDERS), {
        signal,
      });
      return res.data;
    },
  });
}
