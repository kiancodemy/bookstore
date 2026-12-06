import { IoLocationSharp } from "react-icons/io5";
import AddAddressForm from "./form/AddAddressForm";

import AdressItems from "../adress/AdressItems";
import useModalHanlder from "@/store/useModals";
export default function Adresses() {
  const isOpen = useModalHanlder((s) => s.addAddressModal);

  const setOpener = useModalHanlder((s) => s.setAddAddressModal);

  return (
    <div className="flex flex-col gap-y-6 md:px-20 ">
      <div className="flex items-center justify-between">
        <h1 className="text-blue-800 py-4 md:text-lg"> آدرس هاي من</h1>
        <button onClick={()=>setOpener(true)} className="flex cursor-pointer items-center gap-x-3 justify-between py-2 px-6 text-blue-800 border rounded-md border-blue-900">
          <IoLocationSharp className="w-6  h-6"></IoLocationSharp>
          <p>افزودن ادرس جديد</p>
        </button>
      </div>
      {isOpen && <AddAddressForm></AddAddressForm>}
      <AdressItems></AdressItems>
    </div>
  );
}
