import { Router } from "express";

import usuarioController from "./usuario.controller.js";

import {
    criarUsuarioSchema,
    atualizarUsuarioSchema,
    alterarStatusUsuarioSchema,
    buscarUsuarioSchema,
    listarUsuariosSchema,
    alterarPerfilUsuarioSchema
    
} from "./usuario.schema.js";

import { authenticate } from "../../middlewares/authenticate.js";
import { authorize } from "../../middlewares/authorize.js";

const router = Router();

function validar(schema) {
    return (req, res, next) => {
        const resultado = schema.safeParse({
            body: req.body,
            params: req.params,
            query: req.query
        });

        if (!resultado.success) {
            return res.status(400).json({
                success: false,
                message: "Dados inválidos.",
                errors: resultado.error.issues.map((issue) => ({
                    campo: issue.path.join("."),
                    mensagem: issue.message
                }))
            });
        }

        req.validated = resultado.data;

        next();
    };
}

router.use(authenticate);
router.use(authorize("ADMINISTRADOR"));

router.post(
    "/",
    validar(criarUsuarioSchema),
    usuarioController.criar.bind(usuarioController)
);

router.get(
    "/",
    validar(listarUsuariosSchema),
    usuarioController.listar.bind(usuarioController)
);

router.get(
    "/:id",
    validar(buscarUsuarioSchema),
    usuarioController.buscarPorId.bind(usuarioController)
);

router.patch(
    "/:id/editar",
    validar(atualizarUsuarioSchema),
    usuarioController.atualizar.bind(usuarioController)
);

router.patch(
    "/:id/alterar-status",
    validar(alterarStatusUsuarioSchema),
    usuarioController.alterarStatus.bind(usuarioController)
);

router.patch(
    "/:id/alterar-perfil",
    validar(alterarPerfilUsuarioSchema),
    usuarioController.alterarPerfil.bind(usuarioController)
);

export default router;
