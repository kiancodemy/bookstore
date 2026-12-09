import { userMenuItems } from "@/constant/data/UserDashboard";
import jwtDecoder from "@/constant/JwtDecoderFunction";
import useAuthStore from "@/store/useAuthStore";
import { ImExit } from "react-icons/im";
import { NavLink } from "react-router-dom";
import { RiEdit2Fill } from "react-icons/ri";
export default function Menue() {
  const jwt = useAuthStore((s) => s.jwtToken);
  const jwtdecoded = jwt && jwtDecoder(jwt);
  const name = jwtdecoded
    ? jwtdecoded?.name + " " + jwtdecoded?.lastName
    : "نام کاربری";
  return (
    <div className="flex shadow-lg bg-white flex-col gap-y-7 p-4 border border-gray-300 rounded-xl">
      <div className="flex md:text-sm text-xs justify-between">
        <h1 className="text-blue-900">{name}</h1>
        <NavLink to={"editProfile"}>
          <RiEdit2Fill className="w-5 text-gray-600 cursor-pointer h-5"></RiEdit2Fill>
        </NavLink>
      </div>
      {userMenuItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            to={item.path}
            key={item.title}
            className={({ isActive }) =>
              `flex cursor-pointer md:text-sm ${isActive ? "text-blue-800 -translate-x-4" : "text-gray-400 translate-x-0"} transition-transform duration-300 items-center gap-x-2 px-2`
            }
          >
            <Icon className="w-5 h-5 bg-white"></Icon>
            <h1>{item.title}</h1>
          </NavLink>
        );
      })}
      {/** exit button */}
      <p
        className={`flex cursor-pointer md:text-sm text-gray-400  transition-transform duration-300 items-center gap-x-2 px-2`}
      >
        <ImExit className="w-5 h-5 bg-white"></ImExit>
        <h1>خروج</h1>
      </p>
    </div>
  );
}
