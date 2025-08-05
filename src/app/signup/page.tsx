"use client"; //this provide the frontend capability to this component like useeffect usestate window object and many things
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";


export default function signup(){

    const router = useRouter();
    // we will use this router to redirect the user to the profile page after signup

    const [user,setUser] = React.useState({
      email:"",
      password:"",
      username:""
    });

    const [buttonDisabled, setButtonDisabled] = React.useState(false);

    const [loading, setLoading] = React.useState(false);
    const onSignup = async () => {
      try {
        setLoading(true);
        const responce = await axios.post("/api/users/signup", user);
        console.log("signup response", responce.data);
        router.push("/login");
        toast.success("User created successfully");
        
      } catch (error: any) {
        console.log("error in signup", error.message);
        toast.error("Something went wrong");
      }finally {
        setLoading(false);
      }
    }

    React.useEffect(() => {
      if(user.email.length > 0 && user.password.length > 0 && user.username.length > 0){
        setButtonDisabled(false);
      } else {
        setButtonDisabled(true);
      }
    },[user])


    return (
      <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1>{loading ? "Loading..." : "Signup"}</h1>
        <hr />
        <label htmlFor="username" className="font-bold mb-2">
          username
        </label>
        <input
          className="border border-gray-300 rounded p-2 mb-4 text-white"
          id="username"
          type="text"
          value={user.username}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
          placeholder="username"
        />
        <label htmlFor="email" className="font-bold mb-2">
          email
        </label>
        <input
          className="border border-gray-300 rounded p-2 mb-4 text-white"
          id="email"
          type="text"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          placeholder="email"
        />
        <label htmlFor="password" className="font-bold mb-2">
          password
        </label>
        <input
          className="border border-gray-300 rounded p-2 mb-4 text-white"
          id="password"
          type="password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          placeholder="password"
        />
        <button
          onClick={onSignup}
          className="bg-blue-500 text-white px-4 py-2 rounded focus:border-gray-700 hover:bg-blue-600 transition-colors duration-300"
         >
          {buttonDisabled ? "no signup":"signup"}
          </button>
        
          <Link href="/login" className="text-blue-500 hover:underline mt-4">
            Already have an account? Log in
          </Link>
      </div>
    );
}