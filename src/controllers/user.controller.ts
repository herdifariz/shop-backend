import type { Request, Response, NextFunction } from "express";
import {
  SCreateUser,
  SDeleteUser,
  SUpdateUser,
} from "../services/user.service.js";
import { Role } from "@prisma/client";

export const CCreateUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, password, role, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required",
      });
    }

    const result = await SCreateUser(
      name,
      email,
      password,
      role as Role,
      phone
    );

    res.status(201).json(result);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "Email already exists") {
        return res.status(409).json({
          success: false,
          message: error,
        });
      }

      res.status(500).json({
        success: false,
        message: "Error creating user",
        error: error.message,
      });
    }
  }
};
