import { Router } from "express";
import {
  addpost,
  commentCount,
  deletePost,
  detailsPost,
  getPost,
} from "./post.service.js";

const router = Router();
router.get("/", getPost);
router.post("/addpost", addpost);
router.delete("/delete/:id", deletePost);
router.get("/details", detailsPost);
router.get("/comment-count", commentCount);
export default router;
