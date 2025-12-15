import type { Request, Response, NextFunction } from "express";
import { PrismaClient } from "../generated/prisma/index.js";

const prisma = new PrismaClient();

export const CGetAllProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await prisma.product.findMany();

    res.status(200).json({
      success: true,
      message: "Products retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const CGetProductById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.params.id) {
      res.status(400).json({ message: "Product ID is required" });
      return;
    }

    const id = req.params.id;
    const result = await prisma.product.findUnique({
      where: { id, deletedAt: null },
    });

    res.status(200).json({
      success: true,
      message: "Product retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const CCreateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { name, price, stock, category } = req.body;
    const result = await prisma.product.create({
      data: {
        name,
        price,
        stock,
        category,
      },
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const CUpdateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    if (!id) {
      res.status(400).json({ message: "Product ID is required" });
      return;
    }

    const { name, price, stock } = req.body;
    const result = await prisma.product.update({
      where: { id },
      data: {
        name,
        price,
        stock,
      },
    });
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const CDeleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const prisma = new PrismaClient();

    if (!req.params.id) {
      res.status(400).json({ message: "Product ID is required" });
      return;
    }

    const id = req.params.id;
    await prisma.product.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
