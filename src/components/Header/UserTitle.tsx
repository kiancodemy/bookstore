import { AiOutlineUser } from "react-icons/ai";
import useAuthStore from "@/store/useAuthStore";
import { Link } from "react-router-dom";
import jwtDecoder from "@/constant/JwtDecoderFunction";
export default function UserTitle() {
  const jwt = useAuthStore((s) => s.jwtToken);

  const decode = jwt && jwtDecoder(jwt);
  const userinfo = decode && decode.name + " " + decode.lastName;
  return (
    <div className="flex md:text-sm text-xs bg-white border-2 border-gray-300 cursor-pointer hover:bg-gray-50 rounded-md px-6 flex-row-reverse items-center gap-x-2">
      {jwt ? (
        <p className="hidden md:block">{userinfo}</p>
      ) : (
        <Link to={"/login"} className="flex cursor-pointer flex-row-reverse font-farsi-bold items-center gap-x-2 rounded-md ">
          <p className="hidden md:block">ثبت نام/ ورود</p>
          <AiOutlineUser className="w-5 h-5"></AiOutlineUser>
        </Link>
      )}
    </div>
  );
}
