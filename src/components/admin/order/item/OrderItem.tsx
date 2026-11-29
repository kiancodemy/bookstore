import type { OrderResponse } from "@/type/OrderType";
import { orderStatusFilter } from "@/constant/data/OrderStatus";
export default function OrderItem({ item }: { item: OrderResponse }) {
  return (
    <div className="collapse text-xs md:text-sm collapse-arrow bg-base-100 border border-base-300">
      <input type="checkbox" name={`${item.id}`} defaultChecked />
      <div
        dir="ltr"
        className="collapse-title font-semibold flex items-center justify-between gap-y-2"
      >
        <div className="flex flex-col gap-y-4">
          {/* order number */}
          <div className="flex gap-x-2 items-center">
            <p className="bg-green text-white py-1 px-3 rounded-md">
              شماره سفارش
            </p>
            <p>{item.orderNumber}</p>
          </div>
          {/* order date */}
          <div className="flex self-start text-gray-400 flex-row-reverse gap-x-2 items-cente">
            <p>: تاریخ سفارش</p>

            <div className="flex flex-row-reverse gap-x-1">
              <span>
                {new Date(item.createdAt).toLocaleDateString("fa-IR", {
                  weekday: "long",
                })}
              </span>
              <span>
                {new Date(item.createdAt).toLocaleDateString("fa-IR", {
                  day: "2-digit",
                })}
              </span>
              <span>
                {new Date(item.createdAt).toLocaleDateString("fa-IR", {
                  month: "long",
                })}
              </span>
              <span>
                {new Date(item.createdAt).toLocaleDateString("fa-IR", {
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
        <div
          dir="rtl"
          className="flex  md:text-sm text-xs gap-x-2 items-center"
        >
          <p>وضعیت:</p>
          <p
            style={{ backgroundColor: orderStatusFilter[item.status].color }}
            className="text-white py-1 px-3 rounded-md"
          >
            {orderStatusFilter[item.status].label}
          </p>
        </div>
      </div>
      <div className="collapse-content">
        <div className="flex font-farsi-bold  gap-x-2">
          <h1>مبلغ کل :</h1>
          <h1>{item.totalPrice}</h1>
          <h1>تومان</h1>
        </div>
        {/* items*/}
        {item.items.length > 0 && (
          <div className=" flex flex-col gap-y-2"></div>
        )}
        {/* update buttins*/}

        <div></div>
      </div>
    </div>
  );
}
