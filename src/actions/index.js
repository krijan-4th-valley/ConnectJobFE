export function getActionSuccess(action) {
  return `${action}_SUCCESS`;
}
export function getActionFailed(action) {
  return `${action}_FAILED`;
}
export function clearError(action) {
  return `${action}_CLEAR_ERROR`;
}
