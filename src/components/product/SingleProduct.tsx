
import { useParams } from "react-router-dom";
import a from "@/assets/image/Persian No Image Placeholder.png";
import { useGetBookById } from "@/hooks/product/admin/GetBookById";

export default function SingleProduct() {
  const { id } = useParams();
  const { data: item, isLoading } = useGetBookById(Number(id));

  const book = item?.data;

  if (isLoading) {
    return <div className="container mx-auto p-10">در حال بارگذاری...</div>;
  }

  if (!book) {
    return <div className="container mx-auto p-10">کتاب پیدا نشد.</div>;
  }

  return (
    <div className=" bg-white  rounded-md container mx-auto px-4 py-10 md:px-10">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-10">

        {/* Book information */}
        <div className="flex flex-col gap-y-7">

          <div>
            <span className="text-sm text-gray-400">
              کتاب / {book.publisher || "ناشر نامشخص"}
            </span>

            <h1 className="text-2xl md:text-3xl font-bold mt-4">
              {book.title}
            </h1>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <Info label="نویسنده / مترجم" value={book.translator || "نامشخص"} />
            <Info label="ناشر" value={book.publisher || "نامشخص"} />
            <Info label="زبان" value={book.language} />
            <Info label="سال انتشار" value={book.publicationYear} />
            <Info label="تعداد صفحات" value={book.pages} />
            <Info label="موجودی" value={book.stock} />
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h2 className="font-bold text-lg mb-3">معرفی کتاب</h2>
            <p className="text-gray-500 leading-8 text-sm">
              {book.description || "توضیحاتی برای این کتاب ثبت نشده است."}
            </p>
          </div>

        </div>

        {/* Book cover and purchase card */}
        <div className="flex flex-col gap-y-5">
          <div className="bg-gray-50 rounded-xl p-5 flex justify-center">
            <img
              className="w-full rounded-md max-w-220px h-300px object-contain"
              src={book.coverImageUrl || a}
              alt={book.title}
            />
          </div>

          <div className="border border-gray-200 rounded-xl p-5 flex flex-col gap-y-5">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">وضعیت موجودی</span>
              <span className={book.stock > 0 ? "text-green-600" : "text-red-500"}>
                {book.stock > 0 ? "موجود در انبار" : "ناموجود"}
              </span>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-2">قیمت</p>
              <p className="text-2xl font-bold">
                {book.price.toLocaleString("fa-IR")}
                <span className="text-sm font-normal mr-2">تومان</span>
              </p>
            </div>

            <button
              disabled={book.stock <= 0}
              className="bg-blue-600 cursor-pointer hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-lg py-3 transition-colors"
            >
              افزودن به سبد خرید
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <p className="text-xs text-gray-400 mb-2">{label}</p>
      <p className="text-sm font-semibold text-gray-700">{value}</p>
    </div>
  );
}
