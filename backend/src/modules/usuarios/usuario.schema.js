import { z } from "zod";

const idSchema = z.object({
    id: z.string().uuid("ID de usuário inválido.")
});

const perfilSchema = z.enum([
    "ADMINISTRADOR",
    "USUARIO"
]);

const criarUsuarioSchema = z.object({
    body: z.object({
        nome: z.string()
            .trim()
            .min(3, "O nome deve ter pelo menos 3 caracteres.")
            .max(150),

        cpf: z.string()
            .trim()
            .regex(/^\d{11}$/, "O CPF deve conter 11 dígitos."),

        matricula: z.string()
            .trim()
            .min(1, "A matrícula é obrigatória.")
            .max(20),

        email: z.email("Informe um e-mail válido.")
            .max(100)
            .transform((value) => value.toLowerCase()),

        senha: z.string()
            .min(8, "A senha deve ter pelo menos 8 caracteres."),

        perfil: perfilSchema.default("USUARIO")
    })
});

const atualizarUsuarioSchema = z.object({
    params: idSchema,

    body: z.object({
        nome: z.string()
            .trim()
            .min(3)
            .max(150)
            .optional(),

        cpf: z.string()
            .trim()
            .regex(/^\d{11}$/, "O CPF deve conter 11 dígitos."),

        matricula: z.string()
            .trim()
            .min(1)
            .max(20)
            .optional(),

        email: z.email()
            .max(100)
            .transform((value) => value.toLowerCase())
            .optional()
    }).refine(
        (dados) => Object.keys(dados).length > 0,
        "Informe pelo menos um campo para atualização."
    )
});

const alterarStatusUsuarioSchema = z.object({
    params: idSchema,

    body: z.object({
        ativo: z.boolean({
            error: "Informe uma situação válida."
        })
    })
});

const buscarUsuarioSchema = z.object({
    params: idSchema
});

const listarUsuariosSchema = z.object({
    query: z.object({
        pagina: z.coerce.number()
            .int()
            .min(1)
            .default(1),

        limite: z.coerce.number()
            .int()
            .min(1)
            .max(100)
            .default(10),

        busca: z.string()
            .trim()
            .optional(),

        perfil: perfilSchema.optional(),

        ativo: z.enum(["true", "false"])
            .transform((value) => value === "true")
            .optional()
    })
});

const alterarPerfilUsuarioSchema = z.object({
    params: idSchema,

    body: z.object({
        perfil: perfilSchema
    })
});

export {
    criarUsuarioSchema,
    atualizarUsuarioSchema,
    alterarStatusUsuarioSchema,
    buscarUsuarioSchema,
    listarUsuariosSchema,
    alterarPerfilUsuarioSchema
};
