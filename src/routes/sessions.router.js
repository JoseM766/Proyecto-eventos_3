import { Router } from "express";
import { register, login } from "../controllers/sessions.controller.js";

const router = Router();

// Estructura inicial: la lógica de autenticación (JWT, Passport, etc.)
// se implementará en una próxima entrega.
router.post("/register", register);
router.post("/login", login);

export default router;
