import bcrypt from "bcrypt";

export async function seedUsuarios(prisma) {

    const usuarios = [
        {
            nome: "Administrador de Teste",
            cpf: "99708248053",
            matricula: "202600001",
            email: "admin@hospedamais.test",
            senha: "Admin@123456",
            perfil: "ADMINISTRADOR"
        },
        {
            nome: "Usuário 01",
            cpf: "11111111111",
            matricula: "202600002",
            email: "usuario01@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 02",
            cpf: "22222222222",
            matricula: "202600003",
            email: "usuario02@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 03",
            cpf: "33333333333",
            matricula: "202600004",
            email: "usuario03@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 04",
            cpf: "44444444444",
            matricula: "202600005",
            email: "usuario04@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 05",
            cpf: "55555555555",
            matricula: "202600006",
            email: "usuario05@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 06",
            cpf: "66666666666",
            matricula: "202600007",
            email: "usuario06@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 07",
            cpf: "77777777777",
            matricula: "202600008",
            email: "usuario07@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 08",
            cpf: "88888888888",
            matricula: "202600009",
            email: "usuario08@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 09",
            cpf: "99999999999",
            matricula: "202600010",
            email: "usuario09@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 10",
            cpf: "12345678909",
            matricula: "202600011",
            email: "usuario10@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        }
    ];

    for (const usuario of usuarios) {
        const senhaHash = await bcrypt.hash(usuario.senha, 10);

        await prisma.usuario.upsert({
            where: {
                cpf: usuario.cpf
            },
            update: {
                nome: usuario.nome,
                matricula: usuario.matricula,
                email: usuario.email,
                perfil: usuario.perfil,
                ativo: true
            },
            create: {
                nome: usuario.nome,
                cpf: usuario.cpf,
                matricula: usuario.matricula,
                email: usuario.email,
                senhaHash,
                perfil: usuario.perfil
            }
        });
    }

    console.log(`Total de usuários cadastrados: ${usuarios.length}`);
}
