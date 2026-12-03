import { FaLocationDot } from "react-icons/fa6";
import { footerInfo } from "@/constant/data/footer";
import { FaClock } from "react-icons/fa6";
import { FaHeadphones } from "react-icons/fa"; 
export default function Footer() {
  return (
    <div className="max-w-full relative bg-blue-500 container flex py-12 flex-col gap-y-5 rounded-md   mx-auto">
      {/**footer infop  */}
      <div className=" rounded-md grid  max-w-4xl container mx-auto grid-cols-2  p-3 md:grid-cols-6 gap-3">
        {footerInfo.map((item) => {
          const Icon = item.icon;
          return (
            <div
              className="flex px-2  bg-white  py-6  border border-gray-200 rounded-2xl flex-col items-center gap-y-4"
              key={item.title}
            >
              {Icon && (
                <div className="rounded-full p-3 flex items-center justify-center bg-blue-100 text-blue-900 font-farsi-bold">
                  <Icon className="w-6 h-6"></Icon>
                </div>
              )}
              <p className="text-center md:text-sm">{item.title}</p>
            </div>
          );
        })}
      </div>
      <div className="max-w-4xl container flex flex-col gap-y-4 mx-auto ">
        {/**addreess */}
        <div className="p-3 flex text-sm gap-x-2 bg-white  border border-gray-100 rounded-md">
          <div className="bg-gray-100 flex items-center p-2 rounded-md">
            <FaLocationDot className="w-5 0 h-5"></FaLocationDot>
          </div>
          <div className="flex gap-y-1  flex-col">
            <p>آدرس</p>
            <p>
              تهران، میدان انقلاب، خیابان کارگر جنوبی، کوچه رشتچی، پلاک ۷، طبقه
              اول، واحد ۲
            </p>
          </div>
        </div>
        {/**phone */}
        <div>
          <div className="p-3  flex text-sm gap-x-2 bg-white  border border-gray-100 rounded-md">
            <div className="bg-gray-100 flex items-center p-2 rounded-md">
              <FaHeadphones className="w-5 0 h-5"></FaHeadphones>
            </div>
            <div className="flex gap-y-1 flex-col">
              <p>پشتیبانی</p>
              <p>۰۹۱۷۶۱۷۵۷۶</p>
            </div>
          </div>
        </div>
        {/**description */}
        <div className="p-3 flex text-sm gap-x-2 bg-white  border border-gray-100 rounded-md">
          <div className="bg-gray-100 flex items-center p-2 rounded-md">
            <FaClock className="w-5 0 h-5"></FaClock>
          </div>
          <div className="flex gap-y-1  flex-col">
            <p>ساعات پاسخگویی</p>
            <p>
              ساعات کاری اسکای‌بوک در روزهای شنبه تا چهارشنبه از ساعت 11:00 تا
              19:00 و در روز پنجشنبه از ساعت 11:00 تا 13:00 می‌باشد. ثبت
              سفارش‌ها فقط به‌صورت آنلاین انجام می‌پذیرد. تمام کتاب‌ها به‌صورت
              سفارشی تولید می‌شوند و در بازه زمانی اعلام‌شده تحویل داده خواهند
              شد. در صورت تمایل به تحویل حضوری، لطفاً پیش از مراجعه حتماً با ما
              تماس بگیرید. پشتیبانی در روزهای تعطیل صرفاً از طریق تلگرام،
              واتساپ، تیکت سایت، و پیامک امکان‌پذیر است. در اولین فرصت پاسخگوی
              شما عزیزان خواهیم بود. از صبوری و همراهی‌تان سپاسگزاریم.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
