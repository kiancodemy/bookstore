import { useState, useEffect } from "react";
import AdminHeader from "./AdminHeader";
import { Outlet } from "react-router-dom";
import useAuthStore from "@/store/useAuthStore";
import Dashboard from "./dashboard/Dashboard";
import jwtDecoder from "@/constant/JwtDecoderFunction";
import MobileDashboar from "./dashboard/MobileDashboar";
export default function AdminSkeleton() {
  const [open, setopen] = useState(false);
  const [isadmin, setIsAdmin] = useState(false);
  const jwt = useAuthStore((s) => s.jwtToken);

  /// check if it is admin or not ////
  useEffect(() => {
    if (!jwt) {
      setIsAdmin(false);
      return;
    }

    try {
      const jwtCode = jwtDecoder(jwt);

      const hasAdminRole = jwtCode.roles?.some(
        (item) => item.authority === "ROLE_ADMIN",
      );

      setIsAdmin(!!hasAdminRole);
    } catch {
      setIsAdmin(false);
    }
  }, [jwt]);
  return (
    <div className="max-w-full min-h-screen p-1 md:p-4 bg-gray-100 container">
      <div className="flex items-start">
        <Dashboard open={open}></Dashboard>
        {open && <MobileDashboar setopen={setopen}></MobileDashboar>}

        <div className="flex grow gap-y-8 flex-col p-2">
          <AdminHeader select={setopen}></AdminHeader>
          <Outlet></Outlet>
        </div>
      </div>
    </div>
  );
}
