import { useQuery } from "@tanstack/react-query";
import { apiUrl, UserENDPOINTS} from "@/constant/Api";
import { api } from "@/constant/Axios";
import type { AddressResponse } from "@/type/Address";
import { AxiosError } from "axios";
export function useAllAddress() {
  return useQuery<AddressResponse, AxiosError<AddressResponse>>({
    queryKey: ["allAddress"],
    queryFn: async ({ signal }) => {
      const res = await api.get(apiUrl( UserENDPOINTS.GETALLUSERADDRESS), { signal });
      return res.data;
    },
  });
}
