import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import { Role } from "@prisma/client";

const prisma = new PrismaClient();

export const SCreateUser = async (
  name: string,
  email: string,
  password: string,
  role: Role,
  phone?: string | null
) => {
  try {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error("Invalid email format");
    }

    if (password.length < 8) {
      throw new Error("Password must be at least 8 characters long");
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone: phone || null,
        role: role || Role.CUSTOMER,
      },
    });

    return {
      status: true,
      message: "User created successfully",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    };
  } catch (error) {
    throw error;
  }
};

export const SUpdateUser = async (
  id: string,
  name?: string,
  email?: string,
  password?: string,
  role?: Role,
  phone?: string | null
) => {
  try {
    const existingUser = await prisma.user.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!existingUser) {
      throw new Error("User not found");
    }

    if (email && email !== existingUser.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new Error("Invalid email format");
      }

      const emailExists = await prisma.user.findUnique({
        where: { email },
      });

      if (emailExists) {
        throw new Error("Email already exists");
      }
    }

    if (password && password.length < 8) {
      throw new Error("Password must be at least 8 characters long");
    }

    const updateData: any = {
      updatedAt: new Date(),
    };

    if (name !== undefined) updateData.name = name;
    if (email !== undefined) updateData.email = email;
    if (phone !== undefined) updateData.phone = phone ?? null;
    if (role !== undefined) updateData.role = role;
    if (password !== undefined) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUSer = await prisma.user.update({
      where: { id },
      data: updateData,
    });

    return {
      status: true,
      message: "User updated succesfully",
      data: {
        id: updatedUSer.id,
        name: updatedUSer.name,
        email: updatedUSer.email,
        phone: updatedUSer.phone,
        role: updatedUSer.role,
      },
    };
  } catch (error) {
    throw error;
  }
};

export const SDeleteUser = async (id: string) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id, deletedAt: null },
    });

    if (!user) {
      throw new Error("User not found");
    }

    await prisma.user.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });

    return {
      status: true,
      message: "User deleted succesfully",
    };
  } catch (error) {
    throw error;
  }
};

export const SGetUserById = async (id: string) => {
  try {
    const user = await prisma.user.findFirst({
      where: { id, deletedAt: null },
    });

    if (!user) {
      throw new Error("User not found");
    }

    return {
      status: true,
      message: "User fetched successfully",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    };
  } catch (error) {
    throw error;
  }
};