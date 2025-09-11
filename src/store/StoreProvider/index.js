"use client";

import { useEffect } from "react";
import { useUserStore } from "~/store";

const StoreProvider = ({
  children,
  requiredLogin = false,
  userAttributes = false,
}) => {
  const { checkUser } = useUserStore();

  useEffect(() => {
    checkUser(requiredLogin, userAttributes);
  }, [checkUser, requiredLogin, userAttributes]);

  return children;
};

export default StoreProvider;

