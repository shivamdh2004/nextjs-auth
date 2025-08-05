"use client"; //this provide the frontend capability to this component like useeffect usestate window object and many things
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import  axios  from "axios";
import toast from "react-hot-toast";
import { set } from "mongoose";

export default function LoginPage() {

  const router = useRouter();

  const [user, setUser] = React.useState({
    email: "",
    password: "",
 
  });

  const [loading, setLoading] = React.useState(false);

  const [buttonDisabled, setButtonDisabled] = React.useState(false);

  React.useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);


  const onLogin = async () => {
    try {
      
      setLoading(true);
      const response = await axios.post("/api/users/login", user);
      console.log("login response", response.data);
      toast.success("Login successful");
      router.push("/profile");

    } catch (error: any) {
      console.log("error in login", error.message);
      toast.error("Something went wrong");
    }finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>{loading ? "Loading..." : "Login"}</h1>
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
        {buttonDisabled ? "no login" : "login"}
      </button>

      <Link href="/signup" className="text-blue-500 hover:underline mt-4">
        Don't have an account? Sign up
      </Link>
    </div>
  );
}
