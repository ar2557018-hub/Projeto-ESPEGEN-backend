import usuarioService from "./usuario.service.js";

class UsuarioController {
    async criar(req, res) {
        try {
            const usuario = await usuarioService.criar(
                req.validated.body,
                req.auth.sub
            );

            return res.status(201).json({
                success: true,
                message: "Usuário cadastrado com sucesso.",
                data: usuario
            });
        } catch (error) {
            return this.responderErro(
                res,
                error,
                "Não foi possível cadastrar o usuário."
            );
        }
    }

    async listar(req, res) {
        try {
            const resultado = await usuarioService.listar(
                req.validated.query
            );

            return res.status(200).json({
                success: true,
                data: resultado.usuarios,
                paginacao: resultado.paginacao
            });
        } catch (error) {
            return this.responderErro(
                res,
                error,
                "Não foi possível consultar os usuários."
            );
        }
    }

    async buscarPorId(req, res) {
        try {
            const usuario = await usuarioService.buscarPorId(
                req.validated.params.id
            );

            return res.status(200).json({
                success: true,
                data: usuario
            });
        } catch (error) {
            return this.responderErro(
                res,
                error,
                "Não foi possível consultar o usuário."
            );
        }
    }

    async atualizar(req, res) {
        try {
            const usuario = await usuarioService.atualizar(
                req.validated.params.id,
                req.validated.body,
                req.auth.sub
            );

            return res.status(200).json({
                success: true,
                message: "Usuário atualizado com sucesso.",
                data: usuario
            });
        } catch (error) {
            return this.responderErro(
                res,
                error,
                "Não foi possível atualizar o usuário."
            );
        }
    }

    async alterarStatus(req, res) {
        try {
            const usuario = await usuarioService.alterarStatus(
                req.validated.params.id,
                req.validated.body.ativo,
                req.auth.sub
            );

            return res.status(200).json({
                success: true,
                message: "Situação do usuário atualizada com sucesso.",
                data: usuario
            });
        } catch (error) {
            return this.responderErro(
                res,
                error,
                "Não foi possível alterar a situação do usuário."
            );
        }
    }

    async alterarPerfil(req, res) {
        try {
            const usuario = await usuarioService.alterarPerfil(
                req.validated.params.id,
                req.validated.body.perfil,
                req.auth.sub
            );

            return res.status(200).json({
                success: true,
                message: "Perfil do usuário atualizado com sucesso.",
                data: usuario
            });
        } catch (error) {
            return this.responderErro(
                res,
                error,
                "Não foi possível alterar o perfil do usuário."
            );
        }
    }

    responderErro(res, error, mensagemPadrao) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : mensagemPadrao
        });
    }
}

export default new UsuarioController();
