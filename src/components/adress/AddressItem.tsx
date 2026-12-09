import type { AddressType } from "@/type/Address";
import { MdModeEditOutline } from "react-icons/md";
import useModalHanlder from "@/store/useModals";
import UpdateAddressForm from "../dashboard/form/UpdateAddressForm";
export default function AddressItem({ address }: { address: AddressType }) {
  const isOpen = useModalHanlder((s) => s.updateAddressModal);
  const setUpdaterModal = useModalHanlder((s) => s.setupdateAddressModal);
  return (
    <div className="bg-white flex flex-col gap-y-8 border border-gray-300  rounded-lg p-4">
      {/** edit button */}
      <div className="flex py-3 border-b border-gray-200  flex-row-reverse items-center  justify-between">
        <MdModeEditOutline
          onClick={() => setUpdaterModal(true)}
          className="w-5 h-5 cursor-pointer"
        ></MdModeEditOutline>
        <h1>ادرس</h1>
      </div>
      {/** provicne city and psotal code  */}
      <div className="grid md:grid-cols-3 grid-cols-1 gap-2">
        <div className="flex text-sm flex-col gap-y-3">
          <p>استان</p>
          <p className="py-2 px-6 roundmd bg-gray-200 rounded-md border border-gray-300">
            {address.province}
          </p>
        </div>
        <div className="flex text-sm flex-col gap-y-3">
          <p>شهر</p>
          <p className="py-2 px-6 roundmd bg-gray-200 rounded-md border border-gray-300">
            {address.city}
          </p>
        </div>
        <div className="flex text-sm flex-col gap-y-3">
          <p>کد پستی</p>
          <p className="py-2 px-6 roundmd bg-gray-200 rounded-md border border-gray-300">
            {address.postalCode}
          </p>
        </div>
      </div>
      {/** phone  */}
      <div className="grid grid-cols-2  gap-2">
        <div className="flex text-sm flex-col gap-y-3">
          <p>شماره موبایل</p>
          <p className="py-2 px-6 roundmd bg-gray-200 rounded-md border border-gray-300">
            {address.phoneNumber}
          </p>
        </div>
        <div className="flex text-sm flex-col gap-y-3">
          <p>شماره ثابت</p>
          <p className="py-2 px-6 roundmd bg-gray-200 rounded-md border border-gray-300">
            {address.staticNumber}
          </p>
        </div>
      </div>
      {/** address  */}
      <div className="flex text-sm flex-col gap-y-3">
        <p>نشانی</p>
        <p className="py-2 px-6 roundmd bg-gray-200 rounded-md border border-gray-300">
          {address.description || "ff"}
        </p>
      </div>
      {isOpen && <UpdateAddressForm address={address}></UpdateAddressForm>}
    </div>
  );
}
