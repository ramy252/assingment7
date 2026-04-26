import express from "express";
import { databaseConnection } from "./database/connection.js";
import { relationShip } from "./model/relationShip.js";
import userRouter from "./database/module/user/user.controller.js";
import postRouter from "./database/module/post/post.controller.js";
export const bootstrap = async () => {
  const app = express();

  app.use(express.json());
  await databaseConnection();
  await relationShip();

  app.use("/users", userRouter);
  app.use("/posts", postRouter);
  app.listen(3000, () => {
    console.log("Server is running on port 3000");
  });
};
