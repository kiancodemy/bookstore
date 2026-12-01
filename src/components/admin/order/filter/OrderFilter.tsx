import { AllOrderStatus } from "@/constant/data/OrderStatus";
import { useSearchParams } from "react-router-dom";
export default function OrderFilter() {
  const [search, setSearch] = useSearchParams();

  const query = search.get("status");

  const handleClick = (value: string) => {
    setSearch((prev) => {
      const next = new URLSearchParams(prev);

      next.set("status", value);

      next.delete("search");
      next.set("page", "0");
      return next;
    });
  };
  return (
    <div className="md:flex  text-xs grid grid-cols-3 gap-y-2   md:text-sm rounded-md bg-white p-4 gap-x-2">
      {AllOrderStatus.map((item) => {
        return (
          <button
            onClick={() => handleClick(item.value)}
            className={`${item.value == query ? "bg-black" : "bg-blue-500"} not-last:not-only:not-odd:md:py-1 p-1 md:px-3  cursor-pointer text-white rounded-md`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
