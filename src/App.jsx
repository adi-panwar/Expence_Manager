import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import Form from './components/Form'
import ListGroup from './components/ListGroup'

const App = () => {

 



  const [showForm, setShowForm] = useState(false);

 const theme_list =[
  "bg-gradient-to-br from-black via-red-950 to-black",
  "bg-gradient-to-br from-zinc-950 via-red-900 to-zinc-950",
  "bg-gradient-to-br from-black via-purple-950 to-black",
  "bg-gradient-to-br from-slate-950 via-red-950 to-black",
  "bg-gradient-to-br from-black via-gray-900 to-red-950",
  "bg-gradient-to-r from-black via-red-950 to-black",
  "bg-gradient-to-r from-zinc-950 via-purple-950 to-black",
  "bg-gradient-to-r from-slate-950 via-rose-950 to-black",
  "bg-gradient-to-t from-black via-red-950 to-zinc-950",
  "bg-gradient-to-t from-black via-purple-950 to-slate-950",
  "bg-gradient-to-bl from-black via-red-950 to-purple-950",
  "bg-gradient-to-bl from-zinc-950 via-red-900 to-black",
  "bg-gradient-to-tr from-black via-fuchsia-950 to-black",
  "bg-gradient-to-tr from-slate-950 via-violet-950 to-black",
  "bg-gradient-to-br from-neutral-950 via-red-950 to-stone-950",
  "bg-gradient-to-br from-black via-amber-950 to-black",
  "bg-gradient-to-r from-red-950 via-black to-red-950",
  "bg-gradient-to-r from-purple-950 via-black to-red-950",
  "bg-gradient-to-br from-slate-950 via-zinc-900 to-black",
  "bg-gradient-to-br from-black via-stone-900 to-red-950",
];


const [themes, setThemes] = useState(theme_list[0]);

 

  const randomColor = () => {
    setThemes(theme_list[Math.floor(Math.random() * theme_list.length)]);
  };
   

 
   



  const[edit , setEdit] = useState({transaction :{}, edit : false});

  const showFormHandler = () => {
    setShowForm(showForm ? false : true);
    console.log(showForm);
  }


const [transactions, setTransactions] = useState([
  {
    id: 1,
    description: "Salary",
    amount: 25000,
    type: "income",
  },
  {
    id: 2,
    description: "Freelance Project",
    amount: 12000,
    type: "income",
  },
  {
    id: 3,
    description: "Rent",
    amount: 8000,
    type: "expense",
  },
  {
    id: 4,
    description: "Groceries",
    amount: 2500,
    type: "expense",
  },
  {
    id: 5,
    description: "Internet Bill",
    amount: 1200,
    type: "expense",
  },
  {
    id: 6,
    description: "Electricity Bill",
    amount: 1800,
    type: "expense",
  },
]);



const deleteTransactions = (id) => {
 setTransactions( transactions.filter((transaction) => transaction.id !== id)
  )
}

const addTransations = (transaction) =>{
  setTransactions([transaction,...transactions])
}


const  editTransactions = (transaction) => {
  setEdit({transaction :transaction, edit : true})
  showFormHandler();
}


const updateTransactions = (updatedTransaction) => {
  setTransactions(transactions.map((transaction) => 
    transaction.id === updatedTransaction.id ? updatedTransaction : transaction
  ));
   setEdit({transaction :{}, edit : false})
};



  return (
    <>
    <Navbar showFormHandler={showFormHandler} randomColor={randomColor} />
    <div className={`min-h-screen ${themes} transition-colors duration-500`}>
   <Dashboard transactions={transactions} />
   <ListGroup transactions={transactions} deleteTransactions={deleteTransactions} editTransactions={editTransactions} />
   {
    showForm && <Form showFormHandler={showFormHandler} addTransations={addTransations} edit={edit} updateTransactions={updateTransactions} />
   }
   </div>
   

    </>
  )
}

export default App