import authService from "./auth.service.js";
import { loginSchema } from "./auth.schema.js";

class AuthController {
    async login(req, res) {
        const validacao = loginSchema.safeParse(req.body);

        if (!validacao.success) {
            return res.status(400).json({
                success: false,
                message: "Dados inválidos.",
                errors: validacao.error.flatten().fieldErrors
            });
        }

        try {
            const resultado = await authService.login(validacao.data);

            return res.status(200).json({
                success: true,
                message: "Autenticação realizada com sucesso.",
                data: resultado
            });
        } catch (error) {
            return res.status(error.statusCode || 500).json({
                success: false,
                message: error.statusCode
                    ? error.message
                    : "Não foi possível realizar a autenticação."
            });
        }
    }

    async logout(req, res) {
        try {
            const resultado = await authService.logout(req.auth.jti);

            return res.status(200).json({
                success: true,
                message: resultado.message
            });
        } catch (error) {
            return res.status(error.statusCode || 500).json({
                success: false,
                message: error.statusCode
                    ? error.message
                    : "Não foi possível encerrar a sessão."
            });
        }
    }

    async me(req, res) {
        return res.status(200).json({
            success: true,
            data: {
                user: req.user
            }
        });
    }
}

export default new AuthController();
