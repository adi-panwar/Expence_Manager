import React from 'react'
import { Plus } from "lucide-react";

const Navbar = ({showFormHandler ,randomColor }) => {
  return (
    <nav className="relative overflow-hidden border border-white/10 bg-black">
      <div className="absolute inset-0">
        <img
          src="/image1.png"
          alt=""
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      <div className="relative z-10 flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-900/20 sm:h-14 sm:w-14">
            <button onClick={randomColor} className="text-2xl sm:text-3xl">👻</button>
          </div>

          <div>
            <h1
              className="text-xl font-bold text-gray-100 sm:text-3xl lg:text-4xl"
              style={{ fontFamily: "Cinzel, serif" }}
            >
              Haunted Ledger
            </h1>

            <p className="text-[10px] tracking-[3px] text-gray-400 uppercase sm:text-xs sm:tracking-[5px]">
              Expense Manager
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <button onClick={showFormHandler} className="flex items-center gap-2 rounded-lg border border-purple-500/40 bg-purple-950/20 px-4 py-2 text-sm text-purple-200 transition-all duration-300 hover:bg-purple-900/40  hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] sm:px-6 sm:py-3 ">
            <Plus size={16} />
            <span className="">
              Add Transaction
            </span>
          </button>

          <span className="text-2xl sm:text-3xl">🕯️</span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar