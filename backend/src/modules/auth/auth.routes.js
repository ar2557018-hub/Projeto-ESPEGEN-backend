import { Router } from "express";
import rateLimit from "express-rate-limit";

import authController from "./auth.controller.js";
import { authenticate } from "../../middlewares/authenticate.js";

const router = Router();

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Muitas tentativas de acesso. Tente novamente mais tarde."
    }
});

router.post(
    "/login",
    loginLimiter,
    (req, res) => authController.login(req, res)
);

router.post(
    "/logout",
    authenticate,
    (req, res) => authController.logout(req, res)
);

router.get(
    "/me",
    authenticate,
    (req, res) => authController.me(req, res)
);

export default router;
