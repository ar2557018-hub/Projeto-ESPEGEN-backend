
import bcrypt from "bcrypt";

export async function seedUsuarios(prisma) {

    const usuarios = [
        {
            id: "d9ac3f79-bb0b-4c22-b1a4-13e81b9bbd7c",
            nome: "Administrador de Teste",
            cpf: "99708248053",
            matricula: "202600001",
            email: "admin@hospedamais.test",
            senha: "Admin@123456",
            perfil: "ADMINISTRADOR"
        },
        {
            id: "568d0210-1990-4430-82cd-6f72ac9723d9",
            nome: "Usuário 01",
            cpf: "11111111111",
            matricula: "202600002",
            email: "usuario01@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            id: "a1b2c3d4-e5f6-4789-8123-456789abcdef",
            nome: "Usuário 02",
            cpf: "22222222222",
            matricula: "202600003",
            email: "usuario02@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            id: "b2c3d4e5-f6a7-4890-9234-56789abcdef1",
            nome: "Usuário 03",
            cpf: "33333333333",
            matricula: "202600004",
            email: "usuario03@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            id: "c3d4e5f6-a7b8-4901-a345-6789abcdef12",
            nome: "Usuário 04",
            cpf: "44444444444",
            matricula: "202600005",
            email: "usuario04@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            id: "d4e5f6a7-b8c9-4012-b456-789abcdef123",
            nome: "Usuário 05",
            cpf: "55555555555",
            matricula: "202600006",
            email: "usuario05@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            id: "e5f6a7b8-c9d0-4123-c567-89abcdef1234",
            nome: "Usuário 06",
            cpf: "66666666666",
            matricula: "202600007",
            email: "usuario06@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            id: "f6a7b8c9-d0e1-4234-d678-9abcdef12345",
            nome: "Usuário 07",
            cpf: "77777777777",
            matricula: "202600008",
            email: "usuario07@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            id: "a7b8c9d0-e1f2-4345-e789-abcdef123456",
            nome: "Usuário 08",
            cpf: "88888888888",
            matricula: "202600009",
            email: "usuario08@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            id: "b8c9d0e1-f2a3-4456-8901-bcdef1234567",
            nome: "Usuário 09",
            cpf: "99999999999",
            matricula: "202600010",
            email: "usuario09@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            id: "c9d0e1f2-a3b4-4567-9012-cdef12345678",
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
                senhaHash,
                perfil: usuario.perfil,
                ativo: true
            },
            create: {
                id: usuario.id,
                nome: usuario.nome,
                cpf: usuario.cpf,
                matricula: usuario.matricula,
                email: usuario.email,
                senhaHash,
                perfil: usuario.perfil
            }
        });
    }

    console.log(`Total de usuários processados: ${usuarios.length}`);
}
