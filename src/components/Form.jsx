import React, { useState } from "react";
import { useEffect } from "react";

const Form = ({ showFormHandler , addTransations , edit , updateTransactions }) => {

  const[text, setText] = useState("");
  const[amount, setAmount] = useState("");
  const[type, setType] = useState("income");

  useEffect(() => {
   
      setText(edit.transaction.description);
      setAmount(edit.transaction.amount);
      setType(edit.transaction.type);
    
  }, [edit]);

const transactionHandler = (e) => {
  e.preventDefault()

 if (edit.edit) {
    updateTransactions({
      id: edit.transaction.id,
      description: text,
      amount: parseFloat(amount) || 0,
      type: type
    });
  } else {
    addTransations({
      id: crypto.randomUUID(),
      description: text,
      amount: parseFloat(amount) || 0,
      type: type
    });
  }

  setText("");
  setAmount("");
  setType("");
  showFormHandler();
}
   
  





  return (
    <form onSubmit={transactionHandler} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center items-center px-4 py-10 z-50">
      <div className="relative w-full max-w-xl overflow-hidden rounded-xl border border-white/10">
        <img
          src="/image5.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover "
        />


        <div className="relative z-10 p-6 md:p-8">
          <div className="flex items-center justify-between mb-8">
            <h2
              className="text-3xl text-gray-200"
              style={{ fontFamily: "Cinzel, serif" }}> Add / Edit Transaction
            </h2>
            <button type="button" onClick={showFormHandler} className="text-3xl text-gray-400 hover:text-white"> × </button>
          </div>

          <div className="mb-6">
            <label className="block text-gray-300 mb-2">Description</label>
            <input value={text}
             
              onChange={(e) => setText(e.target.value)} type="text" placeholder="Enter description" className=" w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"/>
          </div>

          <div className="mb-6">
            <label className="block text-gray-300 mb-2">Amount</label>
            <div className="relative">
              <input  type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount"
                className=" w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500 "/>

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white">
                ₹
              </span>
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-gray-300 mb-4">Type</label>

            <div className="flex gap-8">
              <label className="flex items-center gap-2 text-gray-300">
                <input
                value="income"
                checked={type === "income"}
                onChange={(e) => setType(e.target.value)}
                  type="radio"
                  name="type" 
                  className="accent-purple-500"
                />
                Income
              </label>

              <label className="flex items-center gap-2 text-gray-300">
                <input value="expense"
                checked={type === "expense"}
                onChange={(e) => setType(e.target.value)} type="radio" name="type" className="accent-red-500" />
                Expense
              </label>
            </div>
          </div>

          <div  className="flex flex-col sm:flex-row gap-4">
            <button type="button" onClick={showFormHandler} className=" flex-1 py-3 rounded-lg border border-white/10 bg-black/40 text-white" > Cancel</button>

            <button
              
              // disabled={!text || !amount || !type}
            type="submit" 
              className="
                flex-1
                py-3
                rounded-lg
                border
                border-purple-500/50
                bg-purple-950/30
                text-purple-200
                shadow-[0_0_20px_rgba(168,85,247,0.35)]
              "
            >
              Save Transaction
            </button>
          </div>
        </div>

        <div className="absolute bottom-2 right-3 text-4xl">🕯️</div>
      </div>
    </form>
  );
};

export default Form;
