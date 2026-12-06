import useAuthStore from "@/store/useAuthStore";
import jwtDecoder from "@/constant/JwtDecoderFunction";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import type { UpdateUserInfoRequest } from "@/type/Product";
import { useUpdateUser } from "@/hooks/product/user/UpdateUser";
export default function EditProfile() {
  const jwt = useAuthStore((s) => s.jwtToken);
  const jwtdecoded = jwt && jwtDecoder(jwt);

  /// react hook form config ///

  const {
    register,
    handleSubmit,
    reset,

    formState: { errors, isDirty },
  } = useForm<UpdateUserInfoRequest>({
    mode: "onTouched",
    defaultValues: { name: "", lastName: "", email: "" },
  });
  const { mutate, isPending } = useUpdateUser();
  const onSubmit = (datas: UpdateUserInfoRequest) => {
    console.log(datas);
    mutate(datas);
  };
  useEffect(() => {
    if (jwtdecoded) {
      reset({
        name: jwtdecoded.name ?? "",
        lastName: jwtdecoded.lastName ?? "",
        email: jwtdecoded.email ?? "",
      });
    }
  }, [jwt, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="border divide-y divide-gray-300 bg-white border-gray-300 rounded-md p-4 flex flex-col "
    >
      <div className="flex">
        <h1 className="text-blue-900 py-4 md:text-lg">اطلاعات حساب کاربری</h1>
      </div>
      <div className="flex md:flex-row py-4 gap-x-6 flex-col gap-y-2">
        {/**name */}
        <div className="md:basis-1/3 md:text-sm flex flex-col gap-y-2 gap-x-2">
          <p className="text-gray-400"> نام :</p>
          <input
            {...register("name", {
              required: { value: true, message: "نام الزامی است" },
            })}
            className="rounded-md   p-2 outline focus:outline-2 outline-gray-300  focus:outline-blue-500"
          ></input>
          <p className="text-xs text-red-500"> {errors.name?.message}</p>
        </div>
        {/**lastName*/}
        <div className="md:basis-1/3 md:text-sm flex flex-col gap-y-2 gap-x-2">
          <p className="text-gray-400"> نام خانوادگی :</p>
          <input
            {...register("lastName", {
              required: { value: true, message: "نام الزامی است" },
            })}
            className="rounded-md   p-2 outline focus:outline-2 outline-gray-300  focus:outline-blue-500"
          ></input>
          <p className="text-xs text-red-500"> {errors.lastName?.message}</p>
        </div>
        <div className="md:basis-1/3 md:text-sm flex flex-col gap-y-2 gap-x-2">
          <p className="text-gray-400"> ایمیل: </p>
          <input
            {...register("email", {
              required: { value: true, message: "نام الزامی است" },
            })}
            className="rounded-md  p-2 outline focus:outline-2 outline-gray-300  focus:outline-blue-500"
          ></input>
          <p className="text-xs text-red-500"> {errors.email?.message}</p>
        </div>
      </div>
      <div className="py-3">
        <button
          disabled={!isDirty || isPending}
          type="submit"
          className="text-sm disabled:bg-gray-400 rounded-md self-start bg-green text-white py-2 cursor-pointer hover:bg-green-500 px-6"
        >
          به روز رسانی
        </button>
      </div>
    </form>
  );
}
