import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";

import { env } from "../../config/env.js";
import authRepository from "./auth.repository.js";

function obterExpiracaoEmSegundos(valor) {
    const resultado = /^(\d+)(s|m|h|d)$/.exec(valor);

    if (!resultado) {
        throw new Error("Configuração JWT_EXPIRES_IN inválida.");
    }

    const quantidade = Number(resultado[1]);

    const unidades = {
        s: 1,
        m: 60,
        h: 3600,
        d: 86400
    };

    return quantidade * unidades[resultado[2]];
}

class AuthService {
    async login({ cpf, senha }) {
        const usuario = await authRepository.buscarUsuarioPorCpf(cpf);

        if (!usuario) {
            throw Object.assign(
                new Error("CPF ou senha inválidos."),
                { statusCode: 401 }
            );
        }

        const senhaValida = await bcrypt.compare(
            senha,
            usuario.senhaHash
        );

        if (!senhaValida) {
            throw Object.assign(
                new Error("CPF ou senha inválidos."),
                { statusCode: 401 }
            );
        }

        if (!usuario.ativo) {
            throw Object.assign(
                new Error("Conta desativada. Procure um administrador."),
                { statusCode: 403 }
            );
        }

        const jti = randomUUID();

        const expiresIn = obterExpiracaoEmSegundos(
            env.JWT_EXPIRES_IN
        );

        const expiresAt = new Date(
            Date.now() + expiresIn * 1000
        );

        const token = jwt.sign(
            {
                perfil: usuario.perfil
            },
            env.JWT_SECRET,
            {
                algorithm: "HS256",
                subject: usuario.id,
                jwtid: jti,
                expiresIn
            }
        );

        await authRepository.criarSessao({
            userId: usuario.id,
            jti,
            expiresAt
        });

        return {
            accessToken: token,
            tokenType: "Bearer",
            expiresIn: env.JWT_EXPIRES_IN,
            user: {
                id: usuario.id,
                nome: usuario.nome,
                cpf: usuario.cpf,
                perfil: usuario.perfil
            }
        };
    }

    async logout(jti) {
        const resultado = await authRepository.revogarSessao(jti);

        if (resultado.count === 0) {
            throw Object.assign(
                new Error("Sessão já encerrada ou inválida."),
                { statusCode: 401 }
            );
        }

        return {
            message: "Sessão encerrada com sucesso."
        };
    }
}

export default new AuthService();
