import type { product } from "@/type/Product";
import a from "@/assets/image/Persian No Image Placeholder.png";
import { Link } from "react-router-dom";
export default function Item({ item }: { item: product }) {
  return (
    <div className="border divide-y  divide-gray-300 divide-opacity-25  border-gray-200 shadow-lg p-3 md:text-base text-sm bg-white text-center rounded-xl flex flex-col  gap-y-1">
      <div className="bg-blue-100 z-10 relative h-50 rounded-md">1
        {item.coverImageUrl ? (
          <img
            className="left-1/2 z-1000 w-7/10 h-53 -top-8 object-cover -translate-x-1/2 absolute"
            src={`${item.coverImageUrl}`}
            alt={`${item.coverImageUrl}`}
          />
        ) : (
          <img
            className="w-full h-fit  object-cover"
            src={`${a}`}
            alt={`${a}`}
          ></img>
        )}
      </div>
      <p className="py-2">{item.title}</p>
     
      <div className="flex py-3 gap-x-0.5 text-sm justify-center">
        <p>قیمت :</p>
        <p>{new Intl.NumberFormat("fa-IR").format(item.price)}</p>
        <p>تومان</p>
      </div>

      <Link
        className="bg-green-500 cursor-pointer  p-2 rounded-md text-white"
        to={`${item.title}`}
      >
        مشاهده
      </Link>
    </div>
  );
}
