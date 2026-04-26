import { Op } from "sequelize";
export const createBulkComments = async (req, res) => {
  try {
    const comments = req.body;

    if (!Array.isArray(comments) || comments.length === 0) {
      return res.status(400).json({ message: "Comments must be an array" });
    }

    const newComments = await Comment.bulkCreate(comments);

    return res.json({
      message: "Comments created successfully",
      newComments,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};

export const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { userId, content } = req.body;

    if (!userId || !content) {
      return res
        .status(400)
        .json({ message: "userId and content are required" });
    }

    const comment = await Comment.findByPk(commentId);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.userId !== userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    comment.content = content;
    await comment.save();

    return res.json({
      message: "Comment updated successfully",
      comment,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};

export const findOrCreateComment = async (req, res) => {
  try {
    const { postId, userId, content } = req.body;

    if (!postId || !userId || !content) {
      return res.status(400).json({
        message: "postId, userId and content are required",
      });
    }

    const [comment, created] = await Comment.findOrCreate({
      where: {
        postId,
        userId,
        content,
      },
    });

    return res.json({
      message: created
        ? "Comment created successfully"
        : "Comment already exists",
      comment,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};

export const searchComments = async (req, res) => {
  try {
    const { word } = req.query;

    if (!word) {
      return res.status(400).json({
        message: "word is required",
      });
    }

    const result = await Comment.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`,
        },
      },
    });

    return res.json({
      message: "Comments fetched successfully",
      count: result.count,
      comments: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};

export const getNewestComments = async (req, res) => {
  try {
    const { postId } = req.params;

    const comments = await Comment.findAll({
      where: {
        postId,
      },
      order: [["createdAt", "DESC"]],
      limit: 3,
    });

    return res.json({
      message: "Newest comments fetched successfully",
      comments,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};

export const getCommentDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await Comment.findByPk(id, {
      attributes: ["id", "content"],

      include: [
        {
          model: userModel,
          attributes: ["id", "name"],
        },
        {
          model: Post,
          attributes: ["id", "title"],
        },
      ],
    });

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    return res.json({
      message: "Comment fetched successfully",
      comment,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};
