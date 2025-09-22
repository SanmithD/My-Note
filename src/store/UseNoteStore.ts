import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import { create } from "zustand";

type NoteDetails = {
  id?: string;
  userId?: string;
  note: string;
  tag: string;
  createdAt?: string;
  updatedAt?: string;
};

interface Note {
  isNoteLoading: boolean;
  note: NoteDetails[];
  createNote: (data: NoteDetails) => Promise<void>;
  getAllNotes: ()=>Promise<void>;
  // updateNote: (data:string, id:string) => Promise<void>;
  // deleteNote: (id:string) => Promise<void>;
  // getNoteById: (id:string) => Promise<void>;
}

export const UseNoteStore = create<Note>((set, get) => ({
  isNoteLoading: false,
  note: [],

  createNote: async (data) => {
    set({ isNoteLoading: true });
    try {
        await axios.post(`/api/note`,data);
        set({ isNoteLoading: false });
        await get().getAllNotes();
        toast.success("New note created")
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      set({ isNoteLoading: false });
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong");
      }
    }
  },

  getAllNotes: async() =>{
    set({ isNoteLoading: true });
    try {
        const notes = await axios.get(`/api/note`);
        set({ note: notes.data?.userNotes || [], isNoteLoading: false });
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      set({ isNoteLoading: false });
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong");
      }
    }
  }
}));
