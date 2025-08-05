import { useRef, useState } from "react";
import { Button, Box, Typography, alpha, Divider } from "@mui/material";
import { MenuPopover, Avatar } from "@/components";
import { LogoutItem } from "./logout-item";
import { FaCaretDown } from "react-icons/fa6";
import { useSelector } from "react-redux";
import { RootState } from "@/redux";

function AccountPopover(): ReactNode {
  const anchorRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const { user } = useSelector((state: RootState) => state.auth);

  const handleOpen = (): void => {
    setOpen(true);
  };
  const handleClose = (): void => {
    setOpen(false);
  };
  return (
    <>
      <Button
        ref={anchorRef}
        onClick={handleOpen}
        sx={{
          padding: 0,
          width: 40,
          height: 40,
          ...(open && {
            "&:before": {
              zIndex: 1,
              content: "''",
              width: "100%",
              height: "100%",
              borderRadius: 10,
              position: "absolute",
              bgcolor: (theme) => alpha(theme.palette.grey[900], 0.1)
            }
          })
        }}
      >
        <Avatar url={user?.profilePicURL} width={30} height={30} />
        <Box ml={0.8}>
          <FaCaretDown color="#8F92A166" />
        </Box>
      </Button>
      <MenuPopover
        open={open}
        onClose={handleClose}
        anchorEl={anchorRef.current as Element}
        sx={{ width: 220 }}
      >
        <Box sx={{ my: 1.5, px: 2.5 }}>
          <Typography variant="subtitle1" noWrap>
            {user?.name}
          </Typography>
          <Typography variant="subtitle2" color={"#8D8D8D"} noWrap mt={0.5}>
            {user?.userRole}
          </Typography>
        </Box>
        <Divider sx={{ my: 1 }} />
        <Box sx={{ px: 2, pb: 1 }}>
          <LogoutItem navbar />
        </Box>
      </MenuPopover>
    </>
  );
}

export default AccountPopover;
