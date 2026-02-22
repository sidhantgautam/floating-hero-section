"use client";

import FloatingCard from "@/components/FloatingCard";
import ThemeToggle from "@/components/ThemeToggle";
import {
  Scale,
  FileText,
  CheckSquare,
  CreditCard,
} from "lucide-react";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-50 top-10 left-10" />
        <div className="absolute w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-40 bottom-10 right-10" />
      </div>

      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center min-h-screen">
        {/* LEFT CONTENT */}
        <div className="md:-translate-y-20">
          {/* <h1 className="text-4xl md:text-5xl font-normal leading-tight">
            A single platform to{" "}
            <span className="text-indigo-600 dark:text-indigo-400">
              manage every part
            </span>{" "}
            of your <br />
            <span className="font-bold">legal work</span>
          </h1> */}
          <h1 className="text-4xl md:text-5xl font-normal leading-[1.1] tracking-tight">
  A single platform to{" "}
  <span className="font-bold text-indigo-600 dark:text-indigo-400">
    manage
  </span>{" "}
  every part of your{" "}
  <span className="font-bold text-indigo-600 dark:text-indigo-400">
    legal work
  </span>
</h1>

          <p className="mt-6 text-black dark:text-slate-300 max-w-md duration-300 para">
            Track matters, coordinate schedules, manage clients,
            centralize documents, and handle communication —
            all in one system.
          </p>
        </div>

        {/* RIGHT FLOATING VISUAL */}
        <div className="relative h-[400px] hidden md:block md:translate-y-20">
          <FloatingCard
            icon={CreditCard}
            label="Billing"
            color="bg-blue-600"
            rotation="rotate-[12deg]"
            className="top-10 right-20"
          />

          <FloatingCard
            icon={Scale}
            label="Matters"
            color="bg-orange-500"
            rotation="rotate-[-10deg]"
            className="top-40 left-0"
          />

          <FloatingCard
            icon={CheckSquare}
            label="Tasks"
            color="bg-slate-900"
            rotation="rotate-[6deg]"
            className="bottom-10 left-10"
          />

          <FloatingCard
            icon={FileText}
            label="Documents"
            color="bg-slate-800"
            rotation="rotate-[-8deg]"
            className="bottom-0 right-0"
          />
          <FloatingCard
  variant="portal"
  label="John Doe – Portal"
  message="Hey! Could you please review a document?"
  rotation="rotate-[-6deg]"
  className="top-52 right-6"
/>
        </div>

        {/* MOBILE SIMPLIFIED */}
        <div className="md:hidden flex flex-wrap gap-3">
          <div className="bg-blue-600 text-white px-4 py-2 rounded-full">
            Billing
          </div>
          <div className="bg-orange-500 text-white px-4 py-2 rounded-full">
            Matters
          </div>
          <div className="bg-slate-900 text-white px-4 py-2 rounded-full">
            Tasks
          </div>
          <div className="bg-slate-800 text-white px-4 py-2 rounded-full">
            Documents
          </div>
        </div>
      </section>
      {/* <button
  onClick={() => {
   console.log("Toggling dark mode");
    document.documentElement.classList.toggle("dark") 
  }
  }
  className="fixed top-4 right-4 bg-slate-900 text-white px-3 py-1 rounded"
>
  Toggle
</button> */}
<ThemeToggle />
{/* <div className="hidden dark:bg-white dark:text-black"></div> */}
    </main>
  );
}