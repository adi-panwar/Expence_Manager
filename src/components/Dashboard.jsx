import React from "react";

const Dashboard = ({ transactions }) => {


const totalIncome = transactions.filter((transaction)=>{
    if(transaction.type==="income"){
        return transaction.amount;
    }
}).reduce((acc,transaction)=>{
    acc = acc + transaction.amount;
    return acc;
},0)

const totaExpense = transactions.filter((transaction)=>{
    if(transaction.type==="expense"){
        return transaction.amount;
    }
}).reduce((acc,transaction)=>{
    acc = acc + transaction.amount;
    return acc;
},0)


// const totalBalance = totalIncome - totaExpense;

const totalBalance = transactions.reduce((acc, transaction) => {
  if (transaction.type === "income") {
    acc += transaction.amount;
  } else if (transaction.type === "expense") {
    acc -= transaction.amount;
  }
  return acc;
}, 0);

// const totalBalance = transactions.reduce((acc, transaction) => {
//   return transaction.type === "income" ? acc + transaction.amount : acc - transaction.amount;
// }, 0);

// const totalBalance = ()=>{
//     let balance = 0;
//     transactions.forEach((transaction)=>{
//         if(transaction.type === "income"){
//             balance += transaction.amount;
//         } else if(transaction.type === "expense"){
//             balance -= transaction.amount;
//         }
//     })
//     return balance;
// }

// const totalBalance = () => {
//     return transactions.reduce((acc, transaction) => {
//         return transaction.type === "income" ? acc + transaction.amount : acc - transaction.amount;
//       }, 0);
//     }



  return (
    <section className="px-4 py-6">
      <div className="grid gap-5 lg:grid-cols-3">

        <div className="relative overflow-hidden rounded-xl border border-green-500/20 bg-black min-h-45">

          <img
            src="/image2.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />


          <div className="relative z-10 p-6">
            <h3 className="text-xl text-gray-200 mb-3">
              Total Income
            </h3>

            <h2 className="text-4xl text-green-400 font-semibold mb-2">
              ₹{totalIncome}
            </h2>

            <p className="text-gray-400">
              From all income sources
            </p>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-red-500/20 bg-black min-h-45">

          <img
            src="/image3.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />


          <div className="relative z-10 p-6">
            <h3 className="text-xl text-gray-200 mb-3">
              Total Expense
            </h3>

            <h2 className="text-4xl text-red-400 font-semibold mb-2">
              ₹{totaExpense}
            </h2>

            <p className="text-gray-400">
              From all expense sources
            </p>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-purple-500/20 bg-black min-h-45">

          <img
            src="/image4.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />

         

          <div className="relative z-10 p-6">
            <h3 className="text-xl text-gray-200 mb-3">
              Total Balance
            </h3>

            <h2 className="text-4xl text-purple-300 font-semibold mb-2">
              ₹{totalBalance}
            </h2>

            <p className="text-gray-400">
              Keep tracking your finances
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Dashboard;