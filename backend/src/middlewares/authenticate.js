import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import authRepository from "../modules/auth/auth.repository.js";

export async function authenticate(req, res, next) {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Autenticação necessária."
        });
    }

    const token = authorization.slice(7).trim();

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Token não informado."
        });
    }

    try {
        const payload = jwt.verify(token, env.JWT_SECRET, {
            algorithms: ["HS256"]
        });

        if (
            typeof payload === "string" ||
            !payload.sub ||
            !payload.jti
        ) {
            return res.status(401).json({
                success: false,
                message: "Token inválido."
            });
        }

        const sessao = await authRepository.buscarSessaoPorJti(
            payload.jti
        );

        if (
            !sessao ||
            sessao.userId !== payload.sub ||
            sessao.revokedAt ||
            sessao.expiresAt <= new Date()
        ) {
            return res.status(401).json({
                success: false,
                message: "Sessão inválida ou encerrada."
            });
        }

        if (!sessao.usuario.ativo) {
            return res.status(403).json({
                success: false,
                message: "Conta desativada."
            });
        }

        req.auth = {
            userId: sessao.usuario.id,
            jti: sessao.jti
        };

        req.user = {
            id: sessao.usuario.id,
            nome: sessao.usuario.nome,
            cpf: sessao.usuario.cpf,
            perfil: sessao.usuario.perfil
        };

        return next();

    } catch (error) {
        if (
            error.name === "TokenExpiredError" ||
            error.name === "JsonWebTokenError" ||
            error.name === "NotBeforeError"
        ) {
            return res.status(401).json({
                success: false,
                message: "Token inválido ou expirado."
            });
        }

        return next(error);
    }
}
