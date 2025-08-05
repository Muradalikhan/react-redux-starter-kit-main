import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/redux";

interface IPrivateRoute {
  component: ReactNode;
  navLink: string;
}

const PrivateRoute = ({
  component: Component,
  navLink,
  ...rest
}: IPrivateRoute): ReactNode => {
  const { user } = useSelector((state: RootState) => state.auth);

  if (user) {
    return Component ? (
      <Component {...rest} />
    ) : (
      <Navigate to={navLink} replace />
    );
  }

  return <Navigate to="/login" replace />;
};

export default PrivateRoute;
