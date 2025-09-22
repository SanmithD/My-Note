"use client";

import { UseNoteStore } from "@/store/UseNoteStore";
import { Loader2, Tag } from "lucide-react";
import { useEffect } from "react";

function AllNotes() {
  const getAllNotes = UseNoteStore((state) => state.getAllNotes);
  const isNoteLoading = UseNoteStore((state) => state.isNoteLoading);
  const notes = UseNoteStore((state) => state.note); 

  useEffect(() => {
    getAllNotes();
  }, [getAllNotes]);

  const truncateText = (text: string, length: number) =>
    text.length > length ? text.slice(0, length) + "..." : text;

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-6">All Notes</h1>

      {isNoteLoading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-gray-600" />
        </div>
      ) : notes.length === 0 ? (
        <p className="text-gray-500">No notes found.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {notes.map((noteItem) => (
            <div
              key={noteItem.id}
              className="relative border border-gray-300 rounded-xl shadow-sm p-5 
                         font-serif leading-relaxed overflow-hidden
                         before:content-[''] before:absolute before:top-0 before:left-0 
                         before:h-full before:w-1 before:bg-red-500"
            >
              <p className="mb-3">
                {truncateText(noteItem.note, 120)}
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Tag className="h-4 w-4" />
                <span>{noteItem.tag || "No tag"}</span>
              </div>
              <p className="mt-3 text-xs text-gray-400">
                {noteItem.createdAt
                  ? new Date(noteItem.createdAt).toLocaleDateString()
                  : ""}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AllNotes;
