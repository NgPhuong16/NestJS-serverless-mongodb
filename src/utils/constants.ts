export const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;
export const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=~`|\[\]{}:;'"<>,.?\/]).{8,}$/;
export const DEFAULT_PAGINATION = {
  PAGE: 1,
  LIMIT: 10,
  DEFAULT_PAGE: 1,
};
