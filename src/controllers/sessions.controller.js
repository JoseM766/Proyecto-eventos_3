import * as sessionsService from "../services/sessions.service.js";

const ERROR_STATUS_MAP = {
  MISSING_FIELDS: 400,
  INVALID_EMAIL: 400,
  INVALID_PASSWORD: 400,
  EMAIL_EXISTS: 409,
  INVALID_CREDENTIALS: 401,
};

export const register = async (req, res) => {
  try {
    const { first_name, last_name, email, password } = req.body;

    const newUser = await sessionsService.registerUser({
      first_name,
      last_name,
      email,
      password,
    });

    res.status(201).json({ status: "success", payload: newUser });
  } catch (error) {
    const statusCode = ERROR_STATUS_MAP[error.code];

    if (statusCode) {
      return res.status(statusCode).json({ status: "error", message: error.message });
    }

    console.error(error);
    res.status(500).json({ status: "error", message: "Error interno del servidor" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const token = await sessionsService.loginUser({ email, password });

    res.cookie("currentUser", token, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 3600000,
      secure: process.env.NODE_ENV === "production",
    });

    res.status(200).json({ status: "success", message: "Login correcto" });
  } catch (error) {
    const statusCode = ERROR_STATUS_MAP[error.code];

    if (statusCode) {
      return res.status(statusCode).json({ status: "error", message: error.message });
    }

    console.error(error);
    res.status(500).json({ status: "error", message: "Error interno del servidor" });
  }
};

export const current = (req, res) => {
  const { id, email, role } = req.user;
  res.status(200).json({ status: "success", payload: { id, email, role } });
};

export const logout = (req, res) => {
  res.clearCookie("currentUser");
  res.status(200).json({ status: "success", message: "Sesión cerrada" });
};