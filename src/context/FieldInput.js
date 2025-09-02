import { createContext } from "react";

const defaultValue = {};

const MyContext = createContext(defaultValue);
MyContext.displayName = "FieldInput";

export default MyContext;
