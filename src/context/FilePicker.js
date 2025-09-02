import { createContext } from "react";

const defaultValue = {};

const FilePickerContext = createContext(defaultValue);
FilePickerContext.displayName = "FilePicker";

export default FilePickerContext;
