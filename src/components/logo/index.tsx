import { JSX } from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import logo from "@/assets/images/logo.svg";
import logoFull from "@/assets/images/logo-full.png";

const Logo = ({
  size,
  full
}: {
  size?: number;
  full?: boolean;
}): JSX.Element => {
  const theme = useTheme();
  const { breakpoints } = theme;
  const IsMdUp = useMediaQuery(breakpoints.up("md"));

  return (
    <Box
      onClick={() => {
        window.location.reload();
      }}
      sx={{ cursor: "pointer", display: "flex" }}
    >
      {full && IsMdUp ? (
        <img src={logoFull} width={size || 160} />
      ) : (
        <img src={logo} width={size || 36} height={size || 36} />
      )}
    </Box>
  );
};

export default Logo;
