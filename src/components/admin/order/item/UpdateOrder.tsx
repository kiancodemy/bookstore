import { useState } from "react";
export default function UpdateOrder() {
  const [orderRefrence, setOrderRefrence] = useState<string>();
  return (
    <div className="flex container mx-auto flex-col gap-y-3">
      <input
        value={orderRefrence}
        onChange={(e) => setOrderRefrence(e.target.value)}
        className="border placeholder:text-gray-400  rounded-md p-2 border-gray-300 focus:outline-blue-500"
        placeholder="شماره  سفارش  پست "
        type="text"
      ></input>

      <button
        disabled={!orderRefrence}
        className="bg-green-500 disabled:bg-gray-400 disabled:text-white hover:bg-green py-2 cursor-pointer  text-white rounded-md"
      >
        تایید سفارش
      </button>
    </div>
  );
}
