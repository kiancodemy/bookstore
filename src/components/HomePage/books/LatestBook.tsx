import { useGetAllLatestBooks } from "@/hooks/product/user/GetLatestBooks";
import { useState, useEffect } from "react";
import Item from "@/components/product/Item";
export default function LatestBook() {
  const { data } = useGetAllLatestBooks();
  const [category, setCategotry] = useState("DIY");
  const currentBooks = data?.data?.find(
    (item) => item.categoryName == category,
  )?.latestBooks;
  useEffect(() => {
    if (data?.data.length) {
      setCategotry(data.data[0].categoryName);
    }
  }, [data]);
  return (
    <div className="py-8 px-2 md:px-4">
      <div className="max-w-4xl container mx-auto">
        {/** category selection  */}
        <div className="flex md:flex-row  flex-col gap-y-2  items-center text-blue-900 md:justify-start gap-x-1 md:gap-x-3 px-10 py-2 ">
          <h1 className=" md:hidden"> جدیدترین های</h1>
          <div className="flex items-center gap-x-1.5 md:gap-x-3 py-1 px-3 rounded-3xl bg-blue-100 md:justify-self-start">
            <h1 className="md:block hidden"> جدیدترین های</h1>
            {data &&
              data?.data?.map((item) => (
                <p
                  onClick={() => setCategotry(item.categoryName)}
                  className={`text-sm  cursor-pointer ${category == item.categoryName && "bg-blue-900 text-white"} pb-1 pt-2 px-6 rounded-4xl`}
                >
                  {item.categoryName}
                </p>
              ))}
          </div>
        </div>

        {/** four latest books for specific categpry  */}
        <div className="grid py-12 md:grid-cols-4 grid-cols-2 gap-2">
          {data?.data.length &&
            currentBooks?.map((items) => (
              <Item key={items.id} item={items}></Item>
            ))}
        </div>
      </div>
    </div>
  );
}
