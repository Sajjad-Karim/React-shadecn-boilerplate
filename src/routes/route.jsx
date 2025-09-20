import { createBrowserRouter, Outlet } from "react-router-dom";
import Home from "../pages/home";
import Layout from "../layout/Layout";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import NotFound from "../pages/not-found";
import AuthRedirect from "../components/AuthRedirect";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthRedirect>
        <Outlet />
      </AuthRedirect>
    ),
    children: [
      {
        path: "/",
        element: <Layout />,
        children: [
          {
            index: true,
            element: <Home />,
          },
          {
            path: "/login",
            element: <Login />,
          },
          {
            path: "/register",
            element: <Register />,
          },
          {
            path: "/forgot-password",
            element: <ForgotPassword />,
          },
        ],
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
