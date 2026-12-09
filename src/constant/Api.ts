export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:9091";

export const ENDPOINTS = {
  LOGIN: "/api/v1/auth/login",
  SIGNUP: "/api/v1/auth/signup",
  LOGOUT: "/api/v1/auth/logout",
  FORGETPASSWORD: "/api/v1/auth/forgetPassword",
  RESETPASSWORD: "/api/v1/auth/resetPassword",
  REFRESHTOKEN: "/api/v1/auth/refreshtoken/verify",
  GETALLCATEGORY: "/api/v1/admin/categories",
  UPDATECATEGORY: "/api/v1/admin/categories",
  CREATECATEGORY: "/api/v1/admin/categories",
  UPDATESUBCATEGORY: "/api/v1/admin/subcategory",
  CREATESUBCATEGORY: "/api/v1/admin/subcategory",
  CREATENEWBOOK: "/api/v1/admin/books",
  GETALLADMINBOOKS: "/api/v1/book",
  GETSingleBook: "/api/v1/book",
  UPDATESingleBook: "/api/v1/admin/books",
  UPLOADBOOKIMAGE: "/api/v1/admin/books/uploadImage",

  GETALLORDERSTATUS: "/api/v1/order/status",
  GETALLORDERS: "/api/v1/admin/order",
};

export const UserENDPOINTS = {
  GETALLCATEGORIES: "/api/v1/categories",
  GetBooksByYEAR: "/api/v1/book/year",
  GetLATESTBooks: "/api/v1/book/lastest",
  UPDATEUSERINFO: "/api/v1/user",
  CREATNEWADDRESS: "/api/v1/address",
  GETALLUSERADDRESS: "/api/v1/address",
  UPDATEADDRESS: "/api/v1/address/",
  DELETEADDRESS: "/api/v1/address/",
};

// helper to build full URLs
export const apiUrl = (endpoint: string) => `${API_URL}${endpoint}`;
