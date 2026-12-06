import { FcVoicePresentation } from "react-icons/fc";
export default function EmptyAdress() {
  return (
    <div className="flex py-12 justify-center">
      <div className="flex flex-col gap-y-4 items-center">
        <FcVoicePresentation className="w-8 h-8"></FcVoicePresentation>
        <p className="bg-yellow-400 py-2 px-8 rounded-md text-white"> آدرسي ثبت نشده</p>
      </div>
    </div>
  );
}
