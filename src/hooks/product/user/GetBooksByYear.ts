import { useQuery } from "@tanstack/react-query";
import { apiUrl, UserENDPOINTS } from "@/constant/Api";
import { api } from "@/constant/Axios";
import { AxiosError } from "axios";
import type { BookResponseByYear } from "@/type/Product";
export function useGetBookByYear() {
  return useQuery<BookResponseByYear, AxiosError<BookResponseByYear>>({
    queryKey: ["allBooks"],
    queryFn: async ({ signal }) => {
      const res = await api.get(apiUrl(UserENDPOINTS.GetBooksByYEAR), {
        signal,
      });
      return res.data;
    },
  });
}
