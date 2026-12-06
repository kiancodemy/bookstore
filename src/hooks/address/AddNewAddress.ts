import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import toasters from "@/utility/toaster";
import { apiUrl,UserENDPOINTS } from "@/constant/Api";
import useModalHanlder from "@/store/useModals";
import { api } from "@/constant/Axios";
import { useQueryClient } from "@tanstack/react-query";
import type { AddressRequest } from "@/type/Address";
import type { CreateAddressResponse } from "@/type/Address";
export function useAddNewAddress() {
  const closeModal = useModalHanlder(s=>s.setAddAddressModal)
  const queryClient = useQueryClient();
  return useMutation<
    CreateAddressResponse,
    AxiosError<CreateAddressResponse>,
    AddressRequest
  >({
    mutationFn: async (data: AddressRequest) => {
      const res = await api.post<CreateAddressResponse>(
        apiUrl(UserENDPOINTS.CREATNEWADDRESS),
        data,
      );
      return res.data;
    },
    onSuccess: (data) => {
      closeModal(false);
      toasters("success", data.message);
      queryClient.invalidateQueries({ queryKey: ["allAddress"] });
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
