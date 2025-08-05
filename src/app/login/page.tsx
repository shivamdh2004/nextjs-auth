"use client"; //this provide the frontend capability to this component like useeffect usestate window object and many things
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import { axios } from "axios";

export default function LoginPage() {
  const [user, setUser] = React.useState({
    email: "",
    password: "",
 
  });

  const onLogin = async () => {};

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>login</h1>
      <hr />
     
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
        onClick={onLogin}
        className="bg-blue-500 text-white px-4 py-2 rounded focus:border-gray-700 hover:bg-blue-600 transition-colors duration-300"
      >
        login
      </button>

      <Link href="/signup" className="text-blue-500 hover:underline mt-4">
        Don't have an account? Sign up
      </Link>
    </div>
  );
}
