
import Items from "./items";

import ProdcutHeaderFilter from "../admin/product/filter/ProdcutHeaderFilter";
import ProductFilter from "../admin/product/filter/ProductFilter";
export default function Product() {
  return (
    <div className="flex items-start gap-x-2 ">
      <div className="md:flex  md:flex-col shrink-0 hidden basis-2/8 ">
        <ProductFilter></ProductFilter>
      </div>
      <div className="flex flex-col grow gap-y-4 overflow-hidden">
        <div className="bg-white rounded-md py-2 px-6">
          <ProdcutHeaderFilter></ProdcutHeaderFilter>
        </div>
        <Items></Items>
      </div>
    </div>
  );
}
