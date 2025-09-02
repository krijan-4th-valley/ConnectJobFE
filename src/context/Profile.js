import { createContext } from "react";

const defaultValue = {
  visibleModal: false,
  setVisibleModal: () => {},
};

const MyContext = createContext(defaultValue);
MyContext.displayName = "Profile";

export default MyContext;
