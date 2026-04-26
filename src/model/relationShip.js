import { userModel } from "./userModel.js";
import { Post } from "./postModel.js";
import { Comment } from "./commentModel.js";
import { sequelize } from "../database/connection.js";

// العلاقات
export const relationShip = async () => {
  userModel.hasMany(Post, { foreignKey: "userId" });
  userModel.hasMany(Comment, { foreignKey: "userId" });

  Post.belongsTo(userModel, { foreignKey: "userId" });
  Post.hasMany(Comment, { foreignKey: "postId" });

  Comment.belongsTo(userModel, { foreignKey: "userId" });
  Comment.belongsTo(Post, { foreignKey: "postId" });
  await sequelize.sync();
};
