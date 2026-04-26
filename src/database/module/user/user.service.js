import e from "express";
import { userModel } from "../../../model/userModel.js";

export const getUser = async (req, res) => {
  try {
    const users = await userModel.findAll();

    return res.json({
      message: "Users fetched successfully",
      users,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};
export const getUserById = async (req, res) => {
  try {
    const userData = await userModel.findByPk(req.params.id);

    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({
      message: "User fetched successfully",
      userData,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};
export const createUser = async (req, res) => {
  try {
    const existEmail = await userModel.findOne({
      where: { email: req.body.email },
    });

    if (existEmail) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const user = await userModel.create(req.body);

    return res.json({
      message: "User created successfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error creating user",
      error: error.message,
    });
  }
};

export const getUserByEmail = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const userData = await userModel.findOne({
      where: { email },
    });

    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({
      message: "User fetched successfully",
      userData,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};
