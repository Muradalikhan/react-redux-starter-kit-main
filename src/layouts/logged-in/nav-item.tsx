import { Box, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import { useLocation, useParams, useNavigate } from "react-router-dom";

export const NavItem = (props: ISidebarItem): ReactNode => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { breakpoints } = theme;
  const { href, icon, icon2, title, isSidebarExtended, rightIcon } = props;
  const router = useLocation();
  const { id } = useParams();
  const active = href
    ? router.pathname === href ||
      router.pathname === `${href}/${id}` ||
      `/${router.pathname.split("/")[1]}` === href
    : false;
  const IsMdUp = useMediaQuery(breakpoints.up("md"));

  const extendedSidebar = () => {
    if (IsMdUp) {
      return isSidebarExtended ? true : false;
    }
    return false;
  };

  return (
    <Box sx={{ position: "relative" }}>
      {active && (
        <Box
          sx={{
            position: "absolute",
            top: "2px",
            bottom: 0,
            left: 0,
            width: 4,
            height: extendedSidebar() ? "42px" : "58px",
            borderRadius: "0px 10px 10px 0px",
            backgroundColor: (theme) => theme.palette.primary.main
          }}
        />
      )}
      <Stack
        direction={extendedSidebar() ? "row" : "column"}
        alignItems={"center"}
        justifyContent={extendedSidebar() ? "flex-start" : "center"}
        sx={{
          background: active ? "rgba(255, 255, 255, 0.08)" : "",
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
          navigate(href);
        }}
      >
        {active ? icon : icon2}

        <Typography
          fontFamily={"Manrope"}
          color={active ? "primary" : "neutral.500"}
          sx={{
            fontWeight: 600,
            lineHeight: extendedSidebar() ? "20px" : "initial",
            fontSize: extendedSidebar() ? "14px" : "10px",
            letterSpacing: "-0.5px",
            textAlign: extendedSidebar() ? "initial" : "center",
            ...(rightIcon && extendedSidebar() && {
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingRight: 2
            })
          }}
        >
          {title}
          {extendedSidebar() ? rightIcon: null}
        </Typography>
      </Stack>
    </Box>
  );
};
