import prisma from "../../prisma/prismaClient.js";

const auth = {
  async login({ email, password }) {
    if (!email || !password) {
      throw new Error("Dados incompletos");
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (!existingUser) {
      throw new Error("Email não cadastrado");
    }

    if (password !== existingUser.password) {
      throw new Error("Senha incorreta");
    }
    return existingUser;
  },
};

export default auth;