import AddNewProductBotton from "../button/AddNewProductBotton";
import ProdcutHeaderFilter from "../filter/ProdcutHeaderFilter";
import { RxHamburgerMenu } from "react-icons/rx";
import useModalHanlder from "@/store/useModals";
export default function ProdcutHeader() {
  const openMobileFilter= useModalHanlder((s) => s.setProductFilterModal);
  return (
    <div className="bg-white p-4 flex flex-col rounded-md">
      <div className="flex flex-col gap-y-6">
        <div className="flex gap-x-4 md:gap-x-2  md:divide-x items-center md:divide-gray-300 ">
          <h1 className="text-base md:block hidden md:text-xl p-2">محصولات</h1>
          <RxHamburgerMenu
            onClick={() => openMobileFilter(true)}
            className="md:hidden w-5  h-5"
          ></RxHamburgerMenu>
          <AddNewProductBotton></AddNewProductBotton>
        </div>

        <ProdcutHeaderFilter></ProdcutHeaderFilter>
      </div>
    </div>
  );
}
