import bcrypt from "bcrypt";

import usuarioRepository from "./usuario.repository.js";

class UsuarioService {
    async criar(dados, administradorId) {
        const duplicado = await usuarioRepository.buscarDuplicidade({
            cpf: dados.cpf,
            email: dados.email,
            matricula: dados.matricula
        });

        if (duplicado) {
            throw this.erro(
                "CPF, e-mail ou matrícula já cadastrados.",
                409
            );
        }

        const senhaHash = await bcrypt.hash(dados.senha, 12);

        try {
            return await usuarioRepository.criar({
                nome: dados.nome,
                cpf: dados.cpf,
                matricula: dados.matricula,
                email: dados.email,
                senhaHash,
                perfil: dados.perfil
            });
        } catch (error) {
            if (error.code === "P2002") {
                throw this.erro(
                    "CPF, e-mail ou matrícula já cadastrados.",
                    409
                );
            }

            throw error;
        }
    }

    async listar(filtros) {
        const resultado = await usuarioRepository.listar(filtros);

        return {
            usuarios: resultado.usuarios,

            paginacao: {
                pagina: filtros.pagina,
                limite: filtros.limite,
                total: resultado.total,
                totalPaginas: Math.ceil(
                    resultado.total / filtros.limite
                )
            }
        };
    }

    async buscarPorId(id) {
        const usuario = await usuarioRepository.buscarPorId(id);

        if (!usuario) {
            throw this.erro("Usuário não encontrado.", 404);
        }

        const { senhaHash, ...dados } = usuario;

        return dados;
    }

    async atualizar(id, dados, administradorId) {
        const usuario = await usuarioRepository.buscarPorId(id);

        if (!usuario) {
            throw this.erro("Usuário não encontrado.", 404);
        }

        // Impede que o administrador remova o próprio perfil.
        if (
            id === administradorId &&
            dados.perfil &&
            dados.perfil !== "ADMINISTRADOR"
        ) {
            throw this.erro(
                "Você não pode remover seu próprio perfil administrativo.",
                403
            );
        }

        // Impede a remoção do último administrador ativo.
        if (
            usuario.perfil === "ADMINISTRADOR" &&
            usuario.ativo &&
            dados.perfil === "USUARIO"
        ) {
            await this.validarUltimoAdministrador();
        }

        const duplicado = await usuarioRepository.buscarDuplicidade(
            {
                email: dados.email,
                matricula: dados.matricula
            },
            id
        );

        if (duplicado) {
            throw this.erro(
                "E-mail ou matrícula já cadastrados para outro usuário.",
                409
            );
        }

        const dadosAtualizacao = { ...dados };

        if (dadosAtualizacao.senha) {
            dadosAtualizacao.senhaHash = await bcrypt.hash(
                dadosAtualizacao.senha,
                12
            );

            delete dadosAtualizacao.senha;
        }

        try {
            return await usuarioRepository.atualizar(
                id,
                dadosAtualizacao
            );
        } catch (error) {
            if (error.code === "P2002") {
                throw this.erro(
                    "E-mail ou matrícula já cadastrados.",
                    409
                );
            }

            throw error;
        }
    }

    async alterarStatus(id, ativo, administradorId) {
        const usuario = await usuarioRepository.buscarPorId(id);

        if (!usuario) {
            throw this.erro("Usuário não encontrado.", 404);
        }

        if (id === administradorId && !ativo) {
            throw this.erro(
                "Você não pode desativar sua própria conta.",
                403
            );
        }

        if (usuario.ativo === ativo) {
            throw this.erro(
                `O usuário já está ${ativo ? "ativo" : "inativo"}.`,
                409
            );
        }

        if (
            usuario.perfil === "ADMINISTRADOR" &&
            usuario.ativo &&
            !ativo
        ) {
            await this.validarUltimoAdministrador();
        }

        return usuarioRepository.alterarStatus(id, ativo);
    }

    async alterarPerfil(id, perfil, administradorId) {
        const usuario = await usuarioRepository.buscarPorId(id);

        if (!usuario) {
            throw this.erro("Usuário não encontrado.", 404);
        }

        if (
            id === administradorId &&
            perfil !== "ADMINISTRADOR"
        ) {
            throw this.erro(
                "Você não pode remover seu próprio perfil administrativo.",
                403
            );
        }

        if (
            usuario.perfil === perfil
        ) {
            throw this.erro(
                "O usuário já possui esse perfil.",
                409
            );
        }

        if (
            usuario.perfil === "ADMINISTRADOR" &&
            usuario.ativo &&
            perfil === "USUARIO"
        ) {
            await this.validarUltimoAdministrador();
        }

        return usuarioRepository.atualizar(id, { perfil });
    }

    async validarUltimoAdministrador() {
        const total =
            await usuarioRepository.contarAdministradoresAtivos();

        if (total <= 1) {
            throw this.erro(
                "Não é possível remover ou desativar o último administrador ativo.",
                409
            );
        }
    }

    erro(message, statusCode) {
        const error = new Error(message);
        error.statusCode = statusCode;

        return error;
    }
}

export default new UsuarioService();
