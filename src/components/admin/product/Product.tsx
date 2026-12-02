import ProdcutHeader from "./header/ProdcutHeader";
import ProdcutItems from "./item/ProdcutItems";
import ProductFilter from "./filter/ProductFilter";
export default function Product() {

 
  return (
    <div className="flex items-start gap-x-2 ">
      

      <div className="md:flex  md:flex-col hide basis-2/8 ">
        <ProductFilter></ProductFilter>
      </div>
      <div className="flex flex-col grow gap-y-4 overflow-hidden">
        
        <ProdcutHeader></ProdcutHeader>
        <ProdcutItems></ProdcutItems>
       
       
        
      
      </div>
    </div>
  );
}
