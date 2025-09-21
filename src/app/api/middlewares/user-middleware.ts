import jwt from "jsonwebtoken";
import { NextRequest } from "next/server";
import { userModel } from "../model/user.model";

export const authorize = async (req: NextRequest) => {
  try {
    const token = req.cookies.get("jwt")?.value;
    if (!token) return { error: "No token", status: 401 };

    if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET not set");

    const decoded = jwt.verify(token, process.env.JWT_SECRET) as { id: string };

    const user = await userModel.findById(decoded.id).select("-password");
    if (!user) return { error: "User not found", status: 404 };

    return { user };
  } catch (error) {
    console.error("Auth error:", error);
    return { error: "Unauthorized", status: 403 };
  }
};
