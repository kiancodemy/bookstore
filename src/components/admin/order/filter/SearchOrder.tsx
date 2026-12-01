import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
export default function SearchOrder() {
  const [, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState<string>();
  useEffect(() => {
    const timer = setTimeout(() => {
      if (search) {
        setSearchParams((prev) => {
          const next = new URLSearchParams(prev);
          next.set("search", String(search));
          next.delete("status");
          next.set("page", "0");
          return next;
        });
      } else {
        setSearchParams((prev) => {
          const next = new URLSearchParams(prev);
          next.delete("search");
          

          return next;
        });
      }
    }, 700);
    return () => {
      clearTimeout(timer);
    };
  }, [search, setSearchParams]);
  return (
    <div className="flex flex-col py-4  ">
      <input
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        placeholder="جستجو... مثال: #1667234"
        className="border py-4 rounded-md placeholder:text-gray-400 placeholder:text-right border-gray-400 bg-white border-none focus:outline-2 focus:outline-blue-500 focus p-2"
        type="text"
      />
    </div>
  );
}
