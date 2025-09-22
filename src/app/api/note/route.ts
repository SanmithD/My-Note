import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../lib/db.lib";
import { authorize } from "../middlewares/user-middleware";
import { noteModel } from "../model/note.model";

export const GET = async(req: NextRequest) =>{
    const auth = await authorize(req);
    if(!auth.user) return NextResponse.json({ message: "Unauthorized" },{ status: 403 });
    try {
        await connectDB();
        const userNotes = await noteModel.find({ userId: auth.user.id }).sort({ createdAt: -1 });
        if(!userNotes || userNotes.length < 1) return NextResponse.json({ message: "Not found" },{ status: 404 });

        return NextResponse.json({ message: "All user notes", userNotes },{ status: 200 });
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: "Server error" },{ status: 500 });
    }
}

export const POST = async(req: NextRequest) =>{
    const body = await req.json();
    const auth = await authorize(req);
    if(!auth.user) return NextResponse.json({ message: "Unauthorized" },{ status: 403 });
    try {
        await connectDB();
        const newNote = new noteModel({
            userId: auth.user.id,
            note: body.note,
            tag: body.tag
        });
        await newNote.save();
        return NextResponse.json({ message: "note saved" },{ status: 201 });
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: "Server error" },{ status: 500 });
    }
}