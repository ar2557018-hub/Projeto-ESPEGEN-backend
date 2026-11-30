import { prisma } from "../../database/prisma.js";

class AuthRepository {
    async buscarUsuarioPorCpf(cpf) {
        return prisma.usuario.findUnique({
            where: { cpf }
        });
    }

    async criarSessao(dados) {
        return prisma.authSession.create({
            data: dados
        });
    }

    async buscarSessaoPorJti(jti) {
        return prisma.authSession.findUnique({
            where: { jti },
            include: {
                usuario: true
            }
        });
    }

    async revogarSessao(jti) {
        return prisma.authSession.updateMany({
            where: {
                jti,
                revokedAt: null,
                expiresAt: {
                    gt: new Date()
                }
            },
            data: {
                revokedAt: new Date()
            }
        });
    }
}

export default new AuthRepository();
