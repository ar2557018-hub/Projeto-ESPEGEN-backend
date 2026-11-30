export function authorize(...perfisPermitidos) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Autenticação necessária."
            });
        }

        if (!perfisPermitidos.includes(req.user.perfil)) {
            return res.status(403).json({
                success: false,
                message: "Você não possui permissão para acessar este recurso."
            });
        }

        return next();
    };
}
