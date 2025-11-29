"use client";
import React from "react";
import { useState } from "react";
import CalculatorButton from "./CalculatorButton";
import { Input } from "@/components/ui/input";

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  return (
    <>
      <div className="flex flex-col bg-slate-800 p-10  rounded-md shadow-xl/30 gap-y-2 border border-t-slate-400 border-l-slate-400 border-b-slate-600 border-r-slate-600 ring-2 ring-inset ring-slate-600 [box-shadow:inset_0_2px_4px_rgba(255,255,255,0.1)]">
        <div className="bg-black mt-8 rounded-md">
          <div className="text-right h-20 m-1 bg-[#8F9F8F] text-black text-8xl rounded-md flex items-center justify-end px-4 font-[Digital7]">
            {display}
          </div>
        </div>
        <CalculatorButton setDisplay={setDisplay} display={display} />
      </div>
    </>
  );
}
