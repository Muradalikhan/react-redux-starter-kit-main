import {
  DashboardIcon,
  HelpCenterIcon,
  SettingsIcon
} from "@/assets/images/sidebar/svg-icons";

const UserItems = {
  home: [
    {
      href: `/`,
      icon: <DashboardIcon color="#5263FF" />,
      icon2: <DashboardIcon color="#8C8E9C" />,
      title: "Dashboard"
    }
  ],
  others: []
};

const ConstantItems = [
  {
    href: `/settings`,
    icon: <SettingsIcon color="#5263FF" />,
    icon2: <SettingsIcon color="#8C8E9C" />,
    title: "Settings"
  },
  {
    href: `/help-center`,
    icon: <HelpCenterIcon color="#5263FF" />,
    icon2: <HelpCenterIcon color="#8C8E9C" />,
    title: "Help Center"
  }
];

export const SidebarItems = {
  UserItems: UserItems,
  Constant: [...ConstantItems]
};
