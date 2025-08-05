import PropTypes from "prop-types";
import { Badge, Stack, Tooltip, Typography, styled } from "@mui/material";
import { AppBar, Box, IconButton, Toolbar } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AccountPopover from "./account-popover";
import { useLocation } from "react-router-dom";
import { capitalizeFirstLetter } from "@/utils/helpers";
import HelpIcon from "@/assets/images/help-nav.png";
import BellIcon from "@/assets/images/bell-nav.png";
import OpenArrow from "@/assets/images/sidebar/open-arrow.png";
import ClosedArrow from "@/assets/images/sidebar/closed-arrow.png";
import { RootState } from "@/redux";
import { useSelector } from "react-redux";

const NavbarRoot = styled(AppBar)(({ theme }) => ({
  height: "78px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "none",
  background: "#fff",
  [theme.breakpoints.down("md")]: {
    height: "58px"
  }
}));

interface INavbar {
  onSidebarOpen?: () => void;
  isSidebarExtended: boolean;
  onSidebarExtend: () => void;
}

export const Navbar = (props: INavbar): ReactNode => {
  const { onSidebarOpen, isSidebarExtended, onSidebarExtend, ...rest } = props;
  const location = useLocation();
  const title = location.pathname.split("/")[1] || "dashboard";
  const { user } = useSelector((state: RootState) => state.auth);
  const queryParams = new URLSearchParams(location.search);
  const tabName = queryParams.get("tab");
  const isTransferAgent = user?.role === "TransferAgent";
  const displayTitle =
    isTransferAgent && title === "events"
      ? "Event Management"
      : capitalizeFirstLetter(title);

  return (
    <>
      <NavbarRoot
        sx={{
          left: {
            md: isSidebarExtended ? 270 : 90,
            transition: "0.3s"
          },
          width: {
            md: `calc(100% - ${isSidebarExtended ? "270px" : "90px"})`
          },
          borderBottom: "1px solid #E4E4E4"
        }}
        {...rest}
      >
        <Toolbar
          disableGutters
          sx={{
            left: 0,
            px: { md: 3.8, xs: 1 },
            width: "100%"
          }}
        >
          <Box
            sx={{
              position: "absolute",
              left: -13,
              top: 20,
              display: {
                xs: "none",
                md: "block"
              },
              cursor: "pointer",
              width: "28px",
              height: "26px",
              borderRadius: "15px"
            }}
            onClick={onSidebarExtend}
          >
            <img
              src={isSidebarExtended ? ClosedArrow : OpenArrow}
              alt=""
              width={28}
            />
          </Box>
          <IconButton
            onClick={onSidebarOpen}
            sx={{
              display: {
                xs: "inline-flex",
                md: "none"
              },
              mr: 1
            }}
            color="primary"
          >
            <MenuIcon fontSize="medium" />
          </IconButton>
          <Typography
            fontWeight={500}
            fontSize={{ xs: 18, sm: 24 }}
            letterSpacing={"-1%"}
            lineHeight={"30px"}
            color={"text.primary"}
          >
            {tabName ? tabName : displayTitle}
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Stack direction={"row"} alignItems={"center"} spacing={0.8}>
            <Tooltip title="Notifications">
              <IconButton>
                <Badge
                  color="error"
                  variant="standard"
                  badgeContent={5}
                  sx={{
                    "& .MuiBadge-standard": {
                      color: "#fff",
                      background: "#FC3400",
                      border: "2px solid #fff",
                      fontSize: "8px",
                      padding: "0px"
                    }
                  }}
                >
                  <img src={BellIcon} alt="" width={17} />
                </Badge>
              </IconButton>
            </Tooltip>
            <Tooltip title="Help">
              <IconButton>
                <img src={HelpIcon} alt="" width={20} />
              </IconButton>
            </Tooltip>
            <AccountPopover />
          </Stack>
        </Toolbar>
      </NavbarRoot>
    </>
  );
};

Navbar.defaultProps = {
  onSidebarOpen: undefined
};
Navbar.propTypes = {
  onSidebarOpen: PropTypes.func
};
