import { Outlet } from "react-router-dom";
import Menue from "./Menue";
import useAuthStore from "@/store/useAuthStore";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
export default function DashBoardSkeleton() {
  const navigate=useNavigate();
  const jwt=useAuthStore(s=>s.jwtToken)
  
  useEffect(() => {
    if (!jwt) {
      navigate("/");
    }
  }, [jwt,navigate]);
  return (
    <div className="flex md:items-start gap-x-2 gap-y-2 md:flex-row  flex-col container mx-auto pt-10 pb-20 px-4">
      <div className="basis-1/5 shrink-0">
        <Menue></Menue>
      </div>
      <div className="grow">
        <Outlet></Outlet>
      </div>
    </div>
  );
}
