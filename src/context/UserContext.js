import { createContext } from "react";

const defaultValue = {};

const MyContext = createContext(defaultValue);
MyContext.displayName = "UserContext";

export default MyContext;
