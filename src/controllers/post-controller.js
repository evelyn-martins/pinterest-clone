import post from "../models/post.js";
import formidable from "formidable";
import user from "../models/user.js";

const postController = {
  renderPublish(req, res) {
    res.render("publish");
  },
  async publishPost(req, res) {
    const user_id = Number(req.session?.user?.id);
    if (!user_id) {
      return res.status(401).json({ error: "Usuário não está logado" });
    }
    try {
      const form = formidable({
        uploadDir: `./public/uploads/${user_id}/`,
        createDirsFromUploads: true,
        keepExtensions: true,
      });

      form.parse(req, (err, fields, files) => {
        if (err) {
          next(err);
          return;
        }

        const title = fields.title ? fields.title[0] : "";
        const description = fields.description ? fields.description[0] : "";
        const link = fields.link ? fields.link[0] : "";
        const imageFile = files.image ? files.image[0] : null;

        if (!imageFile) {
          return res.status(400).json({ error: "Imagem inválida" });
        }

        const filename =
          imageFile.newFilename ||
          path.basename(
            imageFile.filepath || imageFile.path || imageFile.originalFilename
          );
        const image = `/uploads/${user_id}/${filename}`;
        post.publish({ user_id, image, title, description, link });
        return res.redirect("/");
      });
    } catch (err) {
      return res.status(500).json({ error: "Erro interno do servidor" });
    }
  },
  async getAllPosts(req, res) {
    try {
      const posts = await post.getAll();
      return res.status(200).json({ posts });
    } catch (err) {
      return res.status(500).json({ error: "Erro interno do servidor" });
    }
  },
  async likePost(req, res) {
    const post_id = Number(req.params.id);
    const user_id = Number(req.session?.user?.id);
    if (!user_id) {
      return res.status(401).json({ error: "Usuário não está logado" });
    }

    if (!post_id) {
      return res.status(400).json({ error: "post_id inválido" });
    }

    const existingUser = await user.getUserId(user_id);

    if (!existingUser) {
      return res.status(404).json({ error: "Usuário não encontrado" });
    }

    if (
      existingUser.likes &&
      existingUser.likes.some((like) => like.post_id === post_id)
    ) {
      const removed = await post.removeLike(existingUser.id, post_id);
      if (!removed) {
        return res.status(500).json({ error: "Erro interno do servidor" });
      }
      return res.status(200).json({ action: "unliked" });
    }

    const liked = await post.like(existingUser.id, post_id);
    if (!liked) {
      return res.status(500).json({ error: "Erro interno do servidor" });
    }

    return res.status(200).json({ action: "liked" });
  },
};

export default postController;
