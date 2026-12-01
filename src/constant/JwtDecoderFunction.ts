import { jwtDecode } from "jwt-decode";
import type{ JwtPayload } from "@/type/jwts";
const jwtDecoder=(token:string)=>{
   return jwtDecode<JwtPayload>(token);
}
export default jwtDecoder;