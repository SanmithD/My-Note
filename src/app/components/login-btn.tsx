"use client";

import { signIn, signOut, useSession } from "next-auth/react";

function LoginBtn() {
    const { data: session } = useSession();
    if(session){
        return (
            <>
            <button onClick={()=> signOut()} >Logout</button>
            </>
        )
    }   
  return (
    <div>
        <button className="w-fit px-4 py-2 rounded bg-gray-500 text-white " onClick={()=>signIn("github")} >SignIn with GitHub</button>
        <button className="w-fit px-4 py-2 rounded bg-blue-500 text-black " onClick={()=>signIn("google")}>SignIn with Google</button>
    </div>
  )
}

export default LoginBtn