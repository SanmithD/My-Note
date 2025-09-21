import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export const GenerateToken = (id: string) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in environment variables");
  }

  const token = jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  const response = NextResponse.json(
    { message: "Token generated successfully" },
    { status: 201 }
  );

  response.cookies.set("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== "development",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60, 
    path: "/",
  });

  return token;
};
