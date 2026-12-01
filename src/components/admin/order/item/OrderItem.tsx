import type { OrderResponse } from "@/type/OrderType";
import UpdateOrder from "./UpdateOrder";
import { orderStatusFilter } from "@/constant/data/OrderStatus";
export default function OrderItem({ item }: { item: OrderResponse }) {
  return (
    <div className="collapse text-xs md:text-sm collapse-arrow bg-base-100 border-2 border-gray-300">
      <input type="checkbox" name={`${item.id}`} />
      <div
        dir="ltr"
        className="collapse-title font-semibold flex flex-col  md:flex-row  md:items-start md:justify-between gap-y-2"
      >
        <div className="flex flex-col gap-y-4">
          {/* order number */}
          <div className="flex flex-col gap-y-2 md:flex-row gap-x-2 items-center">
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
        <div className="flex flex-row-reverse  md:text-sm text-xs gap-x-2 items-center">
          <p>: وضعیت</p>
          <p
            style={{ backgroundColor: orderStatusFilter[item.status].color }}
            className="text-white py-1 px-3 rounded-md"
          >
            {orderStatusFilter[item.status].label}
          </p>
        </div>
      </div>
      <div className="collapse-content flex flex-col gap-y-6">
        <div className="flex font-farsi-bold  gap-x-2">
          <h1>مبلغ کل :</h1>
          <h1>{new Intl.NumberFormat("fa-IR").format(item.totalPrice)}</h1>
          <h1>تومان</h1>
        </div>
        {/* items*/}
        <div className="flex border border-gray-300 shadow-lg rounded-md p-3 flex-col gap-y-3">
          <h1>ایتم های سفارش</h1>
          {item.items.length > 0 &&
            item.items.map((item) => {
              return (
                <div className="p-2 flex md:flex-row flex-col gap-y-2 gap-x-3">
                  <div className="flex py-1 px-3 rounded-md bg-blue-500 text-white gap-x-2">
                    <p> نام محصول:</p>
                    <p>{item.bookTitle}</p>
                  </div>
                  <div className="flex py-1 px-3 rounded-md bg-blue-500 text-white gap-x-2">
                    <p> تعداد :</p>
                    <p>{item.quantity}</p>
                  </div>
                  <div className="flex py-1 px-3 rounded-md bg-blue-500 text-white gap-x-2">
                    <p> قیمت :</p>
                    <p>
                      {new Intl.NumberFormat("fa-IR").format(item.unitPrice)}
                    </p>
                    <p>تومان</p>
                  </div>
                  <div className="flex py-1 px-3 rounded-md bg-blue-500 text-white gap-x-2">
                    <p> قیمت کل :</p>
                    <p>
                      {new Intl.NumberFormat("fa-IR").format(item.subtotal)}
                    </p>
                    <p>تومان</p>
                  </div>
                </div>
              );
            })}
        </div>
        {/* update buttins*/}
        <div className="flex bg-white p-5 rounded-md flex-col gap-y-3 border border-gray-300 shadow-lg">
          <h1>آدرس</h1>
          <div className="flex gapx-2">
            <p>شهر :</p>
            <p>{item.shippingAddress.city}</p>
          </div>
          <div className="flex gapx-2">
            <p>استان:</p>
            <p>{item.shippingAddress.province}</p>
          </div>
          <div className="flex gapx-2">
            <p>شماره تماس :</p>
            <p>{item.shippingAddress.phoneNumber}</p>
          </div>
        </div>

        {/* update buttins*/}
        {item.status === "PAID" && <UpdateOrder></UpdateOrder>}

        <div></div>
      </div>
    </div>
  );
}
