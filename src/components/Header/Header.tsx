import CardButton from "./CardButton";
import Search from "./search";
export default function Header() {
  return (
    <div className="z-1000 sticky bg-gray-50 top-0  md:py-7">
      <div className="bg-white gap-y-5 py-4 md:gap-x-4 text-sm md:flex-row-reverse rounded-md md:border-2 md:border-gray-200 sticky px-3 flex-col md:flex items-center  max-w-4xl  md:container mx-auto">
        <CardButton></CardButton>
        <Search></Search>
      </div>
    
    </div>
  );
}
