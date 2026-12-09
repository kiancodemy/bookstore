import { useAllUserCategory } from "@/hooks/category/user/AllCategories";
import { Link } from "react-router-dom";
import { categoryIcons } from "@/constant/data/CategoryIcon";
export default function AllCategory() {
  const { data, isLoading, is } = useAllUserCategory();
  return (
    <div className="flex flex-col gap-y-8 ">
      <div className="flex items-center gap-x-2">
        <h1 className="h-1 grow bg-gray-100"></h1>
        <h1 className="text-blue-900 md:text-xl">رشته های منتخب</h1>
        <h1 className="h-1 grow bg-gray-100"></h1>
      </div>
      <div className="flex flex-col items-center">
        <div className="grid grid-cols-2 max-w-4xl max-auto container gap-6 justify-center  md:grid-cols-4 p-2 rounded-md">
          {data?.data.map((item, key) => {
            const Icon = categoryIcons[key]?.icon;
            return (
              <Link
                to={`/products/all/?categoryName=${item.name}`}
                className="border-gray-300 gap-y-5  cursor-pointer hover:shadow-lg  justify-center items-center h-40 md:h-50 flex flex-col border-2 bg-white font-farsi-bold rounded-xl "
              >
                {Icon && <Icon className="md:w-11 h-8 w-8 md:h-11"></Icon>}
                <h1 className="text-blue-900">{item.name}</h1>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
