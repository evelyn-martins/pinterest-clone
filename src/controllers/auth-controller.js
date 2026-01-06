import auth from "../models/auth.js";

const authController = {
  renderLogin(req, res) {
    res.render("login");
  },
  async loginUser(req, res) {
    const { email, password } = req.body;
    const user = await auth.login({ email, password });
    if (user) {
      req.session.regenerate((err) => {
        if (err) {
          console.error("Erro ao regenerar a sessão:", err);
        }
        req.session.auth = true;
        req.session.user = {
          id: user.id,
          email: user.email,
          name: user.name,
        };
        res.redirect("/");
      });
    }
  },
  async logoutUser(req, res) {
    try {
      req.session.destroy((err) => {
        if (err) {
          console.error("Erro ao destruir a sessão:", err);
        }
        res.clearCookie("connect.sid");
        return res.redirect("/");
      });
    } catch (err) {
      return res.status(500).json({ error: "Erro interno do servidor" });
    }
  },
};

export default authController;
