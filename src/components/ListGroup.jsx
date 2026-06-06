import React from 'react'
import ListItems from './ListItems'

const ListGroup = ({ transactions , deleteTransactions ,editTransactions }) => {






  return (
    <div>
         {transactions.length === 0 ? (
          <div className="border-b border-white/10 px-6 py-4">
        <h2
          className="text-2xl text-gray-200"
          style={{ fontFamily: "Cinzel, serif" }}
        >
          ✦ NO transaction Yet, Please add some transaction ✦
        </h2>
      </div>) : (
        <div className="border-b border-white/10 px-6 py-4">
        <h2
          className="text-2xl text-gray-200"
          style={{ fontFamily: "Cinzel, serif" }}
        >
          ✦ Transaction History
        </h2>
      </div>)}

      <div className="hidden md:grid grid-cols-5 gap-4 px-6 py-4 text-gray-400 border-3 rounded-md border-white/10 w-[96%] mx-auto ">
        <p>ID</p>
        <p>Description</p>
        <p>Amount</p>
        <p>Type</p>
        <p>Actions</p>
      </div>
        {transactions.map((transaction) => {
            return(
          <ListItems key={transaction.id} transaction={transaction} deleteTransactions={deleteTransactions} editTransactions={editTransactions}  />)
        })}
    </div>
  )
}

export default ListGroup