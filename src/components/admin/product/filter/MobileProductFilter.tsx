import LanguageFilter from "./filterItems/LanguageFilter";
import PriceFilter from "./filterItems/PriceFilter";
import PublicationYear from "./filterItems/publicationYear";
import Activity from "./filterItems/Activity";
import Availability from "./filterItems/Avalibility";
import PageNumber from "./filterItems/PageNumber";
import Search from "./filterItems/Search";
import Reset from "./filterItems/Reset";
import useModalHanlder from "@/store/useModals";
import { IoIosCloseCircleOutline } from "react-icons/io";
export default function MobileProductFilter() {
  const closer = useModalHanlder((s) => s.setProductFilterModal);
  const isopen = useModalHanlder((s) => s.ProductFilterModal);
  if (!isopen) return null;
    return (
    <div className="fixed inset-0 z-50 flex bg-gray-400/25">
      <div className="flex flex-col gap-y-6 p-3 bg-background rounded-md">
        <div
          onClick={() => closer(false)}
          className="flex items-center cursor-pointer gap-x-1.5"
        >
          <p>بستن</p>
          <IoIosCloseCircleOutline />
        </div>

        <Search />
        <Reset />
        <LanguageFilter />
        <PriceFilter />
        <PublicationYear />
        <Activity />
        <Availability />
        <PageNumber />
      </div>
    </div>
  );
}
