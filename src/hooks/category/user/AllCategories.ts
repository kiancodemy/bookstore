import { useQuery } from "@tanstack/react-query";
import { apiUrl, UserENDPOINTS } from "@/constant/Api";
import { api } from "@/constant/Axios";
import type { LoginResponse } from "@/type/Authnetication.Type";
import { AxiosError } from "axios";
import type { CategoryResponse } from "@/type/categotyType";
export function useAllUserCategory() {
  return useQuery<CategoryResponse, AxiosError<LoginResponse>>({
    queryKey: ["allusercategory"],
    queryFn: async ({ signal }) => {
      const res = await api.get(apiUrl(UserENDPOINTS.GETALLCATEGORIES), { signal });
      return res.data;
    },
  });
}
