"use client";
import axios from "axios";
import next from "next";
import Link from "next/link";
import { NextResponse } from "next/server";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import React, { use } from "react";
import { get } from "http";


export default function ProfilePage() {

    const router = useRouter();
    const [data, setData] = React.useState("nothing");

    const getUserData = async () => {
        const response = await axios.get("/api/users/me");
        //console.log("User data:", response.data._id);
        setData(response.data.user._id);
        toast.success("User data retrieved successfully");
        
    }

    React.useEffect(() => {
        getUserData();
    }, []);

    const logout = async () => {
        try {
            await axios.get("/api/users/logout")
            toast.success("Logout successful");
            router.push("/login");
        } catch (error: any) {
            toast.error("Something went wrong during logout");
            console.log("error in logout", error);
            NextResponse.json({
                message: "Something went wrong"
            });
        }
    }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p>Welcome to your profile page!</p>
      <h2>
        {data === "nothing" ? "nothing": <Link href={`/profile/${data}`}
        className="text-blue-500 hover:underline"
        >{data}</Link>}
      </h2>
      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-4"
      onClick={logout}
      >
        logout
      </button>

      <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mt-4"
      onClick={getUserData}
      >
        get user details 
      </button>
    </div>
  );
}
