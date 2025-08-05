import {
  Button,
  Stack,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import { GoSignOut } from "react-icons/go";
import { useDispatch } from "react-redux";
import { logout } from "@/redux/slices/auth";
import { LogoutConfirmModal } from "@/components";
import { useState } from "react";

export const LogoutItem = ({
  navbar,
  isSidebarExtended
}: {
  navbar?: boolean;
  isSidebarExtended?: boolean;
}): ReactNode => {
  const [isLogoutConfirmModalOpen, setIsLogoutConfirmModalOpen] =
    useState<boolean>(false);
  const dispatch = useDispatch();
  const theme = useTheme();
  const { breakpoints } = theme;
  const IsMdUp = useMediaQuery(breakpoints.up("md"));

  const extendedSidebar = () => {
    if (IsMdUp) {
      return isSidebarExtended ? true : false;
    }
    return false;
  };

  const handleLogout = async (): Promise<void> => {
    setIsLogoutConfirmModalOpen(true);
  };

  if (navbar) {
    return (
      <>
        <Button
          color="primary"
          fullWidth
          size="small"
          variant="contained"
          startIcon={<GoSignOut size={16} />}
          onClick={() => {
            handleLogout();
          }}
        >
          Logout
        </Button>
        <LogoutConfirmModal
          open={isLogoutConfirmModalOpen}
          onClose={() => setIsLogoutConfirmModalOpen(false)}
          onConfirm={() => dispatch(logout())}
          maxWidth="xs"
        />
      </>
    );
  }

  return (
    <>
      <Stack
        direction={extendedSidebar() ? "row" : "column"}
        alignItems={"center"}
        justifyContent={extendedSidebar() ? "flex-start" : "center"}
        sx={{
          borderRadius: "6px",
          width: extendedSidebar() ? "80%" : "64px",
          height: extendedSidebar() ? "48px" : "64px",
          mx: "auto",
          cursor: "pointer",
          pl: extendedSidebar() ? 1.5 : 0.5,
          my: extendedSidebar() ? 0.8 : 0
        }}
        spacing={extendedSidebar() ? 1.5 : 0.5}
        onClick={() => {
          handleLogout();
        }}
      >
        <GoSignOut color="#8C8E9C" size={16} />

        <Typography
          fontFamily={"Manrope"}
          color={"neutral.500"}
          sx={{
            fontWeight: 600,
            lineHeight: "20px",
            fontSize: extendedSidebar() ? "14px" : "10px",
            letterSpacing: "-0.5px"
          }}
        >
          Logout
        </Typography>
      </Stack>
      <LogoutConfirmModal
        open={isLogoutConfirmModalOpen}
        onClose={() => setIsLogoutConfirmModalOpen(false)}
        onConfirm={() => dispatch(logout())}
        maxWidth="xs"
      />
    </>
  );
};
