import user from "../models/user.js";

const userController = {
  async createUser(req, res) {
    const { name, email, password, confirmPassword } = req.body;
    try {
      const created = await user.create({
        name,
        email,
        password,
        confirmPassword,
      });
      if (created) {
        return res.status(201).render("feedback");
      }
    } catch (err) {
      if (err.message === "Email já cadastrado") {
        res.status(409).json({ error: "Email já cadastrado" });
      }
      if (err.message === "Dados incompletos") {
        res.status(400).json({ error: "Dados incompletos" });
      }
      if (err.message === "As senhas não são iguais") {
        res.status(422).json({ error: "As senhas não são iguais" });
      }
      res.status(500).json({ error: "Erro interno do servidor" });
    }
  },
  renderSignUp(req, res) {
    res.render("signUp");
  },
};

export default userController;
