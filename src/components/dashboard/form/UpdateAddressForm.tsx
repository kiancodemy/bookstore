import { useMemo } from "react";
import Select from "react-select";
import { IoCloseOutline } from "react-icons/io5";
import useModalHanlder from "@/store/useModals";
import { Controller, useForm, useWatch } from "react-hook-form";
import { getProvincesList, getCities } from "@code-plate/iran-cities";
// Province options
const provinceOptions = getProvincesList().map((province) => ({
  value: province.fa,
  label: province.fa,
}));

type SelectOption = {
  value: string;
  label: string;
};

type AddressRequest = {
  province: string;
  city: string;
  postalCode: string;
  phoneNumber: string;
  staticNumber: string;
  description: string;
};
import type { AddressType } from "@/type/Address";
import { useUpdateAddress } from "@/hooks/address/UpdateUserAddress";

export default function UpdateAddressForm({
  address,
}: {
  address: AddressType;
}) {
  const closeModal = useModalHanlder((s) => s.setupdateAddressModal);
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<AddressRequest>({
    mode: "onTouched",
    defaultValues: {
      province: address.province,
      city: address.city,
      postalCode: address.postalCode,
      phoneNumber: address.phoneNumber,
      staticNumber: address.staticNumber,
      description: address.description,
    },
  });

  // Watch selected province
  const selectedProvince = useWatch({
    control,
    name: "province",
  });

  // Get cities belonging to selected province
  const cityOptions = useMemo(() => {
    if (!selectedProvince) return [];

    return getCities(selectedProvince).map((city) => ({
      value: city.fa,
      label: city.fa,
    }));
  }, [selectedProvince]);
  const { mutate, isPending } = useUpdateAddress(address.id);

  const onSubmit = (data: AddressRequest) => {
    mutate(data);
  };

  const inputClass =
    "w-full rounded-md border border-gray-300 p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500";

  const labelClass = "text-sm text-gray-600";

  const errorClass = "text-xs text-red-500";

  return (
    <div className="fixed inset-0 z-5000 bg-gray-900/40 flex justify-center items-start overflow-y-auto px-3 py-3">
      <form
        onSubmit={handleSubmit(onSubmit)}
        dir="rtl"
        className="bg-white mt-5 p-5 flex flex-col gap-y-5 rounded-md w-full max-w-2xl shadow-lg"
      >
        {/* Title */}
        <div className="border-b flex justify-between border-gray-200 pb-2">
          <h2 className="text-lg font-semibold text-blue-900">
            افزودن آدرس جدید
          </h2>
          <div
            onClick={() => closeModal(false)}
            className="flex p-2 rounded-full bg-gray-300"
          >
            <IoCloseOutline className="w-5 h-5 cursor-pointer"></IoCloseOutline>
          </div>
        </div>
        {/* Province and City */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Province */}
          <div className="flex flex-col gap-y-2">
            <label className={labelClass}>استان</label>

            <Controller
              name="province"
              control={control}
              rules={{ required: "انتخاب استان الزامی است" }}
              render={({ field }) => (
                <Select<SelectOption>
                  options={provinceOptions}
                  value={
                    provinceOptions.find(
                      (item) => item.value === field.value,
                    ) ?? null
                  }
                  onChange={(option) => {
                    field.onChange(option?.value ?? "");
                    setValue("city", "", {
                      shouldValidate: true,
                    });
                  }}
                  onBlur={field.onBlur}
                  placeholder="استان را انتخاب کنید"
                  isClearable
                  isSearchable
                  isRtl
                  noOptionsMessage={() => "استانی پیدا نشد"}
                />
              )}
            />

            {errors.province && (
              <p className={errorClass}>{errors.province.message}</p>
            )}
          </div>

          {/* City */}
          <div className="flex flex-col gap-y-2">
            <label className={labelClass}>شهر</label>

            <Controller
              name="city"
              control={control}
              rules={{ required: "انتخاب شهر الزامی است" }}
              render={({ field }) => (
                <Select<SelectOption>
                  options={cityOptions}
                  value={
                    cityOptions.find((item) => item.value === field.value) ??
                    null
                  }
                  onChange={(option) => field.onChange(option?.value ?? "")}
                  onBlur={field.onBlur}
                  placeholder="ابتدا استان را انتخاب کنید"
                  isDisabled={!selectedProvince}
                  isClearable
                  isSearchable
                  isRtl
                  noOptionsMessage={() => "شهری پیدا نشد"}
                />
              )}
            />

            {errors.city && <p className={errorClass}>{errors.city.message}</p>}
          </div>
        </div>

        {/* Postal Code */}
        <div className="flex flex-col gap-y-2">
          <label className={labelClass}>کد پستی</label>

          <input
            dir="ltr"
            inputMode="numeric"
            maxLength={10}
            placeholder="مثال: 1234567890"
            {...register("postalCode", {
              required: "کد پستی الزامی است",
              pattern: {
                value: /^\d{10}$/,
                message: "کد پستی باید ۱۰ رقم باشد",
              },
            })}
            className={inputClass}
          />

          {errors.postalCode && (
            <p className={errorClass}>{errors.postalCode.message}</p>
          )}
        </div>

        {/* Phone Numbers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Mobile */}
          <div className="flex flex-col gap-y-2">
            <label className={labelClass}>شماره موبایل</label>

            <input
              dir="ltr"
              inputMode="numeric"
              maxLength={11}
              placeholder="09123456789"
              {...register("phoneNumber", {
                required: "شماره موبایل الزامی است",
                pattern: {
                  value: /^09\d{9}$/,
                  message: "شماره موبایل معتبر نیست",
                },
              })}
              className={inputClass}
            />

            {errors.phoneNumber && (
              <p className={errorClass}>{errors.phoneNumber.message}</p>
            )}
          </div>

          {/* Static Number */}
          <div className="flex flex-col gap-y-2">
            <label className={labelClass}>شماره تلفن ثابت</label>

            <input
              dir="ltr"
              inputMode="numeric"
              maxLength={11}
              placeholder="02112345678"
              {...register("staticNumber", {
                required: "شماره تلفن ثابت الزامی است",
                pattern: {
                  value: /^0\d{10}$/,
                  message: "شماره تلفن ثابت معتبر نیست",
                },
              })}
              className={inputClass}
            />

            {errors.staticNumber && (
              <p className={errorClass}>{errors.staticNumber.message}</p>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-y-2">
          <label className={labelClass}>نشاني</label>

          <textarea
            rows={2}
            placeholder="نشاني"
            {...register("description", {
              required: "نشاني الزامي است",
              maxLength: {
                value: 500,
                message: "توضیحات نباید بیش از ۵۰۰ کاراکتر باشد",
              },
            })}
            className={inputClass}
          />

          {errors.description && (
            <p className={errorClass}>{errors.description.message}</p>
          )}
        </div>

        {/* Submit */}
        <div className="flex justify-start pt-3 border-t border-gray-200">
          <button
            disabled={isPending}
            type="submit"
            className="bg-green disabled:bg-gray-400 text-white rounded-md px-8 py-2.5 text-sm hover:bg-green-500 cursor-pointer"
          >
            به روز رسانی آدرس
          </button>
        </div>
      </form>
    </div>
  );
}
