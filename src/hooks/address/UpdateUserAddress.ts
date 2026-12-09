import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import toasters from "@/utility/toaster";
import { apiUrl, UserENDPOINTS } from "@/constant/Api";
import type { LoginResponse } from "@/type/Authnetication.Type";
import { useQueryClient } from "@tanstack/react-query";
import { api } from "@/constant/Axios";
import type { UpdateAddressRequest } from "@/type/Address";
import useModalHanlder from "@/store/useModals";
export function useUpdateAddress(id: number) {
  const queryClient = useQueryClient();
  const closer = useModalHanlder((s) => s.setupdateAddressModal);

  return useMutation<
    LoginResponse,
    AxiosError<LoginResponse>,
    UpdateAddressRequest
  >({
    mutationFn: async (data: UpdateAddressRequest) => {
      const res = await api.put<LoginResponse>(
        apiUrl(`${UserENDPOINTS.UPDATEADDRESS}${id}`),
        data,
      );
      return res.data;
    },
    onSuccess: (data) => {
      toasters("success", data.message);
      queryClient.invalidateQueries({ queryKey: ["allAddress"] });
      closer(false);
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

      // I will fire first
    },
  });
}
