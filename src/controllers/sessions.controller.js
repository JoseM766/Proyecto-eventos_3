import * as sessionsService from "../services/sessions.service.js";

// Mapea cada código de error de negocio al status HTTP correspondiente.
const ERROR_STATUS_MAP = {
  MISSING_FIELDS: 400,
  INVALID_EMAIL: 400,
  INVALID_PASSWORD: 400,
  EMAIL_EXISTS: 409,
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
  // La lógica de login (JWT, cookies, Passport) se implementará en una próxima entrega.
  res.status(501).json({ status: "error", message: "Funcionalidad no implementada todavía" });
};
