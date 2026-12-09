import type { IconType } from "react-icons";

export interface UserMenuItem {
  title: string;
  path: string;
  icon: IconType;
}
import {
  MdDashboard,
  MdEdit,
  MdLocationOn,
  MdShoppingBag,
  MdShoppingCart,
} from "react-icons/md";

export const userMenuItems: UserMenuItem[] = [
  {
    title: "داشبورد",
    path: "/my/dashboard",
    icon: MdDashboard,
  },
  {
    title: "ویرایش اطلاعات",
    path: "/my/editProfile",
    icon: MdEdit,
  },
  {
    title: "آدرس‌ها",
    path: "/my/addresses",
    icon: MdLocationOn,
  },

  {
    title: "سفارش‌ها",
    path: "/my/orders",
    icon: MdShoppingBag,
  },
  {
    title: "سبد خرید",
    path: "/my/cart",
    icon: MdShoppingCart,
  },
];
