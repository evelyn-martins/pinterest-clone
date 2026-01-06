import post from "../models/post.js";
import like from "../models/like.js";

const homeController = {
  async renderHome(req, res) {
    const user_id = Number(req.session?.user?.id);
    try {
      let likes;
      if (user_id) {
        likes = await like.getUserLikes(user_id);
      }
      const posts = await post.getAll();
      res.status(200).render("home", { posts, likes });
    } catch (err) {
      res.status(500).render("home", { posts: [], likes: null });
    }
  },
};

export default homeController;
