"use client"
import axios from "axios";
import { set } from "mongoose";
import Link from "next/link";
import React,{ useEffect , useState } from "react";

export default function VerifyEmailPage() {
    const [token, setToken] = useState("");
    const [verified, setVerified] = useState(false);
    const [error, setError] = useState(false);

    const verifyUserEmail = async () => {
        try {
            await axios.post('/api/users/verifyemail', { token })
            setVerified(true);
            console.log(verified);
            

        } catch (error:any) {
            setError(true);
            console.log("Error details:", {
              message: error.response?.data?.error,
              status: error.response?.status,
              token: token,
            });
            
            
        }
    }

    useEffect(()=>{
        const urlToken = window.location.search.split("=")[1];
        setToken(urlToken || "");
        console.log("URL search params:", window.location.search);
        console.log("Extracted token:", urlToken);
    },[])


    useEffect(()=>{
        if(token.length > 0) {
            verifyUserEmail();
        }
    },[token])

    return (
      <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1 className="text-2xl font-bold">Verify Email</h1>
        <h2 className="text-lg">{token ? `${token}` : "No token found"}</h2>
        {verified && (
          <div className="text-green-500">
            <Link href="/login">Go to Login</Link>
          </div>
        )}
        {error && (
          <div className="text-red-500">
            <h2 className="text-white ">Error verifying email. Please try again.</h2>
          </div>
        )}
      </div>
    );

}