import { IoIosSearch } from "react-icons/io";
export default function Search() {
  return (
    <div className="flex border divide-gray-300 border-gray-200 items-center flex-row rounded-md gap-x-3 py-2 px-4 grow divide-x-2">
      <p className="font-farsi-bold px-2">موتور جستجو</p>
      <div className="flex items-center grow">
        <IoIosSearch className="w-5 h-5"></IoIosSearch>
        <input
          type="text"
          placeholder="جستجو براساس نام کتاب"
          className="text-left px-2 grow outline-none"
        />
      </div>
    </div>
  );
}
