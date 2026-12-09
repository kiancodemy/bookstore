import { FaRegWindowRestore } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useGetBookByYear } from "@/hooks/product/user/GetBooksByYear";
export default function BooksByYear() {
  const { data } = useGetBookByYear();
  return (
    <div className="felx py-15 flex-col gap-y-2 container">
      {/**header */}
      <div className="flex items-center text-blue-900 gap-x-2">
        <FaRegWindowRestore className="w-5 h-5" />
        <h1 className=" md:text-lg">تعداد کتاب ها</h1>

        <p className="flex text-blue-900 opacity-70 gap-x-1">
          (<span>{data?.data[0]?.totalBooks || 0}</span>
          <span>جلد</span>)
        </p>
      </div>
      {/** get books by publication year */}
      <div className=" max-w-4xl  mx-auto py-8 grid grid-cols-2 md:grid-cols-4 gap-3">
        {data?.data?.map((items) => {
          return (
            <div
              className="flex px-2 justify-center text-lg  bg-white hover:shadow-lg shadow-md pt-8 pb-2  border-2 border-gray-300 rounded-md flex-col items-center gap-y-2"
              key={items.publicationYear}
            >
              <div className=" p-1 flex text-blue-900 gap-x-1  justify-center font-farsi-bold">
                <p>سال</p>
                {items.publicationYear}
              </div>

              <div className="flex text-gray-400 gap-x-2 items-center">
                <p className="text-center md:text-sm">{items.bookCount}</p>
                <p>کتاب</p>
              </div>
              <Link
                to={`products/all?publicationYear=${items.publicationYear}`}
                className="bg-gray-200 text-gray-400 hover:bg-blue-500 hover:text-white justify-between cursor-pointer self-stretch p-2 flex items-center gap-x-2 text-xs md:text-sm rounded-lg"
              >
                <p>مشاهده</p>
                <FaArrowLeftLong></FaArrowLeftLong>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
