import { z } from "zod";

function validarCpf(cpf) {
    if (!/^\d{11}$/.test(cpf)) {
        return false;
    }

    if (/^(\d)\1{10}$/.test(cpf)) {
        return false;
    }

    const calcularDigito = (base, pesoInicial) => {
        const soma = [...base].reduce(
            (total, digito, index) =>
                total + Number(digito) * (pesoInicial - index),
            0
        );

        const resto = (soma * 10) % 11;

        return resto === 10 ? 0 : resto;
    };

    const primeiroDigito = calcularDigito(cpf.slice(0, 9), 10);

    const segundoDigito = calcularDigito(cpf.slice(0, 10), 11);

    return (
        Number(cpf[9]) === primeiroDigito &&
        Number(cpf[10]) === segundoDigito
    );
}

export const loginSchema = z.object({
    cpf: z
        .string()
        .transform((value) => value.replace(/\D/g, ""))
        .refine(validarCpf, {
            message: "CPF inválido."
        }),

    senha: z
        .string()
        .min(1, "A senha é obrigatória.")
});
