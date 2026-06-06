import React from 'react'
import { Pencil, Trash2 } from "lucide-react";

const ListItems = ({ transaction , deleteTransactions , editTransactions }) => {
  return (
    <div className="mt-8 rounded-xl border border-white/10  w-[96%] mx-auto ">

      

      <div className="grid md:grid-cols-5 gap-3 px-6 py-4 border-b border-white/10 items-center">
        <p className="text-gray-300">#{transaction.id} </p>

        <p className="text-gray-200">{transaction.description}</p>

        <p className="text-green-400">₹{transaction.amount}</p>

        <span
  className={
    transaction.type === "income"
      ? "w-fit px-3 py-1 rounded-md bg-green-500/20 text-green-400 text-sm"
      : "w-fit px-3 py-1 rounded-md bg-red-500/20 text-red-400 text-sm"
  }
>
  {transaction.type}
</span>

        <div className="flex gap-2">
          <button onClick={() => editTransactions(transaction)} className="flex items-center gap-2 px-3 py-1 rounded-md border border-purple-500/40 text-purple-300 hover:bg-purple-500/10">
  <Pencil size={14} />
  Edit
</button>

          <button onClick={() => deleteTransactions(transaction.id)} className="flex items-center gap-2 px-3 py-1 rounded-md border border-red-500/40 text-red-400 hover:bg-red-500/10">
  <Trash2 size={14} />
  Delete
</button>
        </div>
      </div>

     
      

    </div>
  )
}

export default ListItems