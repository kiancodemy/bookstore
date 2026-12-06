import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";

import toasters from "@/utility/toaster";
import { apiUrl, UserENDPOINTS } from "@/constant/Api";
import useAuthStore from "@/store/useAuthStore";
import { api } from "@/constant/Axios";
import type {
  UpdateUserInfoRequest,
  UpdateUserInfoResponse,
} from "@/type/Product";

export function useUpdateUser() {
  const setjwt = useAuthStore((s) => s.setJwtToken);

  return useMutation<
    UpdateUserInfoResponse,
    AxiosError<UpdateUserInfoResponse>,
    UpdateUserInfoRequest
  >({
    mutationFn: async (data: UpdateUserInfoRequest) => {
      const res = await api.put<UpdateUserInfoResponse>(
        apiUrl(UserENDPOINTS.UPDATEUSERINFO),
        data,
      );
      return res.data;
    },
    onSuccess: (data) => {
      toasters("success", data.message);

      setjwt(data?.data);
    },
    onError: (error) => {
      if (error.code === "ECONNABORTED") {
        toasters(
          "error",
          "زمان درخواست به پایان رسید. لطفاً دوباره تلاش کنید.",
        );
        return;
      }
      toasters("error", error.response?.data.message || "خطای داخلی");
    },
  });
}
