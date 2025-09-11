import { useUserStore } from "~/store";
import { useEffect } from "react";

const withAuth = (
  WrappedComponent,
  requiredLogin = false,
  userAttributes = false
) => {
  return (props) => {
    const { checkUser } = useUserStore();

    useEffect(() => {
      checkUser(requiredLogin, userAttributes);
    }, [checkUser, requiredLogin, userAttributes]);

    return <WrappedComponent {...props} />;
  };
};

export default withAuth;
