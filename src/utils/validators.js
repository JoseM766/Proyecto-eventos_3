const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

export const isValidEmail = (email) => {
  return typeof email === "string" && EMAIL_REGEX.test(email.trim());
};

export const isValidPassword = (password) => {
  return typeof password === "string" && password.length >= MIN_PASSWORD_LENGTH;
};

export const hasRequiredRegisterFields = ({ first_name, last_name, email, password }) => {
  return Boolean(first_name && last_name && email && password);
};

export const normalizeEmail = (email) => {
  return email.trim().toLowerCase();
};
