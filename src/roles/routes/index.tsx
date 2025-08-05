import {
  // USER PANEL ONLY
  USERPANEL,

  // CONSTANT
  Settings,
  HelpCenter
} from "@/pages";
import { Root } from "@/layouts";

const UserRoutes = [
  {
    path: "",
    element: <Root />,
    children: [{ path: "", element: <USERPANEL.Dashboard /> }]
  },
  {
    path: "help-center",
    element: <Root />,
    children: [{ path: "", element: <HelpCenter /> }]
  },
  {
    path: "settings",
    element: <Root />,
    children: [{ path: "", element: <Settings /> }]
  }
];

export const RolesRoutes = {
  UserRoutes: [...UserRoutes]
};
