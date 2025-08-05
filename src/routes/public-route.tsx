import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/redux";

interface IPublicRoute {
  component: ReactNode;
}

const PublicRoute = ({
  component: Component,
  ...rest
}: IPublicRoute): ReactNode => {
  const { user } = useSelector((state: RootState) => state.auth);

  if (user) {
    return <Navigate to={`/`} replace />;
  }

  return <Component {...rest} />;
};

export default PublicRoute;
