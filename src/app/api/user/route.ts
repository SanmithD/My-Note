import { NextRequest, NextResponse } from "next/server"
import { connectDB } from "../lib/db.lib"
import { authorize } from "../middlewares/user-middleware"
import { userModel } from "../model/user.model"

export const GET = async (req: NextRequest) => {
  await connectDB();

  const auth = await authorize(req)
  if (auth.error) {
    return NextResponse.json({ message: auth.error }, { status: auth.status })
  }

  try {
    const user = await userModel.findById(auth.user.id).select("-password")
    if (!user) {
      return NextResponse.json({ message: "Not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Profile", user }, { status: 200 })
  } catch (error: unknown) {
    console.error(error)
    return NextResponse.json({ message: "Server Error" }, { status: 500 })
  }
}

export const DELETE = async (req: NextRequest) => {
  await connectDB();

  const auth = await authorize(req)
  if (auth.error) {
    return NextResponse.json({ message: auth.error }, { status: auth.status })
  }

  try {
    const user = await userModel.findByIdAndDelete(auth.user.id).select("-password")
    if (!user) {
      return NextResponse.json({ message: "Not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Account deleted" }, { status: 200 })
  } catch (error: unknown) {
    console.error(error)
    return NextResponse.json({ message: "Server Error" }, { status: 500 })
  }
}
