import { createContext } from "react";

const defaultValue = {
  visibleModalSignIn: false,
  setVisibleModalSignIn: () => {},
  visibleModalFPW: false,
  setVisibleModalFPW: () => {},
};

const MyContext = createContext(defaultValue);
MyContext.displayName = "Header";

export default MyContext;
