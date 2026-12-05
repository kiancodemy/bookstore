import useAuthStore from "@/store/useAuthStore";
import jwtDecoder from "@/constant/JwtDecoderFunction";
export default function EditProfile() {
  const jwt = useAuthStore((s) => s.jwtToken);
  const jwtdecoded = jwt && jwtDecoder(jwt);

  //user name and lastname
  const name = jwtdecoded
    ? jwtdecoded?.name + " " + jwtdecoded?.lastName
    : "نام کاربری";
  // user email ///
  const email = jwtdecoded ? jwtdecoded?.email : "نام کاربری";
  return (
    <div className="border divide-y divide-gray-300 bg-white border-gray-300 rounded-md p-4 flex flex-col ">
      <div className="flex">
        <h1 className="text-blue-900 py-4 md:text-lg">اطلاعات حساب کاربری</h1>
      </div>
      <div className="flex md:flex-row py-4 flex-col gap-y-2">
        {/**name */}
        <div className="md:basis-1/2 md:text-sm flex flex-col gap-y-2 gap-x-2">
          <p className="text-gray-400"> نام و نام خانوادگی :</p>
          <p>{name}</p>
        </div>
        {/**email*/}
        <div className="md:basis-1/2 md:text-sm flex flex-col gap-y-2 gap-x-2">
          <p className="text-gray-400"> ایمیل:</p>
          <p>{email}</p>
        </div>
      </div>
    </div>
  );
}
