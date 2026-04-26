import { Router } from "express";
import { createBulkComments, findOrCreateComment, getCommentDetails, getNewestComments, searchComments, updateComment } from "./comment.service";
const router = Router();

router.post("/comments", createBulkComments);
router.patch("/comments/:commentId", updateComment);
router.post("/comments/find-or-create", findOrCreateComment);
router.get("/comments/search", searchComments);
router.get("/comments/newest/:postId", getNewestComments);
router.get("/comments/details/:id", getCommentDetails);

export default router;