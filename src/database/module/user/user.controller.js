import { Router } from "express";
import { userModel } from "../../../model/userModel.js";
import {
  createUser,
  getUser,
  getUserByEmail,
  getUserById,
} from "./user.service.js";

const router = Router();

router.get("/", getUser);
router.post("/signup", createUser);
router.get("/by-email/", getUserByEmail);
router.get("/:id", getUserById);

export default router;
