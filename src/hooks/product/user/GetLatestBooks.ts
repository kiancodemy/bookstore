import { useQuery } from "@tanstack/react-query";
import { apiUrl, UserENDPOINTS } from "@/constant/Api";
import { api } from "@/constant/Axios";
import type { LatestBooksResponse } from "@/type/Product";
import { AxiosError } from "axios";

export function useGetAllLatestBooks() {
  return useQuery<LatestBooksResponse, AxiosError<LatestBooksResponse>>({
    queryKey: ["lastestBooks"],
    queryFn: async () => {
      const res = await api.get(apiUrl(UserENDPOINTS.GetLATESTBooks), {});
      return res.data;
    },
  });
}
