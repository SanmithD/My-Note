import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../../lib/db.lib";
import { authorize } from "../../middlewares/user-middleware";
import { noteModel } from "../../model/note.model";

export const GET = async(_req: NextRequest, context: { params: Promise<{ id: string }> }) =>{
    try {
        await connectDB();
        const { id } = await context.params;
        const auth = await authorize(_req);
        if(!auth.user) return NextResponse.json({ message: "Unauthorized" },{ status: 403 });

        const note = await noteModel.findById(id);
        if(!note) return NextResponse.json({ message: 'Invalid id' },{ status: 404 });

        return NextResponse.json({ message: "Note", note },{ status: 200 })
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: "Server Error" },{ status: 500 });
    }
}

export const PUT = async(_req: NextRequest, context: { params: Promise<{ id: string }> }) =>{
    try {
        await connectDB();
        const body = await _req.json();
        const { id } = await context.params;
        const auth = await authorize(_req);
        if(!auth.user) return NextResponse.json({ message: "Unauthorized" },{ status: 403 });

        const note = await noteModel.findByIdAndUpdate(id,{
            note: body.note,
            tag: body.tag
        },{ new: true });
        if(!note) return NextResponse.json({ message: 'Invalid id' },{ status: 404 });

        return NextResponse.json({ message: "Note updated", note },{ status: 200 })
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: "Server Error" },{ status: 500 });
    }
}

export const DELETE = async(_req: NextRequest, context: { params: Promise<{ id: string }> }) =>{
    try {
        await connectDB();
        const { id } = await context.params;
        const auth = await authorize(_req);
        if(!auth.user) return NextResponse.json({ message: "Unauthorized" },{ status: 403 });

        const note = await noteModel.findByIdAndDelete(id);
        if(!note) return NextResponse.json({ message: 'Invalid id' },{ status: 404 });

        return NextResponse.json({ message: "Note Deleted" },{ status: 200 })
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: "Server Error" },{ status: 500 });
    }
}