import { Stack, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import LockIcon from "@mui/icons-material/Lock";
import { RootState } from "@/redux";

interface Props {
  children?: ReactNode;
  protection?: string[] | undefined;
}

const Protection = ({ children, protection }: Props): ReactNode => {
  const { user } = useSelector((state: RootState) => state.auth);
  if (!protection?.includes(user?.userRole || "")) {
    return (
      <Stack
        alignItems="center"
        sx={{
          p: 5,
          borderRadius: 1,
          background: (theme) => theme.palette.grey[200]
        }}
        spacing={{ xs: 0.5, sm: 1.5 }}
      >
        <LockIcon
          fontSize="large"
          sx={{ color: (theme) => theme.palette.secondary.main }}
        />
        <Typography variant="h5" color="primary.main">
          Permission Denied!
        </Typography>
        <Typography variant="body1">
          {`${"You're not authorised to access this page!"}`}
        </Typography>
      </Stack>
    );
  }
  return <>{children}</>;
};

export default Protection;
