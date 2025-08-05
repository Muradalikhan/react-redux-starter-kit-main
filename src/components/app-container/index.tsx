import { Splash } from "@/pages";
import Routes from "@/routes";
import { useGetUserWithTokenQuery } from "@/redux/services/auth";

const AppContainer = () => {
  const { isLoading } = useGetUserWithTokenQuery();

  if (isLoading) {
    return <Splash />;
  }

  return <Routes />;
};

export default AppContainer;
