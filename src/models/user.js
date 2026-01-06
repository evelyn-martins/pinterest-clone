import prisma from "../../prisma/prismaClient.js";

const user = {
  async create({ name, email, password, confirmPassword }) {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (!name || !email || !password) {
      throw new Error("Dados incompletos");
    }

    if (existingUser) {
      throw new Error("Email já cadastrado");
    }

    if (password !== confirmPassword) {
      throw new Error("As senhas não são iguais");
    }

    try {
      const user = await prisma.user.create({
        data: {
          name,
          email,
          password,
        },
      });
      return user;
    } catch (err) {
      throw new Error(err);
    }
  },
  async getUserId(user_id) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: user_id },
        include: { likes: true },
      });
      return user;
    } catch (err) {
      throw new Error(err);
    }
  },
};

export default user;
