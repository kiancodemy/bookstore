import "./App.css";
import DashBoard from "./components/dashboard/Dashboard";
import Product from "./components/admin/product/Product";
import SingleProduct from "./components/product/SingleProduct";
import Adresses from "./components/dashboard/Adresses";
import EditProfile from "./components/dashboard/EditProfile";
import DashBoardSkeleton from "./components/dashboard/DashBoardSkeleton";
import { Routes, Route } from "react-router-dom";
import AllProducts from "./components/product/AllProducts";
import Authentication from "./components/Authentication/Authentication";
import { lazy, Suspense } from "react";
import AdminSkeleton from "./components/admin/AdminSkeleton";
import Loading from "./components/Loading/Loading";

import Category from "./components/admin/category/Category";
import Order from "./components/admin/order/Order";
const AuthenticationSkeleton = lazy(
  () => import("@/components/Authentication/AuthenticationSkeleton"),
);
const NewProduct = lazy(() => import("@/pages/admin/prodcut/NewProduct"));
const UpdateItem = lazy(
  () => import("@/components/admin/product/form/UpdateItem"),
);

const ResetPassword = lazy(
  () => import("@/components/Authentication/ResetPassword"),
);
import HomePage from "./components/HomePage/HomePage";
function App() {
  return (
    <div className="bg-gray-50">
      <Routes>
        <Route path="/" element={<Authentication />}>
          <Route path="products">
            <Route path="all" element={<AllProducts></AllProducts>}></Route>
            <Route path=":id" element={<SingleProduct></SingleProduct>}></Route>
          </Route>
          <Route path="my" element={<DashBoardSkeleton></DashBoardSkeleton>}>
            <Route path="dashboard" element={<DashBoard></DashBoard>}></Route>
            <Route
              path="editProfile"
              element={<EditProfile></EditProfile>}
            ></Route>
            <Route path="addresses" element={<Adresses></Adresses>}></Route>
          </Route>
          <Route index element={<HomePage></HomePage>}></Route>

          <Route
            path="login"
            element={
              <Suspense fallback={<Loading></Loading>}>
                <AuthenticationSkeleton></AuthenticationSkeleton>
              </Suspense>
            }
          ></Route>
          <Route
            path="resetpassword"
            element={
              <Suspense fallback={<Loading></Loading>}>
                <ResetPassword></ResetPassword>
              </Suspense>
            }
          ></Route>

          <Route
            path="resetpassword"
            element={
              <Suspense fallback={<Loading></Loading>}>
                <ResetPassword></ResetPassword>
              </Suspense>
            }
          ></Route>

          <Route path="admin" element={<AdminSkeleton></AdminSkeleton>}>
            <Route
              path="orders"
              element={
                <Suspense>
                  <Order></Order>
                </Suspense>
              }
            ></Route>
            <Route
              path="products"
              element={
                <Suspense fallback={<Loading></Loading>}>
                  <Product></Product>
                </Suspense>
              }
            ></Route>
            <Route
              path="updateItem/:id"
              element={
                <Suspense>
                  <UpdateItem></UpdateItem>
                </Suspense>
              }
            ></Route>
            <Route
              path="newProduct"
              element={
                <Suspense>
                  <NewProduct></NewProduct>
                </Suspense>
              }
            ></Route>
            <Route
              path="update/:id"
              element={
                <Suspense>
                  <UpdateItem></UpdateItem>
                </Suspense>
              }
            ></Route>
            <Route
              path="category"
              element={
                <Suspense fallback={<Loading></Loading>}>
                  <Category></Category>
                </Suspense>
              }
            ></Route>
          </Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
