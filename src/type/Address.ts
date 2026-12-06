export type AddressType = {
  id: number;
  province: string;
  city: string;
  postalCode: string;
  phoneNumber: string;
  staticNumber: string;
  description: string;
  createdAt: string;
  updatedAt: string;
};
export type UpdateAddressRequest = {
;
  province: string;
  city: string;
  postalCode: string;
  phoneNumber: string;
  staticNumber: string;
  description: string | null;
 
};

export type AddressResponse = {
  message: string;
  data: AddressType[];
};

/// add new address request///

export type AddressRequest = {
  province: string;
  city: string;
  postalCode: string;
  phoneNumber: string;
  staticNumber: string;
  description: string|null;
};

/// new address response ///
export type CreateAddressResponse={
  message: string;
  data: AddressType;
}