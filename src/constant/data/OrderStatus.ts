import type { IconType } from "react-icons";
import {
  GoPackage,
  GoCreditCard,
  GoCheckCircle,
  GoClock,
  GoArchive,
  GoXCircle,
} from "react-icons/go";

export type OrderStatusFilter = {
  id: number;
  label: string;
  value: string | null;
  icon: IconType;
  color: string;
};
/// it is used for translating the data recieve from database and add icons and persian label///
export const orderStatusFilter: Record<string, OrderStatusFilter> = {
  ALL: {
    id: 0,
    label: "همه",
    value: null,
    icon: GoPackage,
    color: "",
  },
  PENDING_PAYMENT: {
    id: 1,
    label: "در انتظار پرداخت",
    value: "PENDING_PAYMENT",
    icon: GoCreditCard,
    color: "#FFF83F",
  },
  PAID: {
    id: 2,
    label: "پرداخت شده",
    value: "PAID",
    icon: GoCheckCircle,
    color: "#FF9100",
  },
  PROCESSING: {
    id: 3,
    label: "در حال پردازش",
    value: "PROCESSING",
    color: "#3A86FF",
    icon: GoClock,
  },
  SHIPPED: {
    id: 4,
    label: "ارسال شده",
    value: "SHIPPED",
    icon: GoArchive,
    color: "#499A13",
  },
  CANCELLED: {
    id: 5,
    label: "لغو شده",
    value: "CANCELLED",
    icon: GoXCircle,
    color: "#DF301C",
  },
};

/// all order status for filtering based on status /////
type AllOrderStatus = {
  id: number;
  label: string;
  value: string | null;
};
export const AllOrderStatus: AllOrderStatus[] = [
  {
    id: 0,
    label: "همه",
    value: null,
  },
  {
    id: 1,
    label: "در انتظار پرداخت",
    value: "PENDING_PAYMENT",
  },
  {
    id: 2,
    label: "پرداخت شده",
    value: "PAID",
  },
  {
    id: 3,
    label: "در حال پردازش",
    value: "PROCESSING",
  },
  {
    id: 4,
    label: "ارسال شده",
    value: "SHIPPED",
  },
  {
    id: 5,
    label: "لغو شده",
    value: "CANCELLED",
  },
];
