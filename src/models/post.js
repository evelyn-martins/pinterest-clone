import prisma from "../../prisma/prismaClient.js";

const post = {
  async publish({ user_id, image, title, description, link }) {
    try {
      await prisma.post.create({
        data: {
          user_id,
          image,
          title,
          description,
          link,
        },
      });
    } catch (err) {
      throw new Error(err);
    }
  },
  async getAll() {
    try {
      const posts = await prisma.post.findMany({
        orderBy: { id: "desc" },
        include: {
          user: true,
          likes: true,
        },
      });
      return posts;
    } catch (err) {
      throw new Error(err);
    }
  },
  async like(user_id, post_id) {
    try {
      const like = await prisma.like.create({
        data: {
          user_id,
          post_id,
        },
      });
      return like;
    } catch (err) {
      throw new Error(err);
    }
  },
  async removeLike(user_id, post_id) {
    try {
      const deslike = await prisma.like.deleteMany({
        where: {
          user_id,
          post_id,
        },
      });
      return deslike;
    } catch (err) {
      throw new Error(err);
    }
  },
};

export default post;
