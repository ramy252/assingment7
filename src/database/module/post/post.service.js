import { Sequelize } from "sequelize";
import { Comment } from "../../../model/commentModel.js";
import { Post } from "../../../model/postModel.js";
import { userModel } from "../../../model/userModel.js";

export const getPost = async (req, res) => {
  try {
    const posts = await Post.findAll();

    if (posts.length === 0) {
      return res.status(404).json({ message: "Posts not found" });
    }
    return res.json({
      message: "Posts fetched successfully",
      posts,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};
export const addpost = async (req, res) => {
  try {
    const { title, content, userId } = req.body;

    if (userId) {
      const user = await userModel.findByPk(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
    }
    if (!title || !content || !userId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const post = await Post.create({ title, content, userId });
    return res.json({
      message: "Post created successfully",
      title,
      content,
      userId,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};
export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "Post id is required" });
    }
    const post = await Post.findByPk(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    await post.destroy();
    return res.json({ message: "Post deleted successfully", getPost });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};
export const detailsPost = async (req, res) => {
  try {
    const postData = await Post.findAll({
      attributes: ["id", "title"],
      include: [
        {
          model: userModel,
          attributes: ["id", "name"],
        },
        {
          model: Comment,
          attributes: ["id", "content"],
        },
      ],
    });
    return res.json({
      message: "Post details fetched successfully",
      postData,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};
export const commentCount = async (req, res) => {
  try {
    const commentCount = await Post.findAll({
      attributes: [
        'id',
        'title',
        [Sequelize.fn('COUNT',Sequelize.col())]
  ]
})
    return res.json({
      message: "Comment count fetched successfully",
      commentCount,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};
