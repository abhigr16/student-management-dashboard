"use client";
import { NavLinks } from "@/components/layout/NavLinks";
import { useState } from "react";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        className="rounded p-2 text-2xl hover:bg-zinc-100"
      >
        ☰
      </button>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
            <div className="w-64 bg-zinc-900 p-4 text-white">
                <div className="mb-6 flex items-center justify-between">
                    <p className="text-xl font-bold">EduDash</p>
                    <button 
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close menu"
                    className="rounded p-1 text-xl hover:bg-zinc-800">✕
                    </button>
                    
                </div>
                <div onClick={() => setIsOpen(false)}>
                <NavLinks />
                </div>
            </div>
            <div className="flex-1 bg-black/50" onClick={() => setIsOpen(false)}/>
        </div>
            
      )}
      
    </div>
  );
}