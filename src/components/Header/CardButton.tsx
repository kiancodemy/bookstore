import { CiShoppingBasket } from "react-icons/ci";
import UserTitle from "./Title/UserTitle";
export default function CardButton() {
  return (
    <div className="flex flex-row-reverse gap-x-3">
      <div className="flex py-2 px-4 rounded-md bg-gray-100 gap-x-2">
        <CiShoppingBasket className="w-7 h-7"></CiShoppingBasket>
        <p>۰</p>
      </div>
      <UserTitle></UserTitle>
    </div>
  );
}
