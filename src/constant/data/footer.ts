import type { IconType } from "react-icons";
import {
  FiTag,
  FiTruck,
  FiAward,
  FiHeadphones,
  FiShield,
  FiBookOpen,
} from "react-icons/fi";

export type FooterInfoType = {
  title: string;
  icon: IconType;
};

export const footerInfo: FooterInfoType[] = [
  { title: "قیمت منصفانه", icon: FiTag },
  { title: "ارسال به سراسر کشور", icon: FiTruck },
  { title: "تضمین کیفیت", icon: FiAward },
  { title: "پشتیبانی در روزهای تعطیل", icon: FiHeadphones },
  { title: "خرید امن و آسان", icon: FiShield },
  { title: "آرشیو بزرگ کتاب‌های تخصصی", icon: FiBookOpen },
];