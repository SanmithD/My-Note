import axios, { AxiosError } from "axios"
import toast from "react-hot-toast"
import { create } from "zustand"

type AuthDetails = {
  _id?: string
  name?: string
  email: string
  password: string
}

interface Authentication {
  isLoading: boolean
  auth: AuthDetails | null 
  signup: (data: AuthDetails) => Promise<void>
  login: (data: AuthDetails) => Promise<void>
  profile: (id: string) => Promise<void>
}

export const UseAuthStore = create<Authentication>((set) => ({
  isLoading: false,
  auth: null,

  signup: async (data) => {
    set({ isLoading: true });
    try {
      const res = await axios.post(`/api/user/signup`, data)
      console.log(res.data)
      toast.success("Signup successful")
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>
      if (error.response?.data?.message) {
        toast.error(error.response.data.message)
      } else {
        toast.error("Something went wrong")
      }
    } finally {
      set({ isLoading: false })
    }
  },

  login: async (data) => {
    set({ isLoading: true });
    try {
      const res = await axios.post(`/api/user/login`, data)
      console.log(res.data)
      toast.success("Signup successful")
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>
      if (error.response?.data?.message) {
        toast.error(error.response.data.message)
      } else {
        toast.error("Something went wrong")
      }
    } finally {
      set({ isLoading: false })
    }
  },

  profile: async (id: string) => {
    console.log("Fetch profile for", id)
  },
}))
