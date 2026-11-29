import { AllOrderStatus } from "@/constant/data/OrderStatus"
export default function OrderFilter() {
  return (
    <div className="md:flex text-xs grid grid-cols-3 gap-y-2   md:text-sm rounded-md bg-white p-4 gap-x-2">
        {AllOrderStatus.map((item)=>{
            return <button className="md:py-1 p-1 md:px-3  hover:bg-blue-900 cursor-pointer bg-blue-500 text-white rounded-md">
                {item.label}
            </button>
        })}
    </div>
  )
}
