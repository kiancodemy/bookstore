import { useSearchParams } from "react-router-dom";

export default function Reset() {
  const [, setSearchParams] = useSearchParams();

  const handleReset = () => {
    setSearchParams({});
  };

  return (
    <button className="bg-red-500 cursor-pointer  text-white  p-2 rounded-md" onClick={handleReset}>
     حذف فیلترها
    </button>
  );
}