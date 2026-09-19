"use client";
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.push("/home");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#121212] p-4 text-white">
      <div className="w-full max-w-[350px] border border-[#262626] bg-black p-8 text-center rounded-sm">
        <h1 className="mb-4 text-3xl font-bold italic">Instagram</h1>
        <p className="mb-6 text-sm text-[#a8a8a8]">Sign up to see photos and videos from your friends.</p>
        
        {error && <p className="mb-4 text-xs text-red-500">{error}</p>}

        <form onSubmit={handleSignup} className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-sm border border-[#262626] bg-[#121212] p-2.5 text-xs text-white focus:outline-none focus:border-gray-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-sm border border-[#262626] bg-[#121212] p-2.5 text-xs text-white focus:outline-none focus:border-gray-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="mt-2 w-full rounded bg-[#0095f6] py-2 text-sm font-semibold text-white hover:bg-[#1877f2]"
          >
            Sign up
          </button>
        </form>
      </div>

      <div className="mt-4 w-full max-w-[350px] border border-[#262626] bg-black p-4 text-center text-sm">
        Have an account?{" "}
        <Link href="/login" className="font-semibold text-[#0095f6]">
          Log in
        </Link>
      </div>
    </div>
  );
}