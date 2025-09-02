import { createContext } from "react";

const defaultValue = {};

const MyContext = createContext(defaultValue);
MyContext.displayName = "Onboarding";

export default MyContext;
