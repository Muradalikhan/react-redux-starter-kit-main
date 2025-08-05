import { Navigate, useRoutes } from "react-router-dom";
import {
  // Errors
  NotFound,

  // Auth
  Login,
  ForgotPassword,
  SetNewPassword,
  ResetPasswordSuccess
} from "@/pages";
import { AuthLayout, LoggedinLayout } from "@/layouts";
import PublicRoute from "./public-route";
import PrivateRoute from "@/routes/private-route";
import { RolesRoutes } from "@/roles/routes";
import { roles } from "@/roles";

export default function Routes() {
  const role = localStorage.getItem("role");

  const getPrivateRoleRoutes = () => {
    if (role === roles.user) {
      return [...RolesRoutes.UserRoutes];
    }
    return [];
  };

  const Routes = [
    {
      path: "/",
      element: <PrivateRoute navLink="/" component={LoggedinLayout} />,
      children: getPrivateRoleRoutes()
    },
    {
      path: "/login",
      element: <PublicRoute component={AuthLayout} />,
      children: [
        {
          path: "",
          element: <Login />
        }
      ]
    },
    {
      path: "/forgot-password",
      element: <PublicRoute component={AuthLayout} />,
      children: [
        {
          path: "",
          element: <ForgotPassword />
        }
      ]
    },
    {
      path: "/set-new-password",
      element: <PublicRoute component={AuthLayout} />,
      children: [
        {
          path: "",
          element: <SetNewPassword />
        }
      ]
    },
    {
      path: "/reset-password-success",
      element: <PublicRoute component={AuthLayout} />,
      children: [
        {
          path: "",
          element: <ResetPasswordSuccess />
        }
      ]
    },
    { path: "404", element: <NotFound /> },
    {
      path: "*",
      element: <Navigate to="/404" />
    }
  ];

  return useRoutes([...Routes]);
}
