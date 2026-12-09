import { create } from "zustand";
interface AuthState {
  categoryModal: boolean;
  subcategoryModal: boolean;
  addAddressModal: boolean;
  updateAddressModal: boolean;
  ProductFilterModal: boolean;
  setProductFilterModal: (open: boolean) => void;
  setupdateAddressModal: (open: boolean) => void;
  setAddAddressModal: (open: boolean) => void;
  setcategoryModal: (open: boolean) => void;
  setSubcategoryModal: (open: boolean) => void;
}
const useModalHanlder = create<AuthState>((set) => ({
  categoryModal: false,
  ProductFilterModal: false,
  updateAddressModal: false,
  subcategoryModal: false,
  addAddressModal: false,
  setupdateAddressModal: (open) => {
    set({ updateAddressModal: open });
  },
  setAddAddressModal: (open) => {
    set({ addAddressModal: open });
  },
  setcategoryModal: (open) => {
    set({ categoryModal: open });
  },
  setSubcategoryModal: (open) => {
    set({ subcategoryModal: open });
  },
  setProductFilterModal: (open) => {
    set({ ProductFilterModal: open });
  },
}));

export default useModalHanlder;
