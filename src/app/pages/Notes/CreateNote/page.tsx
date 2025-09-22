"use client";

import { UseNoteStore } from "@/store/UseNoteStore";
import { Loader2, PlusCircle } from "lucide-react";
import { useState } from "react";

function NewNote() {
  const [noteData, setNoteData] = useState({
    note: "",
    tag: "",
  });

  const createNote = UseNoteStore((state) => state.createNote);
  const isNoteLoading = UseNoteStore((state) => state.isNoteLoading);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setNoteData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteData.note.trim()) return;

    await createNote(noteData);
    setNoteData({ note: "", tag: "" });
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-4">
      <div className="w-full max-w-lg shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-semibold text-gray-500 mb-6">
          Create a New Note
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            name="note"
            value={noteData.note}
            onChange={handleChange}
            placeholder="Write your note here..."
            className="w-full min-h-[120px] p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="text"
            name="tag"
            value={noteData.tag}
            onChange={handleChange}
            placeholder="Add a tag"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            disabled={isNoteLoading}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition disabled:opacity-70"
          >
            {isNoteLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" /> Saving...
              </>
            ) : (
              <>
                <PlusCircle className="h-5 w-5" /> Add Note
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default NewNote;
