import { LuArrowDownUp } from "react-icons/lu";
import { HeaderFilterItems } from "@/type/Product";
import { useSearchParams } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import useModalHanlder from "@/store/useModals";
import MobileProductFilter from "./MobileProductFilter";

export default function ProdcutHeaderFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSort = searchParams.get("direction"); // "asc" | "desc" | null

  const handleClick = (query: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("direction", query);
      next.set("sortBy", "price");
      return next;
    });
  };
  /// open and close mobile filter
  const openMobileFilter = useModalHanlder((s) => s.setProductFilterModal);
  return (
    <div className="flex gap-x-1">
      <div className="flex gap-x-2 items-center">
        <RxHamburgerMenu
          onClick={() => openMobileFilter(true)}
          className="md:hidden w-5  h-5"
        ></RxHamburgerMenu>
        <MobileProductFilter></MobileProductFilter>
        <LuArrowDownUp className="w-5 hidden md:block text-gray-500 h-5"></LuArrowDownUp>

        <p className="md:text-sm text-xs"> مرتب سازی بر اساس :</p>
      </div>
      <div className="flex items-center gap-x-2">
        {HeaderFilterItems.map((item) => {
          return (
            <button
              onClick={() => handleClick(item.query)}
              className={`md:text-sm text-xs py-2 px-4 rounded-md cursor-pointer ${activeSort == item.query ? "bg-blue-500 text-white" : "bg-gray-100 text-black"}`}
              key={item.id}
            >
              {item.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
