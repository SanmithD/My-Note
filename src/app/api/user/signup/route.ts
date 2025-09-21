import bcrypt from "bcrypt"
import { NextRequest, NextResponse } from "next/server"
import { connectDB } from "../../lib/db.lib"
import { userModel } from "../../model/user.model"
import { GenerateToken } from "../../utils/generate-token"

export const POST = async (req: NextRequest) => {
  await connectDB()
  const { name, email, password } = await req.json()

  try {
    const existingUser = await userModel.findOne({ email })
    if (existingUser) {
      return NextResponse.json({ message: "User already exists" }, { status: 400 })
    }

    const hashPassword = await bcrypt.hash(password, 10)
    const newUser = await userModel.create({
      name,
      email,
      password: hashPassword,
    })

    const token = GenerateToken(newUser._id.toString());
    return NextResponse.json({ message: "Signup success", token }, { status: 201 })
  } catch (error: unknown) {
    console.error(error)
    return NextResponse.json({ message: "Server Error" }, { status: 500 })
  }
}
