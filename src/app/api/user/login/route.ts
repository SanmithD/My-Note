import bcrypt from "bcrypt"
import { NextRequest, NextResponse } from "next/server"
import { connectDB } from "../../lib/db.lib"
import { userModel } from "../../model/user.model"
import { GenerateToken } from "../../utils/generate-token"

export const POST = async (req: NextRequest) => {
  await connectDB()
  const { email, password } = await req.json()

  try {
    const user = await userModel.findOne({ email })
    if (!user) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 403 })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 403 })
    }

    const token = GenerateToken(user._id.toString());
    return NextResponse.json({ message: "Login success", token }, { status: 200 })
  } catch (error: unknown) {
    console.error(error)
    return NextResponse.json({ message: "Server Error" }, { status: 500 })
  }
}
