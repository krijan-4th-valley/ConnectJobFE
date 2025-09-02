export const getFirstName = (str) => {
  var arr = str.split(" ");
  if (arr.length === 1) {
    return arr[0];
  }
  return arr.slice(0, 1).join(" ");
};

export const getLastName = (str) => {
  var arr = str.split(" ");
  if (arr.length === 1) {
    return "";
  }
  return arr.slice(-1).join(" ");
};

export const getMiddleName = (str) => {
  var arr = str.split(" ");
  if (arr.length === 1) {
    return "";
  }
  return arr.slice(1, -1).join(" ");
};

export const getFullName = (firstName, middleName, lastName) => {
  let fullName = "";
  if (firstName) {
    fullName += firstName;
    fullName += " ";
  }
  if (middleName) {
    fullName += middleName;
    fullName += " ";
  }
  if (lastName) {
    fullName += lastName;
    fullName += " ";
  }
  return fullName;
};
