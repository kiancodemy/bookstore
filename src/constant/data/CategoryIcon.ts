import type { IconType } from "react-icons";
import { FcBiotech } from "react-icons/fc";
import { FcServices } from "react-icons/fc";
import { FcAutomatic } from "react-icons/fc";
import { FcBrokenLink } from "react-icons/fc";
import { FcElectronics } from "react-icons/fc";
export type CategoryType = {
  icon: IconType;
};

export const categoryIcons: Record<number, CategoryType> = {
  0: { icon: FcServices },

  1: { icon: FcBiotech },
  2: { icon: FcAutomatic },
  3: { icon: FcBrokenLink },
  4: { icon: FcElectronics },
};
