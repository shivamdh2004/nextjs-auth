"use client"; //this provide the frontend capability to this component like useeffect usestate window object and many things
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import {axios} from "axios";


export default function signup(){

    const [user,setUser] = React.useState({
      email:"",
      password:"",
      username:""
    });

    const onSignup = async () => {

    }


    return (
      <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1>signup</h1>
        <hr />
        <label htmlFor="username" className="font-bold mb-2">
          username
        </label>
        <input
          className="border border-gray-300 rounded p-2 mb-4"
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
          className="border border-gray-300 rounded p-2 mb-4"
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
          className="border border-gray-300 rounded p-2 mb-4"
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
          sign up
          </button>
        
          <Link href="/login" className="text-blue-500 hover:underline mt-4">
            Already have an account? Log in
          </Link>
      </div>
    );
}