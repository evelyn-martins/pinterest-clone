import prisma from "../../prisma/prismaClient.js";

const like = {
  async getUserLikes(user_id) {
    try {
      const likes = await prisma.like.findMany({
        where: { user_id },
        select: { id: true, user_id: true, post_id: true },
      });
      return likes;
    } catch (err) {
        throw new Error(err);
    }
  },
};

export default like;
