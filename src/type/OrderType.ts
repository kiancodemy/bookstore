export interface ShippingAddressResponse {
  province: string;
  city: string;
  postalCode: string;
  phoneNumber: string;
  staticNumber: string;
  description: string | null;
}

interface OrderItemResponse {
  bookTitle: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export interface OrderResponse {
  id: number;
  orderNumber: string;
  status: string;
  totalPrice: number;
  shippingAddress: ShippingAddressResponse;
  items: OrderItemResponse[];
  createdAt: string;
  updatedAt: string;
}

interface OrderPageResponse {
  content: OrderResponse[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface finalOrderResponse {
  data: OrderPageResponse;
  message: string;
}
