"use client";
import Image from "next/image";
import Link from "next/link";
import mockImg from "@/assets/mock-app-preview.png";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full bg-[#121212] text-white">
      {/* Left Section */}
      <div className="hidden md:flex flex-1 flex-col items-center justify-center border-r border-[#262626] p-10 text-center">
        <h1 className="mb-10 text-3xl font-semibold lg:text-4xl">
          See everyday moments from<br />
          your <span className="text-[#ff007a]">close friends</span>.
        </h1>
        
        <div className="relative flex h-[300px] w-[300px] items-center justify-center">
          <Image
            src={mockImg}
            alt="App Preview"
            width={300}
            height={300}
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
        <svg className="mb-6 h-20 w-20" viewBox="0 0 512 512" fill="none">
          <radialGradient id="rg" cx="20%" cy="100%" r="150%">
            <stop offset="0%" stopColor="#fdf497" />
            <stop offset="5%" stopColor="#fdf497" />
            <stop offset="45%" stopColor="#fd5949" />
            <stop offset="60%" stopColor="#d6249f" />
            <stop offset="90%" stopColor="#285AEB" />
          </radialGradient>
          <rect width="512" height="512" rx="120" fill="url(#rg)" />
          <path
            d="M362 150H150C122.386 150 100 172.386 100 200V362C100 389.614 122.386 412 150 412H362C389.614 412 412 389.614 412 362V200C412 172.386 389.614 150 362 150Z"
            stroke="white"
            strokeWidth="28"
            fill="none"
          />
          <circle cx="256" cy="281" r="75" stroke="white" strokeWidth="28" fill="none" />
          <circle cx="345" cy="192" r="16" fill="white" />
        </svg>

        <h2 className="mb-8 text-2xl font-semibold leading-snug lg:text-3xl">
          Get the full experience with<br />
          the tablet app
        </h2>

        <Link
          href="/login"
          className="mb-6 w-full max-w-[320px] rounded-xl bg-[#405de6] py-3.5 font-semibold text-white transition hover:bg-[#314bbd] block text-center"
        >
          Open Instagram
        </Link>

        <div className="text-sm text-[#a8a8a8]">
          <Link href="/login" className="font-semibold text-[#0095f6] hover:underline">
            Log in
          </Link>{" "}
          or{" "}
          <Link href="/signup" className="font-semibold text-[#0095f6] hover:underline">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}