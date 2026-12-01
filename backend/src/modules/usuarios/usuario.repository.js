import { prisma } from "../../database/prisma.js";

class UsuarioRepository {
    async criar(dados) {
        return prisma.usuario.create({
            data: dados,
            select: this.selectUsuario()
        });
    }

    async buscarPorId(id) {
        return prisma.usuario.findUnique({
            where: { id }
        });
    }

    async buscarPorCpf(cpf) {
        return prisma.usuario.findUnique({
            where: { cpf }
        });
    }

    async buscarPorEmail(email) {
        return prisma.usuario.findUnique({
            where: { email }
        });
    }

    async buscarPorMatricula(matricula) {
        return prisma.usuario.findUnique({
            where: { matricula }
        });
    }

    async listar(filtros) {
        const {
            pagina,
            limite,
            busca,
            perfil,
            ativo
        } = filtros;

        const where = {
            ...(perfil && { perfil }),
            ...(ativo !== undefined && { ativo }),

            ...(busca && {
                OR: [
                    {
                        nome: {
                            contains: busca,
                            mode: "insensitive"
                        }
                    },
                    {
                        cpf: {
                            contains: busca
                        }
                    },
                    {
                        matricula: {
                            contains: busca,
                            mode: "insensitive"
                        }
                    },
                    {
                        email: {
                            contains: busca,
                            mode: "insensitive"
                        }
                    }
                ]
            })
        };

        const [usuarios, total] = await prisma.$transaction([
            prisma.usuario.findMany({
                where,
                select: this.selectUsuario(),
                orderBy: {
                    nome: "asc"
                },
                skip: (pagina - 1) * limite,
                take: limite
            }),

            prisma.usuario.count({ where })
        ]);

        return {
            usuarios,
            total
        };
    }

    async atualizar(id, dados) {
        return prisma.usuario.update({
            where: { id },
            data: dados,
            select: this.selectUsuario()
        });
    }

    async alterarStatus(id, ativo) {
        return prisma.$transaction(async (tx) => {
            const usuario = await tx.usuario.update({
                where: { id },
                data: { ativo },
                select: this.selectUsuario()
            });

            if (!ativo) {
                await tx.authSession.updateMany({
                    where: {
                        userId: id,
                        revokedAt: null
                    },
                    data: {
                        revokedAt: new Date()
                    }
                });
            }

            return usuario;
        });
    }

    async contarAdministradoresAtivos() {
        return prisma.usuario.count({
            where: {
                perfil: "ADMINISTRADOR",
                ativo: true
            }
        });
    }

    async buscarDuplicidade(dados, idExcluir = null) {
        const OR = [];

        if (dados.cpf) OR.push({ cpf: dados.cpf });
        if (dados.email) OR.push({ email: dados.email });
        if (dados.matricula) OR.push({ matricula: dados.matricula });

        if (!OR.length) return null;

        return prisma.usuario.findFirst({
            where: {
                OR,
                ...(idExcluir && {
                    id: { not: idExcluir }
                })
            },
            select: {
                id: true,
                cpf: true,
                email: true,
                matricula: true
            }
        });
    }

    selectUsuario() {
        return {
            id: true,
            nome: true,
            cpf: true,
            matricula: true,
            email: true,
            perfil: true,
            ativo: true,
            createdAt: true,
            updatedAt: true
        };
    }
}

export default new UsuarioRepository();
